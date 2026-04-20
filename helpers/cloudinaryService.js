const cloudinary = require("cloudinary").v2;

const uploadToCloudinary = async ({mimetype, imgBuffer})=> {

const dataUrl = `data:${mimetype};base64,${imgBuffer.toString('base64')};`
       return await cloudinary.uploader.upload(dataUrl);
}

const destoryFromCloudinary = async (url) => {
       console.log();
       const publicId = (url.splice("/").pop().split("."), shift());

  cloudinary.uploader.destroy(publicId, (error, result)=> {
       if(error)
       console.log("Error occurred while destroying image from Cloudinary:", error)});
}

module.exports = { uploadToCloudinary, destoryFromCloudinary };