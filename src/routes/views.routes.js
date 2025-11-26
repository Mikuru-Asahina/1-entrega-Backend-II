import { Router } from "express"
import { current } from "../middlewares/current.js"

const router = Router()

router.get("/login", (req, res) => {
    res.render("login")
})
router.get("/register", (req, res) => {
    res.render("register")
})
router.get("/forgot-password", (req, res) => {
    res.render("forgot-password")
})
router.get("/reset-password", (req, res) => {
    res.render("resetPassword")
})
// Vista de inicio (PROTEGIDA)
router.get("/current", current, (req, res) => {
    res.render("current", {
        user: req.user   // ← Enviamos el usuario a Handlebars
    })
})

export default router
