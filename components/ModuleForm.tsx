"use client";
import { useMemo, useState } from "react";
import { ModuleDefinition } from "@/lib/modules";
function defaults(module: ModuleDefinition) { return Object.fromEntries(module.fields.map((f) => [f.name, ""])); }
export default function ModuleForm({ module }: { module: ModuleDefinition }) {
  const initialState = useMemo(() => defaults(module), [module]);
  const [values, setValues] = useState<Record<string, string>>(initialState);
  const [submitted, setSubmitted] = useState(false);
  return (<form className="card" onSubmit={(e) => e.preventDefault()}><div className="grid grid-2">{module.fields.map((field) => (<div key={field.name}><label htmlFor={field.name}>{field.label}</label>{field.type === "textarea" ? (<textarea id={field.name} value={values[field.name] ?? ""} onChange={(e) => setValues((c) => ({ ...c, [field.name]: e.target.value }))} />) : field.type === "select" ? (<select id={field.name} value={values[field.name] ?? ""} onChange={(e) => setValues((c) => ({ ...c, [field.name]: e.target.value }))}><option value="">Select…</option>{(field.options ?? []).map((o) => <option key={o} value={o}>{o}</option>)}</select>) : (<input id={field.name} type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"} value={values[field.name] ?? ""} onChange={(e) => setValues((c) => ({ ...c, [field.name]: e.target.value }))} />)}</div>))}</div><div className="actions" style={{marginTop:18}}><button className="primary" type="button" onClick={() => setSubmitted(true)}>Save draft</button><button className="secondary" type="button" onClick={() => setValues(initialState)}>Reset</button></div>{submitted ? <div className="card" style={{marginTop:18, background:"#f8fafc"}}><div className="badge">Draft Preview</div><pre className="code" style={{whiteSpace:"pre-wrap", marginTop:12}}>{JSON.stringify(values, null, 2)}</pre></div> : null}</form>);
}
