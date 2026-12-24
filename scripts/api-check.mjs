/* Runs the /api/progress function against an in-memory SQLite database built
   from the real schema: upload, then delete, on a key shared by two phones. */
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { onRequestPost } from "../functions/api/progress.js";
import { keyForEntry } from "../functions/_lib.js";

const db = new DatabaseSync(":memory:");
db.exec(readFileSync(new URL("../functions/schema.sql", import.meta.url), "utf8"));
const DB = { prepare: (sql) => ({ bind: (...a) => ({ run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...a).changes) } }) }) }) };
const env = { DB, LICENCE_SECRET: "test-secret" };
const post = async (body, e = env) => {
  const res = await onRequestPost({ request: new Request("http://x/api/progress", { method: "POST", body: JSON.stringify(body) }), env: e });
  return { status: res.status, ...(await res.json()) };
};
let failures = 0;
const assert = (ok, m) => { if (!ok) { failures++; console.error("FAIL:", m); } };
const rows = () => db.prepare("SELECT email, device FROM progress ORDER BY email, device").all().map((r) => r.email + "/" + r.device).join();

const email = "school@example.com", key = await keyForEntry(email, "bundle", env.LICENCE_SECRET);
const kids = [{ hash: "a", name: "A" }, { hash: "b", name: "B" }];
for (const device of ["phone1", "phone2"]) assert((await post({ email, device, children: kids })).ok, "upload " + device);
await post({ email: "other@example.com", device: "phone1", children: kids.slice(0, 1) });
const before = rows();

const del = { action: "delete", email, device: "phone1", key };
assert((await post({ ...del, key: "GB-AAAA-AAAA" })).status === 401 && rows() === before, "wrong key deletes nothing");
assert((await post({ ...del, key: undefined })).status === 401 && rows() === before, "missing key deletes nothing");
assert((await post({ ...del, email: "other@example.com" })).status === 401 && rows() === before, "key for another email deletes nothing");
assert((await post({ ...del, device: "" })).status === 400 && rows() === before, "device is required");
assert((await post(del, { LICENCE_SECRET: "test-secret" })).status === 503, "no database is an error, never a false success");
const done = await post({ ...del, email: " School@Example.com " });
assert(done.ok && done.deleted === 2, "deletes both children of this phone");
assert(rows() === "other@example.com/phone1,school@example.com/phone2,school@example.com/phone2", "other phones and customers keep theirs");
assert((await post(del)).deleted === 0, "deleting again is harmless");

console.log(failures ? failures + " FAILURES" : "API OK");
process.exit(failures ? 1 : 0);
