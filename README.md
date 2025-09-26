# Pelvic Floor Physical Therapy Patient Aid
lorum ipsum this uses data collected by weil cornell researchers to improve process of finding a pfpt. Intended to serve as a clinical tool

## Getting Started
First, run the development server:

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
You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.
