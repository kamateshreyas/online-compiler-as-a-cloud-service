// controller-tier/server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import fetch from "node-fetch";
import os from "os";
import scheduleProgram from "./scheduler.js";
import { findUser, createUser } from "./models/User.js";
import { getHistory, saveProgram } from "./models/Program.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const SECRET = "CLOUD-SERVICE";
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "change_this_admin_token"; // change this in production

// ---------- existing register / login endpoints ----------
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  bcrypt.hash(password, 10, (err, hash) => {
    createUser(username, hash, () => {
      res.json({ message: "User Registered Successfully!" });
    });
  });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  findUser(username, (err, result) => {
    if (!result[0]) return res.json({ message: "User not found!" });

    bcrypt.compare(password, result[0].password, (err, ok) => {
      if (!ok) return res.json({ message: "Wrong password!" });

      const token = jwt.sign({ id: result[0].id }, SECRET);
      res.json({ token });
    });
  });
});

// ---------- compile endpoint (unchanged scheduling use) ----------
app.post("/compile", async (req, res) => {
  const { code, language, token } = req.body;
  let user_id = null;

  if (token) {
    try {
      const decoded = jwt.verify(token, SECRET);
      user_id = decoded.id;
    } catch (e) {
      user_id = null;
    }
  }

  const output = await scheduleProgram(code, language);

  if (user_id) {
    saveProgram(user_id, language, code, output);
  }

  res.json({ output });
});

// ---------- history endpoint ----------
app.post("/history", (req, res) => {
  try {
    const decoded = jwt.verify(req.body.token, SECRET);
    getHistory(decoded.id, (err, rows) => {
      res.json(rows);
    });
  } catch (e) {
    res.json([]);
  }
});

// Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Controller running on port ${PORT}`));


