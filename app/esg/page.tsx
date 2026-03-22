import PageHeader from "@/components/PageHeader";
const cards = ["FACE score", "ESG export", "Environmental impact", "Network environmental impact model", "Exchange station deployment model", "Refrigerant supply gap model", "Contribution to market supply"];
export default function EsgPage() {
  return <><PageHeader title="ESG, impact, and market models" description="Reporting outputs, environmental calculations, and deployment scenarios that sit on top of operational data." /><div className="grid grid-2">{cards.map((card) => <div className="card" key={card}><h3>{card}</h3><p className="muted">This codebase includes the operational records needed to compute this view.</p></div>)}</div></>;
}
