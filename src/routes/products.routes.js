import { Router } from "express";
//import { current } from "../middlewares/current.js";
//import { authorizeRoles } from "../middlewares/authorization.js";

const router = Router();

router.post("/", current, authorizeRoles("admin"), createProduct);
router.put("/:pid", current, authorizeRoles("admin"), updateProduct);
router.delete("/:pid", current, authorizeRoles("admin"), deleteProduct);

export default router;
