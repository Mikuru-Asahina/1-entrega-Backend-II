import jwt from "jsonwebtoken"
import envs from "../config/envs.js"
const { JWT_SECRET } = envs

function generateToken(user) {
  const payload = {
    id: user._id,
    email: user.email,
    role: user.role,
    first_name: user.first_name,
    last_name: user.last_name,
    age: user.age,
    cart: user.cart,
  }
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" })
}

function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (error) {
    console.error("Token inválido o expirado:", error.message)
    return null
  }
}

export { generateToken, verifyToken }

