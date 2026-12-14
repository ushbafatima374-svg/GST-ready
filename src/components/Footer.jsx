function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-notice">{t.notice}</p>
        <a
          href="https://www.gst.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          {t.portalLink}
        </a>
      </div>
    </footer>
  )
}

export default Footer
