const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../src/app");
const { clearLeads } = require("../src/leadStore");

test("POST /api/leads saves and returns a lead", async () => {
  await clearLeads();

  const response = await request(app)
    .post("/api/leads")
    .send({
      name: "Isobel Bennett",
      email: "isobel@example.com",
      mobile: "0455123456",
      postcode: "2112",
      services: ["delivery", "payment"],
    })
    .expect(201);

  assert.equal(response.body.name, "Isobel Bennett");
  assert.equal(response.body.email, "isobel@example.com");
  assert.ok(response.body.id);
  assert.ok(response.body.createdAt);
  assert.deepEqual(response.body.services, ["delivery", "payment"]);
});

test("GET /api/leads returns created leads", async () => {
  await clearLeads();

  await request(app)
    .post("/api/leads")
    .send({
      name: "Test User",
      email: "test@example.com",
      mobile: "0455123456",
      postcode: "2000",
      services: ["pick-up"],
    })
    .expect(201);

  const response = await request(app).get("/api/leads").expect(200);

  assert.equal(response.body.length, 1);
  assert.equal(response.body[0].name, "Test User");
  assert.deepEqual(response.body[0].services, ["pick-up"]);
});
