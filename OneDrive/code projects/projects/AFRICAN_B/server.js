import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import pkg from "pg";

const app = express();
const port = 3000; // Declare your port here


const { Pool } = pkg; // Pulls out the Pool class from the pg module

// Create a pool to connect to your PostgreSQL database
const pool = new Pool({
  user: "postgres", // ✅ default unless changed
  host: "localhost",        // Server location (localhost for local dev)
  database: "church_db",       // Your database name
  password: "1215",         // Your password from pgAdmin
  port: 5432,               // Default port for PostgreSQL
});


// Fix for __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// Routes
app.get("/", (req, res) => res.render("index"));
app.get("/about", (req, res) => res.render("about"));
app.get("/contact", (req, res) => res.render("contact"));
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;
    console.log("Contact form submitted:", { name, phone_number, message });
    res.send("Message received! We'll be in touch.");
});
app.get("/service", (req, res) => res.render("service"));
app.get("/register", (req, res) => res.render("register"));
app.post("/register", async (req, res) => {
    const { name, number, branch } = req.body;
  
    try {
      const query = `
        INSERT INTO registrations (name, phone_number, branch)
        VALUES ($1, $2, $3)
        RETURNING *;
      `;
      const values = [name, number, branch];
      const result = await pool.query(query, values);
  
      console.log("Inserted:", result.rows[0]);
      res.redirect("/register");
    } catch (err) {
      console.error("Database insert error:", err);
      res.status(500).send("Oops! Something went wrong. Try again later.");
    }
  });
  


// Start server on 0.0.0.0 to allow external access
app.listen(port, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${port}`);
});
