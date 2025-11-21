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

function authentication(req, res, next) {
  const token = req.signedCookies.currentUser // o req.cookies.currentUser si no tiene firma
  if (!token) {
    console.log("No se encontró la cookie currentUser")
    return res.redirect("/login")
  }
  const decoded = verifyToken(token)
  if (!decoded) {
    console.log("Token inválido o expirado")
    return res.redirect("/login")
  }
  req.user = decoded
  next()
}

export { generateToken, verifyToken, authentication }

