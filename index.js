import express from "express";
import cors from "cors";
import pkg from "pg";

const { Pool } = pkg;

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "(Cknight)755",
  database: "likeme",
  port: 5432,
  allowExitOnIdle: true,
});

app.get("/posts", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM posts");
    res.json(rows);
  } catch (error) {
      console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/posts", async (req, res) => {
  try {
    const { titulo, img, descripcion, likes } = req.body;
    const query =
      "INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, $4) RETURNING *";
    const values = [titulo, img, descripcion, likes];
    const { rows } = await pool.query(query, values);
    res.json(rows[0]);
  } catch (error) {
      console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(3000, () => console.log("SERVIDOR ENCENDIDO"));
