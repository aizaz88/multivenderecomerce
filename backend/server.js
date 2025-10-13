const app = require("./app");
const connectDatabase = require("./db/Database");
const cloudinary = require("cloudinary");
//uncaught exception
process.on("uncoughtException", (err) => {
  console.log(`ERROR: ${err.message}`);
  console.log("Shutting down the system for handling uncoughtEseption");
});

//config
if (process.env.NODE_ENV !== "PRODUCTION") {
  require("dotenv").config({
    path: "backend/config/.env",
  });
}

//connect DB
//connectDatabase();
//CLOUDINARY---------
// Cloudinary setup
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
//////////////////////
connectDatabase().then(() => {
  // Start server only after DB connection
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
});
