const cloudinary = require('cloudinary').v2;

const cloudinaryConfig = () =>{
  cloudinary.config({
    cloud_name: "dbirjleci",
    api_key: "178819965512634",
    api_secret: "YItYLjTiLCPMVorpw4mxBLq_7yA",
  });
}


  module.exports = cloudinaryConfig;