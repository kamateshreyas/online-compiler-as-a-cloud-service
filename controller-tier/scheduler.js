import fetch from "node-fetch";
import { pickServer } from "./loadBalancer.js";

export default async function scheduleProgram(code, language) {
  const server = pickServer();

  const res = await fetch(server, {
    method: "POST",
    body: JSON.stringify({ code, language }),
    headers: { "Content-Type": "application/json" }
  });

  const data = await res.json();
  return data.output;
}
