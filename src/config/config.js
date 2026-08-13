import dotenv from "dotenv";

dotenv.config();

const config = {
    port: process.env.PORT || "",
    mongoUri: process.env.MONGO_URI||"",
    jwt_Secret:process.env.JWT_SECRET||""
};

export default config;