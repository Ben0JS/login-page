import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const SECRET_KEY = process.env.SECRET_KEY || "supersecret";

app.use(cors());
app.use(bodyParser.json());


const USER = { username: "admin", password: "1234" };


app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    const token = jwt.sign({ username: USER.username }, SECRET_KEY, { expiresIn: "2h" });
    return res.json({ success: true, token });
  }

  res.status(401).json({ success: false, message: "Invalid credentials" });
});


app.listen(PORT, () => {
  console.log(`✅ Express API running on port ${PORT}`);
});
