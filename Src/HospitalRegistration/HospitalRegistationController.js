import HospitalRegistrationModel from "./HospitalRegistationModel.js";
import bcrypt from "bcrypt";


export const Registration = async (req, res) => {
    try {
        const { hName, email, userName, password, role, address } = req.body;

        const exsting = await HospitalRegistrationModel.findOne(({ userName: userName }, { email: email }));
        if (exsting) {
            return res.status(400).json({
                success: false,
                message: "User allready present with same UserName and email!"
            })
        }
        const hashpassword = await bcrypt.hash(password, 10);
        const add = new HospitalRegistrationModel({
            hospitalName: hName,
            email: email,
            userName: userName,
            password: hashpassword,
            role: role,
            address: address,
            photo: req.file.destination,

        })

        const data = await add.save();
        return res.status(201).json({
            success: true,
            message: 'Hospital registered successfully!',
            Data: data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error
        })
    }
}

export const Update = async (req, res) => {
    try {
        const id = req.params.id;
        const { hName, email, userName, address } = req.body;
        const update = {
            hName: hName,
            email: email,
            userName: userName,
            address: address
        }
        const data = HospitalRegistrationModel.findByIdAndUpdate(
            id,
            update,
            { new: true },
        )

        return res.status(201).json({
            success: true,
            message: "data update Succefully!",
            result: data
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error
        })
    }
}