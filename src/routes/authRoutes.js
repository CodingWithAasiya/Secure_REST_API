
const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../controllers/authController");

const {
    authenticateToken,
    authorizeRole,
    authorizeSelfOrAdmin
} = require("../middleware/authMiddleware");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Admin only
router.get(
    "/",
    authenticateToken,
    authorizeRole("admin"),
    getUsers
);

// Own profile or admin
router.get(
    "/:id",
    authenticateToken,
    authorizeSelfOrAdmin,
    getUserById
);

router.put(
    "/:id",
    authenticateToken,
    authorizeSelfOrAdmin,
    updateUser
);

// Admin only
router.delete(
    "/:id",
    authenticateToken,
    authorizeRole("admin"),
    deleteUser
);

module.exports = router;