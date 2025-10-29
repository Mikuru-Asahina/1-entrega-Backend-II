const jwt = require("jsonwebtoken")
const envs = require("../config/envs")

const JWT_SECRET = envs.jwt_secret || "claveSuperSecreta"

function generateToken(user) {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
      first_name: user.first_name,
      last_name: user.last_name,
    },
    JWT_SECRET,
    { expiresIn: "1h" } 
  );
}

function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    console.error("Token inválido o expirado:", error.message);
    return null;
  }
}

module.exports = { generateToken, verifyToken };