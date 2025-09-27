# NYC Pelvic Floor Physical Therapy Patient Aid
This search tool uses a Weil Cornell research database of pelvic floor physical therapists in the NYC area to streamline the process of finding a therapist that matches a patient's needs; including location, cost, and accepted insurance. This tool is intended to serve as a clinical aid when referring patients to pelvic floor physical therapy.

---
Created by Nathan Ashe, PhD. and Helen Xu (Weil Cornell Medical College) and Brennan McManus (Columbia Engineering).

## How to use
![search example](public/pfpt.png)
- Use the search bar on the top to filter your search by zip code, borough,
accepted insurance plans, or even the name of a provider.
- The result table on the bottom left displays information for each provider
- Results can be sorted by name, by number of insurance plans accepted, and by self-pay rates (the cost of a session when insurance is not used).
- Clicking on an entry in the table or a pin on the map "selects" the associated provider, and highlights both the entry and the pin.

## How to run the development server locally

### Install node and dependencies
```bash
$ brew install node
$ npm install
```

### Install postgres
```bash
brew install postgresql
```
### Start postgres server
```bash
brew services start postgresql
# note the postgres url this uses
```

### Apply exisiting migrations for the schema
```bash
npx prisma migrate dev
```

### Import .xlsx data
```bash
export DATABASE_URL="<your postgres url>"
npx tsx scripts/import-excel.ts data.xlsx
```

### Start the server
```bash
export DATABASE_URL="<your postgres url>"
npm run dev
```

### Start searching!
Open [http://localhost:3000](http://localhost:3000) with your browser to access the search tool.

### Making changes
You can start editing the page by modifying `app/page.tsx`. With the development
server running, page auto-updates as you save your changes to each component.
