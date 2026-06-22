const fs = require("fs/promises");
const path = require("path");

const DATA_FILE = path.join(
  __dirname,
  "data",
  process.env.NODE_ENV === "test" ? "leads.test.json" : "leads.json",
);

async function ensureDataFile() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, "[]", "utf-8");
  }
}

async function getLeads() {
  await ensureDataFile();
  const data = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(data);
}

async function saveLead(lead) {
  const leads = await getLeads();
  leads.push(lead);
  await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2));
  return lead;
}

async function clearLeads() {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, "[]", "utf-8");
}

module.exports = {
  getLeads,
  saveLead,
  clearLeads,
};
