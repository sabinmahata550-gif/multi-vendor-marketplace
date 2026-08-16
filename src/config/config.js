import dotenv from "dotenv";

dotenv.config();

const config = {
    port: process.env.PORT || "",
    mongoUri: process.env.MONGO_URI || "",
    jwt_Secret: process.env.JWT_SECRET || "",
    cloudinary: {
        cloud_Name: process.env.CLOUDINARY_CLOUD_NAME || "",
        api_key: process.env.CLOUDINARY_API_KEY || "",
        api_Secret: process.env.CLOUDINARY_API_SECRET || ""
    }
};


export default config;