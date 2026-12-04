import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>© 2026 EquiKai. All rights reserved.</p>

        <div className="footer-links">
          <Link href="/#membership">Membership</Link>
          <Link href="/use-cases">Who it is for</Link>
          <Link href="/#pilot">Appointments</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
