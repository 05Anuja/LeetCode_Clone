import userModel from "../models/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const registerUser = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        const existingUser = await userModel.findOne({email});
        if (existingUser) {
            return res.status(400).json({
                message: "User already exist"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.create({
            name, email, password: hashedPassword
        });

        const token = jwt.sign(
            {id: newUser._id},
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        );

        res.status(200).json({
            message: "User registered successfully",
            token,
            User: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
            }
        })

    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }    
}

export const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await userModel.findOne({email});
        if (!user) {
            return res.status(400).json({
                message: "User doesn't exists!"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Password!"
            })
        }
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        );

        res.status(200).json({
            message: "User Login Successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
                
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}