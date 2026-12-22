// Read-only API over made-up sample documents. Keys come only from the LOCKER_API_KEYS variable.
const types = [["School marksheet","Sample Exam Board"],["Driving permit","Sample Transport Office"],
  ["Tax card","Sample Revenue Office"],["Degree certificate","Sample University"]];
const people = ["Asha Sample","Bharat Demo","Charu Test","Dev Example","Esha Mock"];
const docs = people.flatMap((_, i) => types.slice(0, 2 + i % 3).map(([name, issuer], j) =>
  ({ id: `DOC-${i+1}0${j+1}`, person: i, name, issuer, verified: true })));

const reply = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export default async (req, context) => {
  if (req.method !== "GET") return reply({ error: "This API is read only" }, 405);
  const url = new URL(req.url);
  const keys = (process.env.LOCKER_API_KEYS || "").split(",").map(k => k.trim()).filter(Boolean);
  if (!keys.includes(req.headers.get("x-api-key"))) return reply({ error: "Missing or wrong API key" }, 401);

  if (url.pathname === "/v1/people") return reply(people.map((name, id) => ({ id, name })));
  if (url.pathname === "/v1/documents") {
    const p = url.searchParams.get("person");
    return reply(p === null ? docs : docs.filter(d => String(d.person) === p));
  }
  const d = docs.find(d => d.id === context.params.id);
  return d ? reply(d) : reply({ error: "Document not found" }, 404);
};

export const config = { path: ["/v1/people", "/v1/documents", "/v1/documents/:id"] };
