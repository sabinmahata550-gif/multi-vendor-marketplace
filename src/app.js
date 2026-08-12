import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Marketplace API is running");
});

export default app;