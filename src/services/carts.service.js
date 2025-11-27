import CartsRepository from "../repositories/cart.repository.js"
import ProductsRepository from "../repositories/product.repository.js"
import TicketRepository from "../repositories/ticket.repository.js"
import CartDTO from "../dto/cart.dto.js"
import TicketDTO from "../dto/ticket.dto.js"
import { v4 as uuidv4 } from "uuid"

export default class CartService {
    static async getCarts() {
        const carts = await CartsRepository.getCarts()
        return carts.map(cart => new CartDTO(cart))
    }
    static async getCartById(cid) {
        const cart = await CartsRepository.getCartById(cid)
        return new CartDTO(cart);
    }
    static async createCart() {
        const newCart = await CartsRepository.createCart()
        return new CartDTO(newCart);
    }
    static async addProduct(cid, pid, userId) {
        const updatedCart = await CartsRepository.addProduct(cid, pid, userId)
        return new CartDTO(updatedCart);
    }
    static async updateAllProducts(cid, products) {
        const updatedCart = await CartsRepository.updateAllProducts(cid, products)
        return new CartDTO(updatedCart);
    }
    static async updateProductQuantity(cid, pid, quantity) {
        const updatedCart = await CartsRepository.updateProductQuantity(cid, pid, quantity)
        return new CartDTO(updatedCart)
    }
    static async deleteProduct(cid, pid) {
        const updatedCart = await CartsRepository.deleteProduct(cid, pid)
        return new CartDTO(updatedCart)
    }
    static async clearCart(cid) {
        const clearedCart = await CartsRepository.clearCart(cid)
        return new CartDTO(clearedCart)
    }
    static async purchaseCart(cartId, purchaserEmail) {
        // Obtener carrito
        const cart = await CartsRepository.getCartById(cartId)
        if (!cart) throw new Error("Carrito no encontrado")
        const productsToBuy = []
        const productsNotProcessed = []
        // Evaluar stock producto por producto
        for (const item of cart.products) {
            const product = await ProductsRepository.getProductById(item.product._id)
                if (!product) {
                    productsNotProcessed.push({
                        product: item.product._id,
                        reason: "Producto no existe"
                    })
                    continue
                }
                if (product.stock >= item.quantity) {
                    // Producto con stock suficiente → aprobar compra y Descontar stock inmediatamente
                    await ProductsRepository.updateStock(product._id, product.stock - item.quantity)
                    // Agregar a compra
                    productsToBuy.push({
                        product: product._id,
                        quantity: item.quantity,
                        price: product.price
                    })
                } else {
                    // Stock insuficiente → NO se compra
                    productsNotProcessed.push({
                        product: product._id,
                        reason: "Sin stock suficiente"
                    })
                }
            }
        // Si ningún producto pudo comprarse → no generamos ticket
        if (productsToBuy.length === 0) {
            // Filtrar carrito → dejar solo productos no procesados
            await CartsRepository.updateCartProducts(
                cartId,
                productsNotProcessed.map(p => ({
                    product: p.product,
                    quantity: cart.products.find(
                        it => it.product.toString() === p.product.toString()
                    ).quantity
                }))
            )
            return new TicketDTO(null, productsNotProcessed)
        }
        // Calcular monto total
        const totalAmount = productsToBuy.reduce(
            (acc, item) => acc + item.quantity * item.price,
            0
        )
        // Crear ticket de compra
        const ticket = await TicketRepository.createTicket({
            code: uuidv4(),
            purchase_datetime: new Date(),
            amount: totalAmount,
            purchaser: purchaserEmail
        })
        // ACTUALIZAR CARRITO → dejar solo productos NO comprados
        await CartsRepository.updateCartProducts(
            cartId,
            productsNotProcessed.map(p => ({
                product: p.product,
                quantity: cart.products.find(
                    it => it.product.toString() === p.product.toString()
                ).quantity
            }))
        )
        // Devolver ticket + productos no procesados
        return new TicketDTO(ticket, productsNotProcessed)
    }
}
