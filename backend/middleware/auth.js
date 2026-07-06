const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access denied. Authentication token missing."
    });
  }

  const jwtSecret = process.env.JWT_SECRET || "trade_aura_secret_jwt_key_2026";

  jwt.verify(token, jwtSecret, (err, decodedUser) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: "Authentication token is invalid or has expired."
      });
    }
    req.user = decodedUser;
    next();
  });
};

module.exports = authenticateToken;
