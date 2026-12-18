
const users = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "development_secret_change_me";

// Apna registered email yahan likho
const ADMIN_EMAIL = "aasiya@gmail.com";

// Register
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (users.find(u => u.email === email)) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: users.length + 1,
            name,
            email,
            password: hashedPassword,
            role: email.toLowerCase() === ADMIN_EMAIL.toLowerCase()
                ? "admin"
                : "user"
        };

        users.push(newUser);

        res.status(201).json({
            success: true,
            message: "Registration successful",
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};

// Login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = users.find(u => u.email === email);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            success: true,
            message: "Login successful",
            token
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};

// Get All Users
const getUsers = (req, res) => {
    const safeUsers = users.map(({ password, ...user }) => user);

    res.json({
        success: true,
        users: safeUsers
    });
};

// Get User By ID
const getUserById = (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const { password, ...safeUser } = user;

    res.json({
        success: true,
        user: safeUser
    });
};

// Update User
const updateUser = (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    const { password, ...safeUser } = user;

    res.json({
        success: true,
        user: safeUser
    });
};

// Delete User
const deleteUser = (req, res) => {
    const index = users.findIndex(
        u => u.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(index, 1);

    res.json({
        success: true,
        message: "User deleted successfully"
    });
};

module.exports = {
    register,
    login,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};