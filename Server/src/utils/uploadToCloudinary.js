const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadPdf = (buffer, filename) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "notes",
        resource_type: "raw",
        public_id: filename.replace(".pdf", ""),
        format: "pdf",

        // 🔥 REQUIRED FOR DOWNLOAD + BACKEND ACCESS
        access_mode: "public",
        type: "upload",
      },
      (error, result) => {
        if (error) {
          console.error("CLOUDINARY UPLOAD ERROR:", error);
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    // ✅ Pipe buffer AFTER stream is created
    streamifier.createReadStream(buffer).pipe(stream);
  });
};

module.exports = uploadPdf;
