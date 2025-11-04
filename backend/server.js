import express from 'express';
import cors from 'cors';
import { MongoClient } from 'mongodb';

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb+srv://admin:smarterp@cluster0.lmco1oa.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "erp";
const client = new MongoClient(url);
let db; // global reference

async function connectDB() {
  try {
    await client.connect(); // ✅ Wait for connection
    db = client.db(dbName);
    console.log(`✅ Connected to MongoDB database: ${dbName}`);
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}

connectDB(); // connect once at startup

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

// Test route
app.get("/", (req, res) => {
  res.status(200).json("Hello World from Express JS");
});

// SIGNUP route
app.post("/signup", async (req, res) => {
  try {
    const result = await db.collection("users").insertOne(req.body);
    console.log("🆕 User registered:", result.insertedId);
    res.status(200).json({ message: "Registered Successfully" });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Database error" });
  }
});
