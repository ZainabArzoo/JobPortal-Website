import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import getDataUri from "../utils/datauri.js"
import cloudinary from "../utils/cloudinary.js";


export const register = async (req, res) => {
    try {
        const { fullname, email, phonenumber, password, role } = req.body;

        
        if (!fullname || !email || !phonenumber || !password || !role) {
            return res.status(400).json({
                message: "something is missing",
                success: false
            });

        };


        // file setup 
        const file = req.file;
        const fileUri = getDataUri(file)
        const cloudResponse= await cloudinary.uploader.upload(fileUri.content)


        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({
                message: "user already exist with this email",
                success: false

            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            fullname,
            email,
            phonenumber,
            password: hashedPassword,
            role,
            profile:{
                profilePhoto:cloudResponse.secure_url

            }
        })
        return res.status(201).json({
            message: "Account created succesfully",
            success: true
        })

    } catch (error) {

        console.log(error);



    }


}

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "something is missing",
                success: false
            });

        };
        let user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                message: "incorrect email or password",
                success: false
            })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            user = {
                _id: user._id,
                fullname: user.fullname,
                email: user.email,
                phonenumber: user.phonenumber,
                role: user.role,
                profile: user.profile

            }
            return res.status(400).json({
                message: "Incorrect email or password",
                success: false
            })
        };
        if (user.role !== role) {
            return res.status(400).json({
                message: "Account does not exist with current role",
                success: false
            });
        }
        const tokendata = {
            userId: user._id
        }
        const token = jwt.sign(tokendata, process.env.SECRET_KEY, { expiresIn: "1d" });
        return res.status(200).cookie("token", token, { maxAge: 1 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: "strict" }).json({
            message: `welcome back ${user.fullname}`,
            user,
            success: true
        })
    } catch (error) {
        console.log(error);


    }
}
export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "logged out succesfully",
            success: true
        })
    } catch (error) {

    }
}
export const updateProfile = async (req, res) => {
    try {
        const { fullname, email, phonenumber, bio, skills } = req.body;


        const file = req.file;

        const fileUri = getDataUri(file)
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content)



        let skillsArray;
        if (skills) {
            skillsArray = skills.split(",");

        }

        const userId = req.id;

        let user = await User.findById(userId);


        if (!user) {
            return res.status(400).json({
                message: "user not found",
                success: false
            })
        }

        if (fullname) user.fullname = fullname
        if (email) user.email = email
        if (phonenumber) user.phonenumber = phonenumber
        if (bio) user.profile.bio = bio
        if (skills) user.profile.skills = skillsArray


        // resume
        if (cloudResponse) {
            // save the cloudinary file
            user.profile.resume - cloudResponse.secure_url
            // save the original uploaded file name
            user.profile.resumeOriginalName = file.originalname
        }

        await user.save();

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phonenumber: user.phonenumber,
            role: user.role,
            profile: user.profile

        }
        return res.status(200).json({
            message: "profile updated succesfully",
            user,
            success: true
        })

    } catch (error) {
        console.log(error);
    }
}