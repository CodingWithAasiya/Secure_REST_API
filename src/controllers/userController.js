
const users = [];

// GET - All Users
const getUsers = (req, res) => {
    res.status(200).json({
        success: true,
        users
    });
};

// GET - User By ID
const getUserById = (req, res) => {
    const { id } = req.params;

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.status(200).json({
        success: true,
        user
    });
};

// POST - Create New User
const createUser = (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and email are required"
        });
    }

    const newUser = {
        id: String(Date.now()),
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User created successfully",
        user: newUser
    });
};

// PUT - Update User
const updateUser = (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    user.name = name || user.name;
    user.email = email || user.email;

    res.status(200).json({
        success: true,
        message: "User updated successfully",
        user
    });
};

// Export All Functions
module.exports = {
    getUsers,
    getUserById,
    createUser,
    updateUser
};
