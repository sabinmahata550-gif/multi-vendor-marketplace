import app from "./app.js";
import connectCloudinary from "./config/cloudinary.js";
import config from "./config/config.js";
import connectDB from "./config/db.js";

connectDB();
connectCloudinary();
app.listen(config.port, () => {
    console.log(`Example app listening on port ${config.port}`);
});