const User = require("../models/User");

// Register User or Admin (Admin only for now through Postman)
const registerUser = async (req, res) => {
    const { name, email, mobile, password, rePassword, role } = req.body;

    // Check if passwords match
    if (password !== rePassword) {
        return res.status(400).json({ message: "Passwords do not match" });
    }

    // Check if a user already exists with the given email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
    }

    // Create new user
    const newUser = new User({ name, email, mobile, password, role });

    try {
        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(400).json({ message: "Error registering user", error });
    }
};

// Admin login
const loginUser = async (req, res) => {
    const { email, password, role } = req.body;

    // Admin login with hardcoded admin credentials
    if (role === 'admin') {
        if (email === 'admin@example.com' && password === 'adminpassword') {
            return res.status(200).json({
                message: 'Admin login successful',
                role: 'admin',
            });
        } else {
            return res.status(400).json({ message: 'Invalid admin credentials' });
        }
    }

    // For regular user, perform the regular login check
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }

    if (password !== user.password) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    // Return user details on successful login (role)
    res.status(200).json({
        message: "Login successful",
        role: user.role,
    });
};

// Get all users (Admin only)
const getAllUsers = async (req, res) => {
    // Check if the requester is an admin
    const { role } = req.body;

    if (role !== 'admin') {
        return res.status(403).json({ message: 'Only admin can view all users' });
    }

    try {
        const users = await User.find({}, "-password");
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error });
    }
};

module.exports = { registerUser, loginUser, getAllUsers };