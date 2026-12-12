const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://mksureshkumar34_db_user:" +
  encodeURIComponent("Welcome01*") +
  "@cluster0.xq5xrvz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

(async () => {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 20000 });
  await client.connect();
  const db = client.db("nile");
  const cols = await db.listCollections().toArray();
  console.log(`database: nile`);
  console.log(`collections: ${cols.length}`);
  for (const c of cols.sort((a, b) => a.name.localeCompare(b.name))) {
    const n = await db.collection(c.name).countDocuments();
    console.log(`  ${c.name.padEnd(22)} ${n}`);
  }
  await client.close();
})().catch((e) => {
  console.error("ERR", e.message);
  process.exit(1);
});
