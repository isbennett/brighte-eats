const express = require("express");
const cors = require("cors");
const { randomUUID } = require("crypto");
const { getLeads, saveLead } = require("./leadStore");
const { validateLead, VALID_SERVICES } = require("./validation");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/services", (req, res) => {
  res.json({ services: VALID_SERVICES });
});

app.get("/api/leads", async (req, res, next) => {
  try {
    const { service } = req.query;
    const leads = await getLeads();

    if (service) {
      return res.json(leads.filter((lead) => lead.services.includes(service)));
    }

    res.json(leads);
  } catch (error) {
    next(error);
  }
});

app.post("/api/leads", async (req, res, next) => {
  try {
    const result = validateLead(req.body);

    if (!result.isValid) {
      return res.status(400).json({
        message: "Lead validation failed.",
        errors: result.errors,
      });
    }

    const lead = {
      id: randomUUID(),
      ...result.value,
      createdAt: new Date().toISOString(),
    };

    const savedLead = await saveLead(lead);

    res.status(201).json(savedLead);
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({
    message: "Something went wrong.",
  });
});

module.exports = app;
