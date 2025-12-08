import { Router } from "express"
import { current } from "../middlewares/current.js"
import SessionsController from "../controllers/sessions.controller.js"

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
// Vista de inicio (PROTEGIDA) en HTML
router.get(
    "/current",
    current,                    // Necesita sesión activa
    SessionsController.currentView
)

export default router
