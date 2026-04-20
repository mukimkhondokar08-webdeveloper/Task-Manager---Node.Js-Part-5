const express = require("express");
const router = express.Router();
const authRoute = require("./authRoute");
const projectRoute = require("./projectRoute");
const { authMiddleware } = require("../middleware/authMiddleware");

router.get("/", (req, res)=> {
    res.status(200).send("Welcome to Task Manager API")
})

router.use("/auth", authRoute);

router.use("/project", authMiddleware, projectRoute);

module.exports = router;