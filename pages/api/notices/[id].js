import { prisma } from "../../../lib/prisma";
import { validateNoticeInput } from "../../../lib/noticeValidation";

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export default async function handler(req, res) {
  const id = parseId(req.query.id);

  if (!id) {
    return res.status(400).json({ error: "Invalid notice id." });
  }

  if (req.method === "GET") {
    const notice = await prisma.notice.findUnique({ where: { id } });
    if (!notice) return res.status(404).json({ error: "Notice not found." });
    return res.status(200).json({ notice });
  }

  if (req.method === "PUT" || req.method === "PATCH") {
    const validation = validateNoticeInput(req.body || {});
    if (!validation.isValid) {
      return res.status(400).json({ errors: validation.errors });
    }

    try {
      const notice = await prisma.notice.update({
        where: { id },
        data: validation.data
      });
      return res.status(200).json({ notice });
    } catch (error) {
      if (error.code === "P2025") {
        return res.status(404).json({ error: "Notice not found." });
      }
      throw error;
    }
  }

  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({ where: { id } });
      return res.status(204).end();
    } catch (error) {
      if (error.code === "P2025") {
        return res.status(404).json({ error: "Notice not found." });
      }
      throw error;
    }
  }

  res.setHeader("Allow", ["GET", "PUT", "PATCH", "DELETE"]);
  return res.status(405).json({ error: "Method not allowed." });
}
