import express from "express";
import authRouter from "./routes/authRoute.js";
import userRoutes from "./routes/userRoute.js"
const app = express();
app.use(express.json());
app.use("/api/auth", authRouter)
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Marketplace API is running");
});

export default app;