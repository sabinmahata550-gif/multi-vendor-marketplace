import express from "express";
import authRouter from "./routes/authRoute.js";
import userRoutes from "./routes/userRoute.js"
import categoryRoutes from "./routes/categoryrRoute.js"
import brandRoutes from "./routes/brandRoute.js"
import productRoutes from "./routes/productRoute.js"



const app = express();
app.use(express.json());
app.use("/api/auth", authRouter)
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/products", productRoutes);
app.get("/", (req, res) => {
    res.send("Marketplace API is running");
});

export default app;