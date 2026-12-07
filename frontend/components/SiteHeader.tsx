
export function SiteHeader() {
  return (<>
<a className="skip" href="#main">Skip to content</a>
    <header>
      <a className="brand brand-with-logo" href="/">
        <img src="/ragwartech-logo.webp" alt="" width={176} height={156} />
        <span className="brand-wordmark">RAGWAR <span>TECH</span></span>
      </a>
      <nav aria-label="Main navigation">
        <a href="/#services">Capabilities</a>
        <a href="/#approach">Our approach</a>
        <a href="/demo">Governance demo</a>
        <a href="/articles">Insights</a>
        <a href="/#contact">Let’s talk ↗</a>
      </nav>
    </header>
  </>);
}
