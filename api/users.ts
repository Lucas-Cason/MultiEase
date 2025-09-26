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
      const { departament } = req.query;

      let result;
      if (departament) {
        result = await db.query(
          `
          SELECT u.id, u.name, d.name AS departament
          FROM multichurch.users u
          INNER JOIN multichurch.departament d ON u.departament_id = d.id
          WHERE d.name = $1
          ORDER BY u.id ASC
          `,
          [departament]
        );
      } else {
        result = await db.query(
          `
          SELECT u.id, u.name, d.name AS departament
          FROM multichurch.users u
          INNER JOIN multichurch.departament d ON u.departament_id = d.id
          ORDER BY u.id ASC
          `
        );
      }

      return res.status(200).json(result.rows);
    }

    if (req.method === "POST") {
      const { name, departament } = req.body;

      const deptResult = await db.query(
        `SELECT id FROM multichurch.departament WHERE name = $1`,
        [departament]
      );

      if (deptResult.rowCount === 0) {
        return res.status(400).json({ error: "Departamento não encontrado" });
      }

      const departament_id = deptResult.rows[0].id;

      const result = await db.query(
        `INSERT INTO multichurch.users (name, departament_id) VALUES ($1, $2) RETURNING *`,
        [name, departament_id]
      );

      return res.status(201).json(result.rows[0]);
    }

    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).json({ error: `Método ${req.method} não permitido` });
  } catch (err: unknown) {
    console.error("Erro no endpoint /api/users:", err);
    return res.status(500).json({ error: "Erro interno do servidor" });
  }
}