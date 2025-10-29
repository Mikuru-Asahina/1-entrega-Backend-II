const express = require("express")
const bcrypt = require("bcrypt")
const userModel = require("../models/user.model")
const envs = require("../config/envs")
const { generateToken, verifyToken } = require("../utils/jwt")
const router = express.Router()

// REGISTRO DE USUARIO
router.post("/register", async (req, res) => {
  const { first_name, last_name, email, password } = req.body
  try {
    const userExist = await userModel.findOne({ email })
    if (userExist) {
      return res.status(400).render("register", { error: "El correo ya existe" })
    }
    const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10))
    const newUser = {
      first_name,
      last_name,
      email,
      password: hashedPassword,
    }
    await userModel.create(newUser)
    res.status(201).redirect("/login")
  } catch (error) {
    console.error("Error en registro:", error.message)
    res.status(500).render("register", { error: "Error interno del servidor" })
  }
})
// LOGIN DE USUARIO
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await userModel.findOne({ email })
    if (!user) {
      return res.status(401).render("login", { error: "Usuario no encontrado" })
    }
    const validPassword = bcrypt.compareSync(password, user.password)
    if (!validPassword) {
      return res.status(401).render("login", { error: "Contraseña incorrecta" })
    }
    const token = generateToken(user)
    // Guardar token en cookie firmada
    res
      .cookie("currentUser", token, {
        httpOnly: true,
        signed: true,
        maxAge: 60 * 60 * 1000, // 1 hora
      })
      .redirect("/current")
  } catch (error) {
    console.error("Error en login:", error.message);
    res.status(500).render("login", { error: "Error interno del servidor" })
  }
})
// VALIDAR USUARIO ACTUAL
router.get("/current", (req, res) => {
  try {
    const token = req.signedCookies.currentUser;
    if (!token) {
      return res.status(401).render("login", { error: "No autenticado" })
    }
    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(403).render("login", { error: "Sesión expirada o inválida" })
    }
    res.render("current", { user: decoded })
  } catch (error) {
    console.error("Token inválido:", error.message)
    res.status(403).render("login", { error: "Sesión expirada o inválida" })
  }
})
// LOGOUT
router.get("/logout", (req, res) => {
  res.clearCookie("currentUser").redirect("/login")
})



// RECUPERACIÓN DE CONTRASEÑA
// Mostrar formulario para recuperar
router.get("/forgot-password", (req, res) => {
  res.render("forgotPassword")
})
// Generar enlace de recuperación
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).render("forgotPassword", { error: "Correo no encontrado" })
    }
    const token = generateToken({ _id: user._id, email: user.email, role: user.role })
    const resetLink = `http://localhost:${envs.port}/reset-password?token=${token}`
    console.log("Enlace de recuperación:", resetLink);
    res.render("checkEmail", { resetLink });
  } catch (error) {
    res.status(500).render("forgotPassword", { error: "Error al generar enlace" })
  }
});
// Mostrar formulario para nueva contraseña
router.get("/reset-password", (req, res) => {
  const { token } = req.query;
  res.render("resetPassword", { token })
});
// Guardar nueva contraseña
router.post("/reset-password", async (req, res) => {
  const { token, password } = req.body
  try {
    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(400).render("resetPassword", { error: "Token inválido o expirado" })
    }
    const user = await userModel.findOne({ email: decoded.email });
    if (!user) {
      return res.status(404).render("resetPassword", { error: "Usuario no encontrado" })
    }
    const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10))
    user.password = hashedPassword
    await user.save()
    res.render("resetSuccess", { email: user.email })
  } catch (error) {
    console.error("❌ Error al resetear:", error.message)
    res.status(400).render("resetPassword", { error: "Token inválido o expirado" })
  }
})

module.exports = router