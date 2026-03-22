import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import { getDashboardData } from "@/lib/data";
export default async function HomePage() {
  const data = await getDashboardData();
  const mode = process.env.DEMO_MODE === "true" || !process.env.DATABASE_URL ? "Demo" : "Database";
  return <>
    <PageHeader title="FACE dashboard" description="Generated from your spreadsheet system. Includes compliance, chain-of-custody, reporting, and the used equipment buy / process / resell workflow." />
    <div className="grid grid-3">
      <StatCard label="Technicians" value={data.technicians} />
      <StatCard label="Companies" value={data.companies} />
      <StatCard label="Jobs logged" value={data.jobs} />
      <StatCard label="Recovered pounds" value={Number(data.recoveryLbs).toFixed(1)} />
      <StatCard label="Purchased units" value={data.purchasedUnits} />
      <StatCard label="Mode" value={mode} />
    </div>
    <div className="grid grid-2" style={{marginTop:18}}>
      <div className="card"><h3>FACE system flow</h3><ol><li>Register technician and company</li><li>Create job and equipment passport</li><li>Record recovery event</li><li>Track material disposition and audit evidence</li><li>Transfer cylinders and final disposition</li><li>Buy whole HVAC equipment</li><li>Resell refrigerant and metals separately</li></ol></div>
      <div className="card"><h3>Deployment checklist</h3><ol><li>Create Postgres database</li><li>Set <span className="code">DATABASE_URL</span></li><li>Run <span className="code">npx prisma db push</span></li><li>Deploy</li></ol></div>
    </div>
  </>;
}
