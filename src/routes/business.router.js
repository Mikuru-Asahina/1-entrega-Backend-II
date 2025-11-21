import { Router } from "express";
import BusinessController from "../controllers/business.controller.js";

const router = Router();
const businessController = new BusinessController();

// routes
router.get("/", businessController.getBusiness);
router.get("/:bid", businessController.getBusinessById);
router.post("/", businessController.createBusiness);
router.post("/:bid/product", businessController.addProductToBusiness);

export default router;
