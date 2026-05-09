// ui-tier/compile.js
const runBtn = document.getElementById("runBtn");
const loader = document.getElementById("loader");
const outputEl = document.getElementById("output");
const timeMeta = document.getElementById("timeMeta");
const statusMeta = document.getElementById("statusMeta");

runBtn.addEventListener("click", compile);

async function compile() {
  const code = document.getElementById("code").value;
  const language = document.getElementById("language").value;
  const token = localStorage.getItem("token");

  loader.style.display = "inline";
  runBtn.disabled = true;
  outputEl.textContent = "";
  timeMeta.textContent = "";

  const started = performance.now();

  try {
    const res = await fetch("http://localhost:5001/compile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, language, token })
    });

    if (!res.ok) {
      const text = await res.text();
      outputEl.textContent = "Controller error: " + text;
      statusMeta.textContent = "Error";
      statusMeta.style.color = "red";
    } else {
      const data = await res.json();
      const done = performance.now();
      const timeMs = Math.round(done - started);
      timeMeta.textContent = `Execution time: ${timeMs} ms`;
      outputEl.textContent = data.output || "No output received.";
      statusMeta.textContent = "OK";
      statusMeta.style.color = "green";
    }
  } catch (e) {
    outputEl.textContent = "Network error: " + String(e);
    statusMeta.textContent = "Network";
    statusMeta.style.color = "orange";
  } finally {
    loader.style.display = "none";
    runBtn.disabled = false;
  }
}
