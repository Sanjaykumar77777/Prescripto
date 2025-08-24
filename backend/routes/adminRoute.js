import express from "express";
import { addDoctor } from "../controllers/adminController.js";
import upload from "../middlewares/multer.js";

// create the router
const adminRouter = express.Router();

// end points
adminRouter.post("/add-doctor", upload.single("image"), addDoctor);

export default adminRouter;
