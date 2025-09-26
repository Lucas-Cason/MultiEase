import { VercelRequest, VercelResponse } from "@vercel/node";
import { db } from "./db";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    if (req.method === "GET") {
      const result = await db.query(
        `SELECT * FROM multichurch.departament ORDER BY id ASC`
      );

      return res.status(200).json(result.rows);
    }

    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: `Método ${req.method} não permitido` });
  } catch (err: unknown) {
    console.error(
      "Erro no endpoint /api/departament:",
      err instanceof Error ? err.message : err
    );
    return res.status(500).json({ error: "Erro interno do servidor" });
  }
}