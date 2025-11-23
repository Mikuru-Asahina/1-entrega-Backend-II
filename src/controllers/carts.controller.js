import CartService from "../services/carts.service.js";

export default class CartsController {
    static async getCarts(req, res) {
        try {
            const carts = await CartService.getCarts();
            res.status(200).json({ status: "success", payload: carts });
        } catch (error) {
            res.status(500).json({ status: "error", message: error.message });
        }
    }
    static async getCartById(req, res) {
        try {
            const { cid } = req.params;
            const cart = await CartService.getCartById(cid);
            res.status(200).json({ status: "success", payload: cart });
        } catch (error) {
            res.status(404).json({ status: "error", message: error.message });
        }
    }
    static async createCart(req, res) {
        try {
            const newCart = await CartService.createCart();
            res.status(201).json({ status: "success", payload: newCart });
        } catch (error) {
            res.status(500).json({ status: "error", message: error.message });
        }
    }
    static async addProduct(req, res) {
        try {
            const { cid, pid } = req.params
            // Validación extra (opcional)
            const userCartId = req.user?.cart?._id || req.user?.cart
            if (String(cid) !== String(userCartId)) {
                return res.status(403).json({
                    status: "error",
                    message: "No puedes modificar un carrito que no es tuyo."
                })
            }
            const result = await CartService.addProduct(cid, pid)
            res.status(200).json({
                status: "success",
                message: "Product added",
                payload: result,
            });
        } catch (error) {
            res.status(500).json({ status: "error", message: error.message });
        }
    }
    // COMPRA que viene de /:cid/purchase
    static async purchaseCart(req, res) {
        try {
            const { cid } = req.params;
            const purchaserEmail = req.user?.email || req.body.email; // pueder ser que venga de JWT, investigar
            if (!purchaserEmail) {
                return res.status(400).json({
                status: "error",
                message: "Purchaser email missing",
                });
            }
            const result = await CartService.purchaseCart(cid, purchaserEmail);
            res.status(200).json({
                status: "success",
                message: "Cart purchased",
                payload: result,
            });
        } catch (error) {
            res.status(500).json({
                status: "error",
                message: error.message,
            });
        }
    }
}

/*
Lo único válido es purchase . Todo lo demas verificar con el proyecto anterior
ya que puede ser que la funcion updateProductQuantity o clearCart, 
este reservado solo para el ADMIN y no para el USER.
*/