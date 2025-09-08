## install node and dependencies
brew install node
npm install

## install postgres
brew install postgresql

## start postgres server
brew services start postgresql

## apply exisiting migrations for the schema
npx prisma migrate dev

## import .xlsx data
export DATABASE_URL="postgresql://brennanmcmanus:@localhost:5432/
npx tsx scripts/import-excel.ts data.xlsx

## start the server
export DATABASE_URL="postgresql://brennanmcmanus:@localhost:5432/
pfpt_db"
npm run dev

## TODO
- make it so running dev does all of this
- make it so it only does it when needed


