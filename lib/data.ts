import { prisma } from "@/lib/prisma";
import { demoData } from "@/lib/demo-data";
const isDemo = process.env.DEMO_MODE === "true" || !process.env.DATABASE_URL;
export async function getDashboardData() {
  if (isDemo) return { technicians: demoData.technicians.length, companies: demoData.companies.length, jobs: demoData.jobs.length, recoveryLbs: demoData.recovery.reduce((s, r) => s + Number(r.recoveredAmount || 0), 0), purchasedUnits: demoData.buySell.length };
  const [technicians, companies, jobs, recovery, purchasedUnits] = await Promise.all([prisma.technician.count(), prisma.company.count(), prisma.job.count(), prisma.recoveryEvent.aggregate({ _sum: { recoveredAmount: true } }), prisma.equipmentPurchase.count()]);
  return { technicians, companies, jobs, recoveryLbs: recovery._sum.recoveredAmount ?? 0, purchasedUnits };
}
export async function getTableData(slug: string) {
  if (isDemo) {
    if (slug === "technicians") return demoData.technicians;
    if (slug === "companies") return demoData.companies;
    if (slug === "jobs") return demoData.jobs;
    if (slug === "recovery") return demoData.recovery;
    if (slug === "materials") return demoData.materials;
    if (slug === "buy-sell") return demoData.buySell;
    return [];
  }
  if (slug === "technicians") return prisma.technician.findMany({ take: 50, orderBy: { createdAt: "desc" } });
  if (slug === "companies") return prisma.company.findMany({ take: 50, orderBy: { createdAt: "desc" } });
  if (slug === "jobs") return prisma.job.findMany({ take: 50, orderBy: { createdAt: "desc" } });
  if (slug === "recovery") return prisma.recoveryEvent.findMany({ take: 50, orderBy: { createdAt: "desc" } });
  if (slug === "materials") return prisma.materialDisposition.findMany({ take: 50, orderBy: { createdAt: "desc" } });
  if (slug === "buy-sell") return prisma.equipmentPurchase.findMany({ take: 50, orderBy: { createdAt: "desc" } });
  return [];
}
