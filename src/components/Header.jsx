import Logo from "./Logo.jsx";

export default function Header({ mode, setMode }) {
  return (
    <header className="top">
      <div className="wrap">
        <Logo />
        {mode === "store" ? (
          <nav className="nav" aria-label="Sections">
            <a href="#capacity">Capacity</a>
            <a href="#process">How it works</a>
            <a href="#compliance">Compliance</a>
            <a href="#faq">FAQ</a>
          </nav>
        ) : <span />}
        <div className="right">
          <div className="seg" role="group" aria-label="Switch view">
            <button className={mode === "store" ? "on" : ""} onClick={() => setMode("store")}>Public storefront</button>
            <button className={mode === "console" ? "on int" : ""} onClick={() => setMode("console")}>Internal vault</button>
          </div>
          {mode === "store" && <a className="btn sm" href="#capacity">Get a quote</a>}
        </div>
      </div>
    </header>
  );
}
