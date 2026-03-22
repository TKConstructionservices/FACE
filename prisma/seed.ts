import { prisma } from "../lib/prisma";

async function main() {
  const technician = await prisma.technician.upsert({
    where: { technicianId: "TECH-20260317-202944-6" },
    update: {},
    create: {
      technicianId: "TECH-20260317-202944-6",
      fullName: "John Doe",
      companyAffiliation: "T&K Construction Services LLC",
      certificationType: "Universal",
      statesOfOperation: "UT",
    },
  });

  const company = await prisma.company.upsert({
    where: { companyId: "5784321" },
    update: {},
    create: {
      companyId: "5784321",
      name: "T&K Construction Services",
      primaryContact: "John Doe",
      contactEmail: "john.d@tandkconstructionservices.com",
      serviceArea: "UT",
    },
  });

  const job = await prisma.job.upsert({
    where: { jobId: "607507" },
    update: {},
    create: {
      jobId: "607507",
      technicianRefId: technician.id,
      companyRefId: company.id,
      jobLocation: "450 Mystical Ln, St George, UT 84790",
      equipmentType: "Heat Pump",
      manufacturer: "Carrier",
      modelNumber: "48FEFM07A2A5A0A0A0",
      serialNumber: "5015C07417",
      refrigerantType: "R410A",
      estimatedChargeLbs: 7.8,
    },
  });

  await prisma.materialDisposition.upsert({
    where: { materialId: "MD-20260317-6" },
    update: {},
    create: {
      materialId: "MD-20260317-6",
      jobRefId: job.id,
      materialCategory: "Refrigerant",
      weight: 6,
      disposition: "Reclaim",
      facilityName: "G.A. Larson",
    },
  });

  await prisma.equipmentPurchase.upsert({
    where: { purchaseId: "PUR-1001" },
    update: {},
    create: {
      purchaseId: "PUR-1001",
      companyRefId: company.id,
      technicianRefId: technician.id,
      jobRefId: job.id,
      equipmentType: "Heat Pump",
      manufacturer: "Carrier",
      purchasePrice: 140,
      expectedRefrigerantValue: 240,
      expectedMetalValue: 85,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
