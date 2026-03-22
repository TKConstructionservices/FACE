import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import ModuleForm from "@/components/ModuleForm";
import { getTableData } from "@/lib/data";
import { getModule } from "@/lib/modules";
export default async function ModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = await params;
  const definition = getModule(slug);
  if (!definition) notFound();
  const rows = await getTableData(slug);
  return <><PageHeader title={definition.title} description={definition.description} /><div className="grid" style={{gap:18}}><ModuleForm module={definition} /><DataTable rows={rows as Array<Record<string, unknown>>} /></div></>;
}
