
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "development_secret_change_me";

// JWT Authentication
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Access denied. Token required."
        });
    }

    try {
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch (error) {
        return res.status(403).json({
            message: "Invalid or expired token"
        });
    }
};

// Role Authorization
const authorizeRole = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access forbidden"
            });
        }

        next();
    };
};

// User can access own profile OR admin can access any profile
const authorizeSelfOrAdmin = (req, res, next) => {
    if (
        req.user.role === "admin" ||
        String(req.user.id) === String(req.params.id)
    ) {
        return next();
    }

    return res.status(403).json({
        message: "You can only access your own account"
    });
};

module.exports = {
    authenticateToken,
    authorizeRole,
    authorizeSelfOrAdmin
};