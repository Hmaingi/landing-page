import Link from "next/link";
import UseCaseSelect from "../../components/UseCaseSelect";

export default function UseCasesPage() {
  return (
    <main>
      <section className="page-hero"><div className="container"><p className="eyebrow">MEMBERSHIP</p><h1>A membership shaped around your horse.</h1><p>Select your role to explore the private EquiKai experience most relevant to you.</p></div></section>
      <section className="section member-selector-section"><div className="container"><div className="member-selector"><p className="eyebrow">PRIVATE ENQUIRIES</p><h2>What brings you to EquiKai?</h2><UseCaseSelect /></div></div></section>
      <section className="final-cta"><div className="container"><p className="eyebrow">EQUIKAI MEMBERSHIP</p><h2>Begin with a conversation.</h2><Link href="/contact?reason=appointment" className="button button-light">Book an appointment</Link></div></section>
    </main>
  );
}
