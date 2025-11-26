import { Router } from "express"
import SessionsController from "../controllers/sessions.controller.js"
import { current } from "../middlewares/current.js"
import { authorizeRoles } from "../middlewares/authorization.js"

const router = Router()

// Rutas públicas
router.post("/register", SessionsController.register)
router.post("/login", SessionsController.login)
router.post("/forgot-password", SessionsController.forgotPassword)
router.post("/reset-password", SessionsController.resetPassword)

// Rutas protegidas (solo usuarios autenticados)
router.get(
  "/current",
  current,                         // Verifica token en cookies
  authorizeRoles("user", "admin"), // Acepta ambos roles
  SessionsController.current
)
router.post(
  "/logout",
  current,                         // Debes estar autenticado
  authorizeRoles("user", "admin"), // Puedes ser user o admin
  SessionsController.logout
)

export default router

//session.routes.js -> autenticación, tokens, contraseñas
