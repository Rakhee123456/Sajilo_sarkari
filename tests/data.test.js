// Data integrity checks for the verified catalogue.
// Run from the project root: node tests/data.test.js
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const data = require("../server/src/data");

const serviceTextFields = [
  "titleEn", "titleNe", "descEn", "descNe", "eligibility", "eligibilityNe",
  "fee", "feeNe", "officeHours", "officeHoursNe", "counter", "counterNe",
  "estimatedTime", "estimatedTimeNe", "officialSource", "lastVerified",
];
const officeTextFields = [
  "name", "nameNe", "district", "address", "addressNe", "hours", "hoursNe",
  "counterNote", "counterNoteNe", "phone",
];

assert.strictEqual(data.services.length, 8, "expected 8 verified services");
assert.strictEqual(data.offices.length, 17, "expected 17 verified offices");
assert.match(data.LAST_VERIFIED, /^\d{4}-\d{2}-\d{2}$/, "verified date should be ISO");

const slugs = new Set();
for (const service of data.services) {
  assert.ok(service.slug && !slugs.has(service.slug), "service slug should be unique: " + service.slug);
  slugs.add(service.slug);
  for (const field of serviceTextFields) {
    assert.ok(typeof service[field] === "string" && service[field].trim(), `${service.slug}.${field} is empty`);
  }
  assert.ok(service.officialSource.startsWith("https://"), `${service.slug} source must be HTTPS`);
  if (service.onlinePortal) assert.ok(service.onlinePortal.startsWith("https://"), `${service.slug} portal must be HTTPS`);
  assert.ok(Array.isArray(service.steps) && service.steps.length, `${service.slug} needs steps`);
  for (const [index, step] of service.steps.entries()) {
    assert.ok(step.en && step.ne, `${service.slug} step ${index + 1} needs English and Nepali`);
  }
  assert.ok(Array.isArray(service.documents) && service.documents.length, `${service.slug} needs documents`);
  for (const [index, doc] of service.documents.entries()) {
    assert.ok(doc.nameEn && doc.nameNe, `${service.slug} document ${index + 1} needs English and Nepali`);
    if (doc.note) assert.ok(doc.noteNe, `${service.slug} document ${index + 1} note needs Nepali`);
  }
  assert.ok(Array.isArray(service.commonMistakes) && service.commonMistakes.length, `${service.slug} needs mistakes`);
  assert.strictEqual(service.commonMistakes.length, service.commonMistakesNe.length, `${service.slug} mistake translations mismatch`);
  assert.ok(data.offices.some((office) => (office.services || []).includes(service.slug)), `${service.slug} should have an office`);
}

const serviceSlugs = new Set(data.services.map((service) => service.slug));
const officeNames = new Set();
for (const office of data.offices) {
  assert.ok(office.name && !officeNames.has(office.name), "office name should be unique: " + office.name);
  officeNames.add(office.name);
  for (const field of officeTextFields) {
    assert.ok(typeof office[field] === "string" && office[field].trim(), `${office.name}.${field} is empty`);
  }
  assert.ok(Array.isArray(office.services) && office.services.length, `${office.name} needs services`);
  for (const slug of office.services) assert.ok(serviceSlugs.has(slug), `${office.name} references an unknown service: ${slug}`);
}

assert.strictEqual(data.services.find((service) => service.slug === "pan").onlinePortal, "https://taxpayerportalb.ird.gov.np/");
assert.strictEqual(data.services.find((service) => service.slug === "voter-id").onlinePortal, "https://applyvr.election.gov.np/");
assert.ok(data.services.find((service) => service.slug === "voter-id").steps[0].en.includes("applyvr.election.gov.np"));

const text = JSON.stringify({ services: data.services, offices: data.offices });
assert.ok(!/\b(demo|mock|lorem|placeholder|fake data|sample data)\b/i.test(text), "catalogue contains demo or placeholder wording");

const serverFile = path.resolve(__dirname, "../server/src/data.js");
const serverText = fs.readFileSync(serverFile, "utf8");
const expectedExport = serverText.replace(
  "module.exports = { services, offices, LAST_VERIFIED };",
  "export { services, offices, LAST_VERIFIED };"
);
for (const target of ["../client/src/data.js", "../mobile/src/data.js"]) {
  assert.strictEqual(fs.readFileSync(path.resolve(__dirname, target), "utf8"), expectedExport, target + " is out of sync with server data");
}

console.log(`All data integrity tests passed: ${data.services.length} services, ${data.offices.length} offices`);
