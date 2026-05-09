// compilation-tier/compilerServer1.js  (same for server2 with port 6002)
import express from "express";
import bodyParser from "body-parser";
import { exec } from "child_process";
import fs from "fs";
import os from "os";

const app = express();
app.use(bodyParser.json());

// Execution endpoint
app.post("/execute", (req, res) => {
  const { code, language } = req.body;

  const filename = language === "java" ? "Main.java" : (language === "c" ? "program.c" : "program.cpp");
  fs.writeFileSync(filename, code);

  let cmd;
  if (language === "c")  cmd = `gcc program.c -o a && ./a`;
  if (language === "cpp") cmd = `g++ program.cpp -o a && ./a`;
  if (language === "java") cmd = `javac Main.java && java Main`;

  exec(cmd, { timeout: 5000 }, (err, stdout, stderr) => {
    // return stderr if present else stdout
    if (stderr && stderr.trim() !== "") {
      return res.json({ output: `⚠️ Compilation Warning/Error:\n${stderr}` });
    }
    return res.json({ output: stdout && stdout.trim() !== "" ? stdout : (err ? String(err) : "No output") });
  });
});

// Status endpoint for metrics
app.get("/status", (req, res) => {
  const mem = os.freemem();
  const total = os.totalmem();
  const load = os.loadavg();
  const cpus = os.cpus().length;
  const procMem = process.memoryUsage();

  res.json({
    host: os.hostname(),
    loadavg: load,
    cpus,
    freeMem: mem,
    totalMem: total,
    memUsagePercent: Math.round((1 - mem/total) * 100),
    processMem: procMem,
    uptime: os.uptime()
  });
});

const PORT = process.env.PORT || 6002; // for server2 use 6002
app.listen(PORT, () => console.log(`Compiler Server on ${PORT}`));