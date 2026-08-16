import config from "./config.js";
import { v2 as cloudinary } from 'cloudinary';

function connectCloudinary() {
    cloudinary.config({
        cloud_name: config.cloudinary.cloud_Name,
        api_key: config.cloudinary.api_key,
        api_secret: config.cloudinary.api_Secret
    });

}

export default connectCloudinary;