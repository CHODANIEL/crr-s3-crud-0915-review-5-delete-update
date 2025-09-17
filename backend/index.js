import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import filesRouter from "./routes/files.js";
import dns from "dns";
dns.setServers(['8.8.8.8', '1.1.1.1']); 
dns.setDefaultResultOrder("ipv4first");



console.log("Loaded MONGO_URI =", process.env.MONGO_URI);

const PORT = process.env.PORT
await mongoose.connect(process.env.MONGO_URI);
const app = express();


app.use(express.json());

app.use(cors({
  origin: process.env.FRONT_ORIGIN, credentials: true
})); // Vite 기본 포트
app.use(express.json());



app.use("/api/files", filesRouter);
app.get('/', (req, res) => {
  res.send("Hello world")
})
app.listen(PORT, () => console.log("server on", PORT));

