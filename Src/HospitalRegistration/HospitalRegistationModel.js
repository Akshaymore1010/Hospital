import mongoose from "mongoose";
const HospitalRegistrationSchema = new mongoose.Schema({
    hospitalName: {
        type: String,
        required: true,

    },
    email: {
        type: String,
        required: true,
    },
    userName: {
        type: String
    },
    password: {
        type: String,
        required: true

    },
    role: {
        type: String,
        required: true,
        enum: ["user", "admin"],
        default: "user"
    },
    address: {
        type: String
    },
    photo: {
        type: String

    },
    rowStaus: {
        type: Number,
        default: 0
    },
},
    {
        timestamps: true
    })

const HospitalRegistrationModel = mongoose.model("HospitalRegistrationModel", HospitalRegistrationSchema);
export default HospitalRegistrationModel;