import { Router } from "express"
import UsersController from "../controllers/users.controller.js"

const router = Router()

router.get("/", UsersController.getUsers)
router.get("/:uid", UsersController.getUserById)  

//se borra router.post("/", UsersController.createUser) porque se duplica en router.post("/register", SessionsController.register)
export default router

//users.router.js -> administración de usuarios (solo admin)

/*
NOTA: para probar la ENTREGA FINAL dirigirse a session.routes.js 
*/