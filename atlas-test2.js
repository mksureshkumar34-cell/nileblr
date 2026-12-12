const { MongoClient } = require("mongodb");

const HOST = "cluster0.xq5xrvz.mongodb.net";
const users = ["mksureshkumar34_db_user", "mksureshkumar34"];
const passes = ["Welcome01*", "WingardiumLeViosa#1"];
const authSources = ["admin", "nile"];

(async () => {
  for (const user of users) {
    for (const pass of passes) {
      for (const src of authSources) {
        const uri = `mongodb+srv://${encodeURIComponent(user)}:${encodeURIComponent(pass)}@${HOST}/?authSource=${src}&retryWrites=true&w=majority`;
        const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15000, connectTimeoutMS: 15000 });
        let label = `${user} / ${pass} / authSource=${src}`;
        try {
          await client.connect();
          await client.db("admin").command({ ping: 1 });
          console.log(`OK   ${label}`);
          const dbs = await client.db("admin").admin().listDatabases();
          console.log("     databases:", dbs.databases.map((d) => d.name).join(", "));
          await client.close();
          process.exit(0);
        } catch (err) {
          const msg = String(err.message || "").split("\n")[0].slice(0, 90);
          console.log(`FAIL ${label}  ::  ${msg}`);
        } finally {
          await client.close().catch(() => {});
        }
      }
    }
  }
  process.exit(1);
})();
