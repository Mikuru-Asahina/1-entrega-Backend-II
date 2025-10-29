const express = require("express")
const router = express.Router()

router.get("/login", (req, res) => {
  res.render("login")
})
router.get("/register", (req, res) => {
  res.render("register")
})
//Página de usuario actual
router.get("/current", (req, res) => {
  res.render("current")
})
//recuperación de contraseña
router.get("/forgot-password", (req, res) => {
  res.render("forgotPassword")
})
//Página de reseteo de contraseña
router.get("/reset-password", (req, res) => {
  const { token } = req.query
  res.render("resetPassword", { token })
})

module.exports = router;
