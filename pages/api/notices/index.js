import { prisma } from "../../../lib/prisma";
import { validateNoticeInput } from "../../../lib/noticeValidation";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const notices = await prisma.notice.findMany({
      orderBy: [{ priority: "desc" }, { publishDate: "desc" }, { createdAt: "desc" }]
    });
    return res.status(200).json({ notices });
  }

  if (req.method === "POST") {
    const validation = validateNoticeInput(req.body || {});
    if (!validation.isValid) {
      return res.status(400).json({ errors: validation.errors });
    }

    const notice = await prisma.notice.create({ data: validation.data });
    return res.status(201).json({ notice });
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: "Method not allowed." });
}
