const mongoose = require("mongoose");

const USER = "mksureshkumar34_db_user";
const HOST = "cluster0.xq5xrvz.mongodb.net";

const candidates = ["Welcome01*", "WingardiumLeViosa#1"];

function buildUri(pass) {
  // Special characters must be percent-encoded (# would otherwise start a fragment)
  const encoded = encodeURIComponent(pass);
  return `mongodb+srv://${USER}:${encoded}@${HOST}/?retryWrites=true&w=majority&appName=Cluster0`;
}

(async () => {
  for (const pass of candidates) {
    const uri = buildUri(pass);
    const safe = uri.replace(encodeURIComponent(pass), "****");
    console.log(`\n=== trying password: ${pass} ===`);
    console.log(`uri: ${safe}`);
    try {
      const conn = await mongoose.createConnection(uri, {
        serverSelectionTimeoutMS: 20000,
        connectTimeoutMS: 20000
      }).asPromise();
      console.log("AUTH OK — connected");
      const admin = conn.db.admin();
      const info = await admin.serverStatus().catch(() => null);
      const dbs = await admin.listDatabases().catch(() => null);
      if (dbs) console.log("databases:", dbs.databases.map((d) => d.name).join(", "));
      if (info) console.log("version:", info.version);
      await conn.close();
      process.exit(0);
    } catch (err) {
      console.log("FAILED");
      console.log("  name:", err.name);
      console.log("  message:", (err.message || "").slice(0, 300));
      if (err.reason) console.log("  reason:", String(err.reason).slice(0, 200));
    }
  }
  process.exit(1);
})();
