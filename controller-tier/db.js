import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "720429",
  database: "cloud_compiler"
});

db.connect(err => {
  if (err) console.log("DB Error: ", err);
  else console.log("DB Connected");
});

export default db;
