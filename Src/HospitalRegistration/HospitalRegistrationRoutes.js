import express from "express";
const router = express.Router();
import { Registration, Update } from "./HospitalRegistationController.js";
import multer from "multer";


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);

    }
});
const upload = multer({ storage: storage });
router.post("/HospitalAdd", upload.single("photo"), Registration);
router.put("/update/:id", Update);


export default router;
