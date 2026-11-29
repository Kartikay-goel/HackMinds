const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateTokenAndSetCookie = (userId, res) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    });

    res.cookie('jwt', token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        secure: process.env.NODE_ENV === "production",
    });
};



const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ error: "All fields are required" });

        }
        if (password.length < 6) {
            return res.status(400).json({ error: "Password should be at least 6 characters" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json(
                { error: "Email already registered" }
            );

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User(
            {
                name,
                email,
                password: hashedPassword
            });

        await newUser.save();
        generateTokenAndSetCookie(newUser._id, res);

       res.status(201).json({
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            credits: newUser.credits
        });


    }
    catch (error) {
        console.log('SignUp Error:', error);
        res.status(500).json({ error: "Internal Server Error" });

    }
};

const login = async (req, res) => {

    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ error: "Invalid Email or Password" });

        }
        const isPassword = await bcrypt.compare(password, user.password);

        if (!isPassword) {
            return res.status(400).json({ error: "Invalid Email or Password" });
        }

        generateTokenAndSetCookie(user._id, res);

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            credits: user.credits
        });

    } catch (error) {
        console.log("Login Error", error);
        res.status(500).json({ error: "Internal Servor Error" });
    }
};

const logout = (req, res) => {

    try {
        res.cookie('jwt', '', { maxAge: 0 });
        res.status(200).json({ message: 'Logged out successfully' });

    } catch (error) {
        console.log('Logout Error:', error),
            res.status(500).json({ error: "Internal Servor Error" });
    }
};



module.exports = { signup, login, logout };
