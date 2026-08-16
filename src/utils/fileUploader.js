import { v2 as cloudinary } from "cloudinary";

const uploadFile = async (files) => {
    const uploadedFiles = [];

    for (const file of files) {
        const result = await new Promise((resolve, reject) => {

            cloudinary.uploader.upload_stream(
                {
                    folder: "ProductImages",
                    allowed_formats: ["jpg", "png", "webp"],
                },
                (error, data) => {
                    if (error) {
                            console.log("CLOUDINARY ERROR:", error);

                        return reject(error);
                    }

                    resolve(data);
                }
            ).end(file.buffer);
        });
        uploadedFiles.push(result.secure_url);
    }

    return uploadedFiles;
};

export default uploadFile;