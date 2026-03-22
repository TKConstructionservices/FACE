import PageHeader from "@/components/PageHeader";
import { workbookSchema } from "@/lib/workbook-schema";
export default function WorkbookPage() {
  return <><PageHeader title="Workbook schema" description="Spreadsheet tabs and headers converted into app modules and database models." /><div className="grid">{workbookSchema.map((sheet) => <div key={sheet.sheet} className="card"><h3>{sheet.sheet}</h3><div className="muted">Rows in workbook: {sheet.rows}</div><div style={{marginTop:12}}>{sheet.headers.length ? <ul>{sheet.headers.map((h) => <li key={h}>{h}</li>)}</ul> : <div className="muted">No structured header row detected.</div>}</div></div>)}</div></>;
}
