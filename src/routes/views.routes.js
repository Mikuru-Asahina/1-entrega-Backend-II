const express = require("express")
const { authentication } = require("../utils/jwt.js")
const router = express.Router()

router.get("/login", (req, res) => {
  res.render("login")
})
router.get("/register", (req, res) => {
  res.render("register")
})
router.get("/current", authentication, (req, res) => {
  res.render("current", { user: req.user })
})
router.get("/forgot-password", (req, res) => {
  res.render("forgotPassword")
})
router.get("/reset-password", (req, res) => {
  const { token } = req.query
  res.render("resetPassword", { token })
})
/*
//Redirección automáticamente al login
router.get("/", (req, res) => {
  res.redirect("/login")
})
*/
module.exports = router