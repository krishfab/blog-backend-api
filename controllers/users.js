const User = require("../models/User");
const bcrypt = require("bcrypt");
const auth = require("../auth");

// Register user
module.exports.registerUser = async (req, res) => {
    try {
        const { firstName, lastName, username, email, password } = req.body;

        if (!firstName || !lastName || !username || !email || !password) {
            return res.status(400).send({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).send({ message: "Email already in use" });
        }

        const newUser = new User({ firstName, lastName, username, email, password });
        await newUser.save();

        return res.status(201).send({ message: "User registered successfully" });
    } catch (err) {
        console.error(err);
        return res.status(500).send({ message: "Server error" });
    }
};

// Login user
module.exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).send({ message: "User not found" });

        const isPasswordCorrect = bcrypt.compareSync(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(401).send({ message: "Invalid email or password" });
        }

        const token = auth.createAccessToken(user);
        return res.status(200).send({ token });
    } catch (err) {
        console.error(err);
        return res.status(500).send({ message: "Server error" });
    }
};

// Get profile (protected)
module.exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) return res.status(404).send({ message: "User not found" });

        return res.status(200).send(user);
    } catch (err) {
        console.error(err);
        return res.status(500).send({ message: "Server error" });
    }
};

// Update profile (protected)
module.exports.updateProfile = async (req, res) => {
    try {
        const userId = req.user.id; // from verify middleware
        const { firstName, lastName, username, email, password } = req.body;

        // Build the fields to update
        const updates = {};
        if (firstName) updates.firstName = firstName;
        if (lastName) updates.lastName = lastName;
        if (username) updates.username = username;
        if (email) updates.email = email;
        if (password) updates.password = bcrypt.hashSync(password, 10); // hash new password

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updates },
            { new: true, runValidators: true }
        ).select("-password"); // exclude password from response

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
};

