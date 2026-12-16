import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const PREVIEW_PORT = 4181
const DEBUG_PORT = 9235
const BASE_PATH = '/GST-ready/'

function resolveBrowserPath() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean)

  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate
  }
  throw new Error('Could not find Chrome or Edge binary. Set CHROME_PATH env variable.')
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl)
    this.nextId = 1
    this.pending = new Map()
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true })
      this.ws.addEventListener('error', reject, { once: true })
    })
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data)
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id)
        this.pending.delete(msg.id)
        if (msg.error) reject(new Error(msg.error.message))
        else resolve(msg.result)
      }
    })
  }

  send(method, params = {}) {
    const id = this.nextId++
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject })
      this.ws.send(JSON.stringify({ id, method, params }))
    })
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    })
    if (res.exceptionDetails) {
      throw new Error(`Eval error: ${JSON.stringify(res.exceptionDetails)}`)
    }
    return res.result?.value
  }

  close() {
    this.ws.close()
  }
}

async function waitForHttp(url, timeoutMs = 10000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return res
    } catch {
      // retry
    }
    await delay(150)
  }
  throw new Error(`Timed out waiting for ${url}`)
}

const axeSource = readFileSync(
  path.resolve(process.cwd(), 'node_modules/axe-core/axe.min.js'),
  'utf8',
)

const userDataDir = mkdtempSync(path.join(os.tmpdir(), 'gst-ready-axe-'))
const browserPath = resolveBrowserPath()

const previewProc = spawn(
  'node',
  ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PREVIEW_PORT), '--strictPort'],
  { cwd: process.cwd(), stdio: 'ignore' },
)

const browserProc = spawn(
  browserPath,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=1280,900',
    'about:blank',
  ],
  { stdio: 'ignore' },
)

const results = []

async function runAxeScan(client, label) {
  const hasAxe = await client.eval(`typeof window.axe !== 'undefined'`)
  if (!hasAxe) {
    await client.eval(axeSource)
  }

  const report = await client.eval(`
    window.axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
      }
    }).then((res) => ({
      violations: res.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        description: v.description,
        help: v.help,
        helpUrl: v.helpUrl,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          failureSummary: n.failureSummary,
        })),
      })),
      passesCount: res.passes.length,
      incompleteCount: res.incomplete.length,
      incompleteIds: res.incomplete.map((i) => i.id),
    }))
  `)

  results.push({ label, ...report })
  const status = report.violations.length === 0 ? 'PASS' : 'FAIL'
  const incDetails =
    report.incompleteIds.length > 0 ? ` [${report.incompleteIds.join(', ')}]` : ''
  console.log(
    `[${status}] ${label} — ${report.violations.length} violations, ${report.passesCount} rules passed, ${report.incompleteCount} incomplete${incDetails}`,
  )
  for (const v of report.violations) {
    console.log(`   - [${v.impact}] ${v.id}: ${v.help}`)
    for (const n of v.nodes) {
      console.log(`     Target: ${n.target.join(', ')}`)
    }
  }
}

async function setLanguage(client, lang) {
  await client.eval(`
    Array.from(document.querySelectorAll('.lang-option')).find((b) => b.getAttribute('lang') === ${JSON.stringify(lang)}).click()
  `)
  await delay(100)
}

async function setField(client, id, val, eventType = 'input') {
  await client.eval(`
    (() => {
      const el = document.getElementById(${JSON.stringify(id)});
      const proto = el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
      setter.call(el, ${JSON.stringify(val)});
      el.dispatchEvent(new Event(${JSON.stringify(eventType)}, { bubbles: true }));
    })()
  `)
}

