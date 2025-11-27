import { Router } from "express"
import ProductsController from "../controllers/products.controller.js"
import { current } from "../middlewares/current.js"
import { authorizeRoles } from "../middlewares/authorization.js"

const router = Router()

// Rutas públicas
router.get("/", ProductsController.getProducts)
router.get("/:pid", ProductsController.getProductById)

// Solo ADMIN
router.post(
    "/", current, authorizeRoles("admin"), ProductsController.createProduct
)
router.put(
    "/:pid", current, authorizeRoles("admin"), ProductsController.updateProduct
)
router.delete(
    "/:pid", current, authorizeRoles("admin"), ProductsController.deleteProduct
)

export default router
