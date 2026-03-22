export type FieldType = "text" | "number" | "date" | "select" | "textarea";
export type ModuleField = { name: string; label: string; type: FieldType; required?: boolean; options?: string[]; };
export type ModuleDefinition = { slug: string; title: string; description: string; fields: ModuleField[]; };

export const modules: ModuleDefinition[] = [
  { slug: "technicians", title: "Technician Registration & License Record", description: "Onboard technicians and record licensing authority.", fields: [
    { name: "technicianId", label: "Tech ID", type: "text", required: true },
    { name: "fullName", label: "Technician Full Name", type: "text", required: true },
    { name: "phone", label: "Phone Number", type: "text" },
    { name: "email", label: "Email", type: "text" },
    { name: "companyAffiliation", label: "Company Affiliation", type: "text" },
    { name: "certificationType", label: "Certification Type", type: "select", options: ["Type I", "Type II", "Type III", "Universal", "State HVAC", "Other"] },
    { name: "epa608Number", label: "EPA 608 Certification Number", type: "text" },
    { name: "issuingAuthority", label: "Issuing Authority", type: "text" },
    { name: "expirationDate", label: "Expiration Date", type: "date" },
    { name: "statesOfOperation", label: "States of Operation", type: "text" }
  ]},
  { slug: "companies", title: "Company Profile", description: "Track participating companies.", fields: [
    { name: "companyId", label: "Company ID", type: "text", required: true },
    { name: "name", label: "Name", type: "text", required: true },
    { name: "primaryContact", label: "Primary Contact", type: "text" },
    { name: "contactEmail", label: "Contact Email", type: "text" },
    { name: "serviceArea", label: "Service Area", type: "text" },
    { name: "participationType", label: "Participation Type", type: "text" }
  ]},
  { slug: "jobs", title: "Job Intake & Equipment Passport", description: "Capture the regulated asset and site details.", fields: [
    { name: "jobId", label: "Job ID", type: "text", required: true },
    { name: "technicianId", label: "Technician ID", type: "text", required: true },
    { name: "jobDate", label: "Job Date", type: "date" },
    { name: "jobLocation", label: "Job Location", type: "text" },
    { name: "gpsCoordinates", label: "GPS Coordinates", type: "text" },
    { name: "equipmentType", label: "Equipment Type", type: "text" },
    { name: "manufacturer", label: "Manufacturer", type: "text" },
    { name: "modelNumber", label: "Model Number", type: "text" },
    { name: "serialNumber", label: "Serial Number", type: "text" },
    { name: "refrigerantType", label: "Refrigerant Type", type: "text" },
    { name: "estimatedChargeLbs", label: "Estimated Charge (lbs)", type: "number" }
  ]},
  { slug: "recovery", title: "Refrigerant Recovery & EPA Compliance", description: "Capture recovery event details and EPA-ready evidence.", fields: [
    { name: "jobId", label: "Job ID", type: "text", required: true },
    { name: "technicianId", label: "Technician ID", type: "text", required: true },
    { name: "refrigerantType", label: "Refrigerant Type", type: "text", required: true },
    { name: "recoveredAmount", label: "Recovered Amount", type: "number", required: true },
    { name: "recoveryCylinderId", label: "Recovery Cylinder ID", type: "text" },
    { name: "recoveryDate", label: "Recovery Date", type: "date" },
    { name: "recoveryLocation", label: "Recovery Location", type: "text" },
    { name: "epaComplianceFlag", label: "EPA Compliance Flag", type: "select", options: ["Yes", "No", "Pending"] }
  ]},
  { slug: "materials", title: "Material Disposition & End-of-Life", description: "Track material diversion and proof of transfer.", fields: [
    { name: "materialId", label: "Material ID", type: "text", required: true },
    { name: "jobId", label: "Job ID", type: "text", required: true },
    { name: "materialCategory", label: "Material Category", type: "text", required: true },
    { name: "weight", label: "Weight", type: "number" },
    { name: "disposition", label: "Disposition", type: "text" },
    { name: "facilityName", label: "Facility Name", type: "text" }
  ]},
  { slug: "buy-sell", title: "Used Equipment Buy / Process / Resell Program", description: "FACE buys HVAC equipment, then monetizes refrigerant and metals separately.", fields: [
    { name: "purchaseId", label: "Purchase ID", type: "text", required: true },
    { name: "companyId", label: "Company ID", type: "text", required: true },
    { name: "jobId", label: "Job ID", type: "text" },
    { name: "equipmentType", label: "Equipment Type", type: "text", required: true },
    { name: "manufacturer", label: "Manufacturer", type: "text" },
    { name: "modelNumber", label: "Model Number", type: "text" },
    { name: "serialNumber", label: "Serial Number", type: "text" },
    { name: "purchasePrice", label: "Purchase Price", type: "number", required: true },
    { name: "expectedRefrigerantValue", label: "Expected Refrigerant Value", type: "number" },
    { name: "expectedMetalValue", label: "Expected Metal Value", type: "number" },
    { name: "purchaseNotes", label: "Notes", type: "textarea" }
  ]}
];
export function getModule(slug: string) { return modules.find((m) => m.slug === slug); }
