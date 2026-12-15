import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

export async function saveInquiry({ name, email, subject, message }) {
  const inbox = join(process.cwd(), "..", "portfolio-inbox");
  await mkdir(inbox, { recursive: true, mode: 0o700 });
  const entry = {
    receivedAt: new Date().toISOString(),
    name: name.trim(), email: email.trim(),
    subject: subject.trim(), message: message.trim(),
  };
  await writeFile(join(inbox, randomUUID() + ".json"), JSON.stringify(entry, null, 2), {
    flag: "wx", mode: 0o600, encoding: "utf8",
  });
}
