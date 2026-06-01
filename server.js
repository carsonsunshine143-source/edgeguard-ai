import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import tradeRoutes from "./routes/trade.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/trade", tradeRoutes);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("Client connected");
  setInterval(() => {
    socket.emit("signal", {
      symbol: "AAPL",
      score: Math.floor(Math.random()*100),
      message: "AI-generated probability signal"
    });
  }, 5000);
});

server.listen(4000, () => console.log("Backend running"));
