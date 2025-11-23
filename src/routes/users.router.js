import { Router } from "express"
import UsersController from "../controllers/users.controller.js"
import { current } from "../middlewares/current.js";
import { authorizeRoles } from "../middlewares/authorization.js";

const router = Router()

router.get("/", UsersController.getUsers)
router.get("/:uid", UsersController.getUserById)  // esto es /LOGIN
router.post("/", UsersController.createUser)

// Ruta para administradores (opcional y trabajar en ello)
router.get("/admin", current, authorizeRoles("admin"), (req, res) => {
    res.send("Solo administradores")
})


export default router
