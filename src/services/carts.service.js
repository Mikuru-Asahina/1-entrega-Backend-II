import CartRepository from "../repositories/cart.repository.js"

export default class CartService {
    static async getCarts() {
        return await CartRepository.getCarts()
    }
    static async getCartById(cid) {
        return await CartRepository.getCartById(cid)
    }
    static async createCart() {
        return await CartRepository.createCart()
    }
    static async addProduct({ cartId, productId, userId, userRole }) {
        // Solo USER puede agregar productos
        if (userRole !== "user") {
            throw new Error("Solo un usuario con rol USER puede agregar productos al carrito.");
        }
        // Obtener carrito desde BD
        const cart = await CartRepository.getCartById(cartId)
        if (!cart) {
            throw new Error("Carrito no encontrado.")
        }
        // Validar que el carrito pertenece al usuario
        if (String(cart.owner) !== String(userId)) {
            throw new Error("No puedes modificar un carrito que no te pertenece.")
        }
        // Agregar producto (lógica de negocio)
        const productExists = cart.products.find(p => p.product.toString() === productId)
        if (productExists) {
            productExists.quantity += 1
        } else {
            cart.products.push({
                product: productId,
                quantity: 1
            })
        }
        // Guardar cambios en la BD (Repositorio)
        const updatedCart = await CartRepository.updateCart(cartId, cart)
        return updatedCart
    }
    static async purchaseCart(cid, purchaserEmail) {
        return await CartRepository.purchaseCart(cid, purchaserEmail)
    }
}
