import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="EquiKai home">
          <img
            src="/equikai-linkedin-logo-transparent.png"
            alt="EquiKai, harnessing technology in equine health"
          />
        </Link>

        <div className="nav-links">
          <Link href="/product">Approach</Link>
          <Link href="/use-cases">Who it is for</Link>
          <Link href="/contact?reason=appointment">Contact</Link>
          <Link href="/contact?reason=appointment" className="button">
            Book an appointment
          </Link>
        </div>
      </nav>
    </header>
  );
}
