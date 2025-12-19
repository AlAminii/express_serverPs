import express from "express";
import { Pool } from "pg";
import dotenv from "dotenv"
import path from "path"

dotenv.config({path: path.join(process.cwd(), ".env")})
const app = express();
const port = 5000;

app.use(express.json());

const pool = new Pool({
  connectionString:`${process.env.CONNECT_STR}`
});

const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        age INT,
        phone VARCHAR(15),
        address TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS todos(
      
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(200) NOT NULL ,
      description TEXT ,
      completed BOOLEAN DEFAULT false,
      due_date DATE,
      created_at TIMESTAMP DEFAULT NOW(),

      update_at TIMESTAMP DEFAULT NOW()
      )
      
      `)

    console.log("✅ users table created or already exists");
  } catch (error) {
    console.error("❌ DB Error:", error);
  }
};

initDB();

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
