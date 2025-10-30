const express = require("express")
const bcrypt = require("bcrypt")
const userModel = require("../models/user.model.js")
const envs = require("../config/envs")
const { generateToken, verifyToken } = require("../utils/jwt.js")
const router = express.Router()

// REGISTRO DE USUARIO
router.post("/register", async (req, res) => {
  try {
    const { first_name, last_name, email, password, age } = req.body
    // Validaciones básicas en el servidor (evita errores de Mongoose)
    if (!first_name || !last_name || !email || !password || !age) {
      return res.status(400).render("register", { error: "Completa ¡TODOS! los campos para continuar." })
    }
    const ageNum = Number(age);
    if (Number.isNaN(ageNum) || ageNum < 18) {
      return res.status(400).render("register", { error: "La edad debe ser un número y mayor o igual que 18." })
    }
    console.log("Datos recibidos para registro:", { first_name, last_name, email, age: ageNum })
    
    const userExist = await userModel.findOne({ email })  // Verificar duplicado
    if (userExist) {
      return res.status(400).render("register", { error: "El correo ya existe" });
    }

    const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10));

    const newUser = {
      first_name,
      last_name,
      email,
      age: ageNum,
      password: hashedPassword,
    }
    const created = await userModel.create(newUser) //Usuario nuevo creado
    return res.status(201).redirect("/login");
  } catch (err) {
    // Muestra errores completos para diagnosticar
    console.error("Error creando usuario:", err)
    // Manejo específico de errores de validación de Mongoose
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map(e => e.message).join(", ")
      return res.status(400).render("register", { error: `Validación: ${messages}` })
    }
    // Duplicate key (unique email)
    if (err.code === 11000) {
      return res.status(400).render("register", { error: "El email ya existe (duplicado)." })
    }
    return res.status(500).render("register", { error: "Error interno del servidor." })
  }
})
// LOGIN DE USUARIO
router.post("/login", async (req, res) => {
  const { email, password } = req.body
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
        maxAge: 3600000, // 1 hora
        path: "/",
        secure: false,
        sameSite: "lax"
      })
    res.redirect("/current")
  } catch (error) {
    res.status(500).render("login", { error: "Error interno del servidor" })
  }
})
// VALIDAR USUARIO ACTUAL
router.get("/current", (req, res) => {
  try {
    const token = req.signedCookies.currentUser
    if (!token) {
      return res.status(401).render("login", { error: "No autenticado" })
    }
    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(403).render("login", { error: "Sesión expirada o inválida" })
    }
    res.render("current", { user: decoded })
  } catch (error) {
    res.status(403).render("login", { error: "Sesión expirada o inválida" })
  }
})
// LOGOUT
router.post("/logout", (req, res) => {
  res.clearCookie("currentUser")
  res.redirect("/login")
})

// RECUPERACIÓN DE CONTRASEÑA

// Generar enlace de recuperación
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      console.log("Correo no encontrado")
      return res.status(404).render("forgotPassword", { error: "Correo no encontrado" })
    }
    const token = generateToken({ _id: user._id, email: user.email, role: user.role })
    const resetLink = `http://localhost:${envs.PORT}/reset-password?token=${token}`
    console.log("Enlace de recuperación:", resetLink);
    res.render("checkEmail", { resetLink });
  } catch (error) {
    res.status(500).render("forgotPassword", { error: "Error al generar enlace" })
  }
})
// Guardar nueva contraseña
router.post("/reset-password", async (req, res) => {
  const { token, password } = req.body
  try {
    // Validaciones básicas
    if (!token) {
      return res.status(400).render("resetPassword", { error: "Falta el token." })
    }
    if (!password || typeof password !== "string" || password.trim().length < 6) {
      return res.status(400).render("resetPassword", { error: "La contraseña debe tener al menos 6 caracteres." })
    }
    // Verificar token JWT
    const decoded = verifyToken(token);
    if (!decoded || !decoded.email) {
      return res.status(400).render("resetPassword", { error: "Token inválido o expirado" })
    }

    const user = await userModel.findOne({ email: decoded.email })
    if (!user) {
      return res.status(404).render("resetPassword", { error: "Usuario no encontrado" })
    }
    // Hashear contraseña
    const hashedPassword = bcrypt.hashSync(password, 10)
    user.password = hashedPassword
    await user.save()
    console.log(`Contraseña actualizada para: ${user.email}`)
    return res.render("resetSuccess", { email: user.email })
  } catch (error) {
    console.error("Error al resetear:", error)
    return res.status(500).render("resetPassword", { error: "Ocurrió un error al cambiar la contraseña. Intenta nuevamente." })
  }
})

module.exports = router