export const demoData = {
  technicians: [{ technicianId: "TECH-20260317-202944-6", fullName: "John Doe", companyAffiliation: "T&K Construction Services LLC", certificationType: "Universal", statesOfOperation: "UT", expirationDate: "2027-02-07" }],
  companies: [{ companyId: "5784321", name: "T&K Construction Services", primaryContact: "John Doe", contactEmail: "john.d@tandkconstructionservices.com", serviceArea: "UT" }],
  jobs: [{ jobId: "607507", technicianId: "TECH-20260317-202944-6", jobLocation: "450 Mystical Ln, St George, UT 84790", equipmentType: "Heat Pump", manufacturer: "Carrier", modelNumber: "48FEFM07A2A5A0A0A0", serialNumber: "5015C07417", refrigerantType: "R410A", estimatedChargeLbs: 7.8 }],
  recovery: [{ jobId: "607507", refrigerantType: "R410A", recoveredAmount: 6, recoveryCylinderId: "1234556", epaComplianceFlag: "Yes" }],
  materials: [{ materialId: "MD-20260317-6", jobId: "607507", materialCategory: "Refrigerant", weight: 6, disposition: "Reclaim", facilityName: "G.A Larson" }],
  buySell: [{ purchaseId: "PUR-1001", companyId: "5784321", jobId: "607507", equipmentType: "Heat Pump", manufacturer: "Carrier", purchasePrice: 140, expectedRefrigerantValue: 240, expectedMetalValue: 85 }]
} as const;