let client
try {
  await waitForHttp(`http://localhost:${PREVIEW_PORT}${BASE_PATH}`)
  const targetsRes = await waitForHttp(`http://127.0.0.1:${DEBUG_PORT}/json/list`)
  const targets = await targetsRes.json()
  const pageTarget = targets.find((t) => t.type === 'page')
  if (!pageTarget) throw new Error('No Chrome page target found')

  client = new CDPClient(pageTarget.webSocketDebuggerUrl)
  await client.connect()
  await client.send('Page.enable')
  await client.send('Runtime.enable')
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  })

  await client.send('Page.navigate', { url: `http://localhost:${PREVIEW_PORT}${BASE_PATH}` })
  await delay(500)
  await client.eval(`window.sessionStorage.clear()`)
  await client.send('Page.reload')
  await delay(500)

  // 1. Welcome screen (EN & HI)
  await runAxeScan(client, 'Welcome Screen (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Welcome Screen (HI)')
  await setLanguage(client, 'en')

  // 2. Help screen (EN & HI)
  await client.eval(`document.querySelector('.nav-help-link').click()`)
  await delay(150)
  await runAxeScan(client, 'Help Screen (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Help Screen (HI)')
  await setLanguage(client, 'en')

  // 3. Preparation Overview screen (EN & HI)
  await client.eval(`document.querySelector('.help-actions .btn-primary').click()`)
  await delay(150)
  await runAxeScan(client, 'Preparation Overview (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Preparation Overview (HI)')
  await setLanguage(client, 'en')

  // 4. Step 1: Business Details (Initial, Error State EN & HI)
  await client.eval(`document.querySelector('.portal-note-actions .btn-primary').click()`)
  await delay(200)
  await runAxeScan(client, 'Step 1: Business Details — Initial (EN)')
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(150)
  await runAxeScan(client, 'Step 1: Business Details — Validation Errors (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Step 1: Business Details — Validation Errors (HI)')
  await setLanguage(client, 'en')

  await setField(client, 'bd-legalName', 'Aarav Traders')
  await setField(client, 'bd-pan', 'ABCDE1234F')
  await setField(client, 'bd-constitution', 'partnership', 'change')
  await setField(client, 'bd-state', 'Rajasthan', 'change')
  await setField(client, 'bd-district', 'Jaipur')
  await setField(client, 'bd-commencementDate', '2024-04-01')
  await setField(client, 'bd-reason', 'threshold', 'change')
  await setField(client, 'bd-email', 'contact@aaravtraders.example')
  await setField(client, 'bd-mobile', '9876543210')
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(200)

  // 5. Step 2: Promoter / Partner Information (Initial, Error State, Multi-promoter EN & HI)
  await runAxeScan(client, 'Step 2: Promoter Details — Initial (EN)')
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(150)
  await runAxeScan(client, 'Step 2: Promoter Details — Validation Errors (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Step 2: Promoter Details — Validation Errors (HI)')
  await setLanguage(client, 'en')

  await setField(client, 'pm-promoter-1-fullName', 'Meera Verma')
  await setField(client, 'pm-promoter-1-fatherName', 'Rajesh Verma')
  await setField(client, 'pm-promoter-1-dateOfBirth', '1988-05-14')
  await setField(client, 'pm-promoter-1-gender', 'female', 'change')
  await setField(client, 'pm-promoter-1-designation', 'partner', 'change')
  await setField(client, 'pm-promoter-1-pan', 'FGHIJ5678K')
  await setField(client, 'pm-promoter-1-aadhaar', '234567890123')
  await setField(client, 'pm-promoter-1-mobile', '9876501234')
  await setField(client, 'pm-promoter-1-email', 'meera@aaravtraders.example')
  await setField(client, 'pm-promoter-1-addressLine', '42 Shastri Nagar, Near Bus Stand')
  await setField(client, 'pm-promoter-1-city', 'Jaipur')
  await setField(client, 'pm-promoter-1-state', 'Rajasthan', 'change')
  await setField(client, 'pm-promoter-1-district', 'Jaipur')
  await setField(client, 'pm-promoter-1-pinCode', '302016')
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(200)

  // 6. Step 3: Place of Business (Initial, Error State EN & HI)
  await runAxeScan(client, 'Step 3: Place of Business — Initial (EN)')
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(150)
  await runAxeScan(client, 'Step 3: Place of Business — Validation Errors (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Step 3: Place of Business — Validation Errors (HI)')
  await setLanguage(client, 'en')

  await setField(client, 'pob-buildingNo', 'Shop 14, Arihant Complex')
  await setField(client, 'pob-street', 'Ground Floor, MI Road')
  await setField(client, 'pob-locality', 'Panch Batti')
  await setField(client, 'pob-city', 'Jaipur')
  await setField(client, 'pob-state', 'Rajasthan', 'change')
  await setField(client, 'pob-district', 'Jaipur')
  await setField(client, 'pob-pinCode', '302001')
  await setField(client, 'pob-possessionType', 'rented', 'change')
  await client.eval(`document.getElementById('pob-activity-retail').click()`)
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(200)

  // 7. Step 4: Bank Information (Skip, Add + Error State EN & HI)
  await runAxeScan(client, 'Step 4: Bank Details — Skip (EN)')
  await client.eval(`document.querySelector('input[name="includeBankDetails"][value="add"]').click()`)
  await delay(100)
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(150)
  await runAxeScan(client, 'Step 4: Bank Details — Validation Errors (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Step 4: Bank Details — Validation Errors (HI)')
  await setLanguage(client, 'en')

  await setField(client, 'bank-accountHolderName', 'Aarav Traders')
  await setField(client, 'bank-bankName', 'State Bank of India')
  await setField(client, 'bank-accountType', 'current', 'change')
  await setField(client, 'bank-accountNumber', '123456789012')
  await setField(client, 'bank-ifscCode', 'SBIN0001234')
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(200)

  // 8. Step 5: Authorised Signatory (Initial, Error State EN & HI)
  await runAxeScan(client, 'Step 5: Authorised Signatory — Initial (EN)')
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(150)
  await runAxeScan(client, 'Step 5: Authorised Signatory — Validation Errors (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Step 5: Authorised Signatory — Validation Errors (HI)')
  await setLanguage(client, 'en')

  await setField(client, 'as-verificationMethod', 'aadhaarOtpEvc', 'change')
  await setField(client, 'as-authorisationProof', 'letterOfAuthorisation', 'change')
  await client.eval(`document.getElementById('as-confirmedAccuracy').click()`)
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(200)

  // 9. Step 6: Goods and Services (Initial, Error State, Both EN & HI)
  await runAxeScan(client, 'Step 6: Goods & Services — Initial (EN)')
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(150)
  await runAxeScan(client, 'Step 6: Goods & Services — Validation Errors (EN)')
  await client.eval(`document.getElementById('gs-supply-both').click()`)
  await delay(100)
  await setField(client, 'gs-good-1-description', 'Hardware Tools')
  await setField(client, 'gs-good-1-code', '8205')
  await setField(client, 'gs-service-1-description', 'Repair Services')
  await setField(client, 'gs-service-1-code', '9987')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Step 6: Goods & Services — Both Populated (HI)')
  await setLanguage(client, 'en')
  await client.eval(`document.querySelector('button[type="submit"]').click()`)
  await delay(200)

  // 10. Step 7: Document Checklist (EN & HI)
  await client.eval(`document.getElementById('chk-pan-card').click()`)
  await runAxeScan(client, 'Step 7: Document Checklist (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Step 7: Document Checklist (HI)')
  await setLanguage(client, 'en')
  await client.eval(`document.querySelector('.wizard-actions .btn-primary').click()`)
  await delay(200)

  // 11. Step 8: Review & Summary (EN & HI) + Mobile viewport check
  await runAxeScan(client, 'Step 8: Review & Summary (EN)')
  await setLanguage(client, 'hi')
  await runAxeScan(client, 'Step 8: Review & Summary (HI)')
  await setLanguage(client, 'en')

  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 375,
    height: 812,
    deviceScaleFactor: 2,
    mobile: true,
  })
  await delay(150)
  await runAxeScan(client, 'Step 8: Review & Summary — Mobile 375px (EN)')

  const totalViolations = results.reduce((sum, r) => sum + r.violations.length, 0)
  console.log(`\nTotal scans: ${results.length} | Total violations: ${totalViolations}`)
  if (totalViolations > 0) {
    process.exitCode = 1
  }
} finally {
  client?.close()
  browserProc.kill()
  previewProc.kill()
  try {
    rmSync(userDataDir, { recursive: true, force: true })
  } catch {
    // ignore cleanup lock on Windows
  }
}
