import { Router } from "express";
import CartsController from "../controllers/carts.controller.js";
import { current } from "../middlewares/current.js";
import { authorizeRoles, ensureOwnerOfCart } from "../middlewares/authorization.js";

const router = Router();

// Cart CRUD
router.get("/", CartsController.getCarts);
router.get("/:cid", CartsController.getCartById);
router.post("/", CartsController.createCart);
router.post("/:cid/product/:pid", CartsController.addProduct);
// Solo USER puede agregar productos al carrito
router.post(
    "/:cid/product/:pid",
    current,                    // <- Identifica al usuario autenticado
    authorizeRoles("user"),     // <- Verifica que sea role "user"
    ensureOwnerOfCart,           // Verifica que el carrito sea tuyo (propiedad personal e individual)
    CartsController.addProduct  // <- Controlador original
)
// PURCHASE
router.post(
    "/:cid/purchase",
    current,                        // <- Usuario autenticado
    authorizeRoles("user"),         // <- Solamente un usuario compra
    CartsController.purchaseCart    // <- Controlador original
);

export default router
