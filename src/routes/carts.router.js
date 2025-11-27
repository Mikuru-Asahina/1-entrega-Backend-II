import { Router } from "express"
import CartsController from "../controllers/carts.controller.js"
import { current } from "../middlewares/current.js"
import { authorizeRoles } from "../middlewares/authorization.js"

const router = Router()

// Obtener todos los carritos
router.get(
    "/", current, authorizeRoles("admin"), CartsController.getCarts
)
// Actualizar TODOS los productos del carrito
router.put(
    "/:cid", current, authorizeRoles("admin"), CartsController.updateAllProducts
)
// Obtener un carrito por ID (acceso público o puedo restringirlo)   //authorizeRoles("user", "admin")
router.get("/:cid", CartsController.getCartById)
// Crear un carrito (normalmente no requiere rol)
router.post("/", CartsController.createCart)
// Agregar producto al carrito (solo user)
router.post(
    "/:cid/product/:pid", current, authorizeRoles("user"), CartsController.addProduct
)
// Eliminar un producto específico del carrito
router.delete(
    "/:cid/products/:pid", current, authorizeRoles("user"), CartsController.deleteProduct
)
// VACIAR CARRITO = Eliminar todos los productos del carrito
router.delete(
    "/:cid", current, authorizeRoles("user"), CartsController.clearCart
)
// Actualizar cantidad de un producto específico en el carrito
router.put(
    "/:cid/products/:pid", current, authorizeRoles("user"), CartsController.updateProductQuantity
)
//Finalizar compra del carrito
router.post(
    "/:cid/purchase", current, authorizeRoles("user"), CartsController.purchaseCart    
)

export default router
