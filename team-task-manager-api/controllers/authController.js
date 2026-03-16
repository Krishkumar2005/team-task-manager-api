import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";
import { User } from "../models/User.js";

export const register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id, user.role)
        });

    } catch (error) {
        console.log("Error in user register ", error.message)
        res.status(500).json({ message: error.message });
    }

};

export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        res.json({
            id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id, user.role)
        });

    } catch (error) {
        console.log("Error in user login ", error.message)
        res.status(500).json({ message: error.message });
    }

};