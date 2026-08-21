import express from "express";
import multer, { memoryStorage } from "multer";
import authRouter from "./routes/authRoute.js";
import userRoutes from "./routes/userRoute.js"
import categoryRoutes from "./routes/categoryrRoute.js"
import brandRoutes from "./routes/brandRoute.js"
import productRoutes from "./routes/productRoute.js"
import cartRoutes from "./routes/cartRoute.js"
import orderRoutes from "./routes/orderRoute.js"
const upload = multer({ storage:multer.memoryStorage()})



const app = express();
app.use(express.json());
app.use("/api/auth", authRouter)
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/products", upload.array('images', 3),productRoutes);

app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.get("/", (req, res) => {
    res.send("Marketplace API is running");
});

export default app;