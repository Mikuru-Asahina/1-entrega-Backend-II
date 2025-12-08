import { Router } from "express"
import CartsController from "../controllers/carts.controller.js"
import { current } from "../middlewares/current.js"
import { authorizeRoles } from "../middlewares/authorization.js"

const router = Router()

router.get(
    "/", current, authorizeRoles("admin"), CartsController.getCarts
)
router.put(
    "/:cid", current, authorizeRoles("admin"), CartsController.updateAllProducts
)
// Obtener un carrito por ID (acceso público o puedo restringirlo)   //authorizeRoles("user", "admin")
router.get("/:cid", current, CartsController.getCartById)

router.post(
    "/:cid/product/:pid", current, authorizeRoles("user"), CartsController.addProduct
)
router.delete(
    "/:cid/products/:pid", current, authorizeRoles("user"), CartsController.deleteProduct
)
router.delete(
    "/:cid", current, authorizeRoles("user"), CartsController.clearCart
)
router.put(
    "/:cid/products/:pid", current, authorizeRoles("user"), CartsController.updateProductQuantity
)
router.post(
    "/:cid/purchase", current, authorizeRoles("user"), CartsController.purchaseCart    
)

export default router
