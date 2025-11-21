import { Router } from "express";
import OrdersController from "../controllers/orders.controller.js";

const router = Router();

// routes
router.get("/", OrdersController.getOrders);
router.get("/:oid", OrdersController.getOrderById);
router.post("/", OrdersController.createOrder);
router.put("/:oid", OrdersController.resolveOrder);

export default router;


/*
Flujo completo del sistema
✔ 1. Usuario agrega productos al carrito

→ Cart se llena

✔ 2. Usuario hace checkout:

→ POST /api/orders  → ESTO FALTA ESCRIBIR EN index.js
→ controller → service → crea orden
→ carrito se vacía

✔ 3. Usuario consulta sus órdenes

→ GET /api/orders/my-orders

✔ 4. Dueño del negocio revisa sus órdenes

→ GET /api/orders/business/:businessId

✔ 5. Negocio actualiza estado de la orden

→ PUT /api/orders/:orderId/status
*/