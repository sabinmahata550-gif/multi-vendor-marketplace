import app from "./app.js";
import config from "./config/config.js";
import connectDB from "./config/db.js";

connectDB();

app.listen(config.port, () => {
    console.log(`Example app listening on port ${config.port}`);
});