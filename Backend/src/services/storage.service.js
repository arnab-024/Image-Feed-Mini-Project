const ImageKit = require('@imagekit/nodejs')
const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadFile(buffer) {
    try {
        const result = await imagekit.files.upload({
            file: buffer.toString('base64'),
            fileName: "image.jpg"
        });
        console.log("File uploaded successfully:", result);
        return result;
    } catch (error) {
        console.error("Error uploading file:", error);
        throw error;
    }
}
module.exports = uploadFile;