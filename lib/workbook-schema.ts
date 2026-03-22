export const workbookSchema = [
  {
    "sheet": "TECHNICIAN REGISTRATION & LICEN",
    "headers": [
      "Timestamp",
      "Tech ID",
      "Technician Full Name",
      "Phone Number",
      "Email",
      "Company Affiliation",
      "Certification Type",
      "EPA 608 Certification Number",
      "Issuing Authority",
      "Expiration Date",
      "States of Operation",
      "Certification Photo Link",
      "FACE Verification Status",
      "Verification Date",
      "Verifier ID"
    ],
    "rows": 1004
  },
  {
    "sheet": "COMPANY PROFILE",
    "headers": [
      "Company ID",
      "Name",
      "Primary Contact",
      "Contact Email",
      "Service Area",
      "Number of FACE- Certified Technicians",
      "Participation Type",
      "FACE Company Score",
      "Last ESG Report"
    ],
    "rows": 1002
  },
  {
    "sheet": "JOB INTAKE & EQUIPMENT PASSPORT",
    "headers": [
      "Job ID",
      "Technician ID",
      "Job Date",
      "Job Location",
      "GPS Coordinates",
      "Equipment Type",
      "Manufacturer",
      "Model Number",
      "Serial Number",
      "Year of Maufacture",
      "Refrigerant Type",
      "Estimated Charge (lbs)",
      "Photo Evidence Uploaded"
    ],
    "rows": 801
  },
  {
    "sheet": "REFRIGERANT RECOVERY & EPA COMP",
    "headers": [
      "Job ID",
      "Technician ID",
      "Refrigerant Type",
      "Recovered Amount",
      "Recovery Method",
      "Recovery Cylinder ID",
      "Cylinder Certification Date",
      "Recovery Date",
      "Recovery Location",
      "Photo Evidence",
      "EPA Compliance Flag"
    ],
    "rows": 1001
  },
  {
    "sheet": "MATERIAL DISPOSITION & END-OF-L",
    "headers": [
      "Material ID",
      "Job ID",
      "Material Category",
      "Weight",
      "Disposition",
      "Receiving Facility Type",
      "Facility Name",
      "Date Delivered",
      "Proof Of Transfer",
      "FACE Verification Status"
    ],
    "rows": 1000
  },
  {
    "sheet": "COMPLIANCE AUDIT & IMMUTABLE RE",
    "headers": [
      "Audit Record ID",
      "Job ID",
      "Technician ID",
      "Compliance Type",
      "Verification Method",
      "Verification Timestamp",
      "Verified By",
      "Record Status",
      "Exportable"
    ],
    "rows": 1000
  },
  {
    "sheet": "FACE SCORE (TECHNICIAN)",
    "headers": [
      "Technician ID",
      "Total Jobs Logged",
      "Recovery Compliance Rate (%)",
      "Material Documentation Rate (%)",
      "Audit Pass Rate (%)",
      "FACE Score (0\u2013100)",
      "Last Updated"
    ],
    "rows": 1000
  },
  {
    "sheet": "ESG & REPORTING EXPORT (NO DATA",
    "headers": [
      "Report ID",
      "Company ID",
      "Reporting Period",
      "Total Jobs",
      "Total Refrigerant Recovered",
      "Total Materials Diverted",
      "Number of Certified Technicians",
      "ESG Score Contribution",
      "Export Format"
    ],
    "rows": 1000
  },
  {
    "sheet": "DATA OWNERSHIP & RESPONSIBILITY",
    "headers": [
      "Data Element",
      "License Info",
      "Job Photos",
      "Refrigerant Logs",
      "Material Receipts",
      "ESG Reports",
      "Job ID"
    ],
    "rows": 1000
  },
  {
    "sheet": "SYSTEM BOUNDARY (WHAT FACE IS N",
    "headers": [],
    "rows": 1000
  },
  {
    "sheet": "FACE -Single Event Chain-of-Cus",
    "headers": [
      "Job ID",
      "Equipment ID  (model/serial)",
      "Technician (License #)",
      "Recovery Data / GPS",
      "Refrigerant Type",
      "Estimated Charge (Data Plate)",
      "Calculated Net Recovery (auto-verifed)",
      "Cyliner Id",
      "cylinder pre-weight",
      "cylinder post-weight",
      "Net Captured Weight",
      "Transfer To (Facility)",
      "Facility Receipt #",
      "Final Disposition Date",
      "Audit Status (closed / Open)",
      "Closure Condition Met (Y/N - Auto)"
    ],
    "rows": 1000
  },
  {
    "sheet": "Cylinders",
    "headers": [],
    "rows": 1000
  },
  {
    "sheet": "Custody_Tranfers",
    "headers": [],
    "rows": 1
  },
  {
    "sheet": "Final_Dispositions",
    "headers": [],
    "rows": 1
  },
  {
    "sheet": "Material_Declarations",
    "headers": [],
    "rows": 1000
  },
  {
    "sheet": "Enviromental Impact Sheet",
    "headers": [
      "R134A",
      "1430.0",
      "10.0",
      "4.54",
      "6492.0",
      "6.49",
      "1.41"
    ],
    "rows": 6
  },
  {
    "sheet": "Network Enviromental Impact Mod",
    "headers": [
      "National",
      "10000.0",
      "100.0",
      "1000000.0",
      "~947,000"
    ],
    "rows": 5
  },
  {
    "sheet": "Exchange Station Deployment Mod",
    "headers": [
      "100.0",
      "20.0",
      "2000.0",
      "100.0",
      "200000.0"
    ],
    "rows": 5
  },
  {
    "sheet": "Refrigerant Supply Gap Model ",
    "headers": [
      "R-134a",
      "Large",
      "2.0",
      "60 M",
      "3.0",
      "2 M",
      "500 k",
      "1.5 M"
    ],
    "rows": 4
  },
  {
    "sheet": "Contribution to Market Supply ",
    "headers": [
      "Early Network",
      "5000.0",
      "100.0",
      "500000.0",
      "5 %"
    ],
    "rows": 5
  }
] as const;
