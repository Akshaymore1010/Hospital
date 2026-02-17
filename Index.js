import express from "express";
const router = express.Router();
import UserRouts from "./Src/HospitalRegistration/HospitalRegistrationRoutes.js";
router.use("/registration", UserRouts);


export default router;