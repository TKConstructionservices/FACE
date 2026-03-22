# FACE Platform

Vercel-ready Next.js app generated from the FACE spreadsheet workbook.

## Modules
- Technicians
- Companies
- Jobs / equipment passports
- Recovery / EPA compliance
- Material disposition
- Audit / chain of custody
- Cylinders / transfers / final disposition
- ESG / reporting
- Buy / process / resell program

## Deploy
1. Create a Postgres database.
2. Set `DATABASE_URL` in Vercel.
3. Run:
   - `npm install`
   - `npx prisma generate`
   - `npx prisma db push`
4. Deploy to Vercel.

Set `DEMO_MODE="true"` to preview the app without a database.
