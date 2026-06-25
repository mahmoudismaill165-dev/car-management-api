const jwt = require("jsonwebtoken");
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const register = async (req, res) => {
    try {
        const { email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            email,
            password: hashedPassword 
        });
        await newUser.save();
        res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        res.status(500).json({ message: 'server error', error: error.message });
    }
};
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(500).json({ message: "Invalid credentials" });
        }
const token = jwt.sign(
    { userId: user._id }, 
    process.env.JWT_SECRET, 
    { expiresIn: '1h' }
);
res.status(200).json({ 
    message: "Login successful",
    token: token 
});
    } catch (error) {
        res.status(500).json({ message: "server error", error: error.message });
    }
};
module.exports = { register, login };