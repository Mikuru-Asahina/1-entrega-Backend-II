import CartService from "../services/carts.service.js";

export default class CartsController {
    // GET /api/carts  → Solo admin
    static async getCarts(req, res) {
        try {
            const carts = await CartService.getCarts();
            res.status(200).json({ status: "success", payload: carts, message: `Aqui se muestran todos los carritos creados` })
        } catch (error) {
            res.status(500).json({ status: "error", message: error.message })
        }
    }
    // GET /api/carts/:cid
    static async getCartById(req, res) {
        try {
            const { cid } = req.params
            const user = req.user; // viene del middleware "current"
            // Validación opcional
            if (user.role !== "admin") {
                if (!user.cart || user.cart.toString() !== cid.toString()) {
                    return res.status(403).json({
                        status: "error",
                        message: "No tienes permiso para ver este carrito"
                    });
                }
            }
            const cart = await CartService.getCartById(cid)
            res.status(200).json({ status: "success", payload: cart, message: `Carrito cuyo id es ${cid} ` })
        } catch (error) {
            res.status(404).json({ status: "error", message: error.message })
        }
    }

    // POST /api/carts/:cid/product/:pid  → Solo user
    static async addProduct(req, res) {
        try {
            const { cid, pid } = req.params
            const { quantity } = req.body
            const userId = req.user._id      // viene del middleware `current`
            const updatedCart = await CartService.addProduct(cid, pid, userId, quantity)
            res.status(200).json({ status: "success", payload: updatedCart, message: `Producto añadido` })
        } catch (error) {
            res.status(400).json({ status: "error", message: error.message })
        }
    }
    // PUT /api/carts/:cid  → Actualizar todos los productos (solo admin)
    static async updateAllProducts(req, res) {
        try {
            const { cid } = req.params
            const products = req.body // array de productos
            const updatedCart = await CartService.updateAllProducts(cid, products);
            res.status(200).json({ status: "success", payload: updatedCart, message: `Producto actualizado` })
        } catch (error) {
            res.status(400).json({ status: "error", message: error.message })
        }
    }
    // PUT /api/carts/:cid/product/:pid → actualizar quantity
    static async updateProductQuantity(req, res) {
        try {
            const { cid, pid } = req.params
            const { quantity } = req.body
            const updatedCart = await CartService.updateProductQuantity(cid, pid, quantity)
            res.status(200).json({ status: "success", payload: updatedCart, message: `Producto con id:${pid} actualizada a la cantidad ${quantity} ` })
        } catch (error) {
            res.status(400).json({ status: "error", message: error.message })
        }
    }
    // DELETE /api/carts/:cid/product/:pid
    static async deleteProduct(req, res) {
        try {
            const { cid, pid } = req.params
            const updatedCart = await CartService.deleteProduct(cid, pid)
            res.status(200).json({ status: "success", payload: updatedCart, message: `Producto con id:${pid} eliminado del carrito ${cid}` })
        } catch (error) {
            res.status(400).json({ status: "error", message: error.message })
        }
    }
    // DELETE /api/carts/:cid  → Vaciar carrito
    static async clearCart(req, res) {
        try {
            const { cid } = req.params
            const clearedCart = await CartService.clearCart(cid)
            res.status(200).json({ status: "success", payload: clearedCart, message: `Carrito con ${cid} eliminado` })
        } catch (error) {
            res.status(400).json({ status: "error", message: error.message })
        }
    }
    // COMPRA que viene de /:cid/purchase
    static async purchaseCart(req, res) {
    try {
        const { cid } = req.params
        const purchaserEmail = req.user?.email
        if (!purchaserEmail) {
            return res.status(401).json({ status: "error", message: "Usuario no autenticado" })
        }
        const result = await CartService.purchaseCart(cid, purchaserEmail)
        return res.status(200).json({ status: "success", message: "Compra procesada con éxito", payload: result })
        } catch (error) {
            res.status(500).json({ status: "error", message: error.message })
        }
    }
}

/*
    try {
        const { cid } = req.params
        const userEmail = req.user.email
        const result = await CartService.purchaseCart(cid, userEmail)
        res.status(200).json({ status: "success", message: "Compra procesada correctamente", payload: result })
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message })
    }
    }
*/