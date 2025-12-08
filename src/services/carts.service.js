import CartsRepository from "../repositories/cart.repository.js"
import ProductsRepository from "../repositories/product.repository.js"
import TicketRepository from "../repositories/ticket.repository.js"
import EmailService from "../services/email.service.js"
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
        return new CartDTO(cart)
    }
    // SOLO PARA USO INTERNO DESDE SessionsService
    // Crear carrito cuando se crea usuario
    static async createCart() {
        const newCart = await CartsRepository.createCart()
        return new CartDTO(newCart)
    }
    
    static async addProduct(cid, pid, userId, quantity) {
        const updatedCart = await CartsRepository.addProduct(cid, pid, userId, quantity)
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
        // Obtener carrito con productos comprados
        const cart = await CartsRepository.getCartById(cartId)
        if (!cart) throw new Error("Carrito no encontrado")
        if (!cart.products || cart.products.length === 0) {
            throw new Error("El carrito está vacío")
        }
        const productsToBuy = []             // { productId, quantity, price }
        const productsNotProcessed = []      // { productId, requested, available, reason }
        // Evaluar stock producto por producto
        for (const item of cart.products) {
            // Normalizar ID del producto (puede venir como Object o como ID directo)
            const productId =   // Obtener ID seguro del producto 
                item.product?._id?.toString() ??
                item.product?.toString() ??
                null
                // Si el producto está roto / undefined
                if (!productId) {
                    productsNotProcessed.push({
                        product: null,
                        reason: "Referencia de producto inválida en el carrito"
                    });
                    continue;
                }
            // Intentar obtener el producto real desde BD
            const product = await ProductsRepository.getProductById(productId)  
                if (!product) {
                    productsNotProcessed.push({
                        product: productId,
                        reason: "Producto no existe"
                    })
                    continue
                }
                if (product.stock >= item.quantity) {
                    // Producto con stock suficiente → aprobar compra y Descontar stock inmediatamente
                    await ProductsRepository.updateStock(product._id, product.stock - item.quantity)
                    // Guardar para el ticket
                    productsToBuy.push({
                        product: product._id,
                        quantity: item.quantity,
                        price: product.price
                    })
                } else {
                    // Stock insuficiente → NO se compra
                    productsNotProcessed.push({
                        product: product._id,
                        available: product.stock,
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
                        it =>
                            (it.product?._id?.toString() ??
                                it.product?.toString()) === p.product
                    )?.quantity || 0
                }))
            )
            return new TicketDTO(null, productsNotProcessed)
        }
        // Calcular monto total
        const totalAmount = productsToBuy.reduce(
            (acc, item) => acc + item.quantity * item.price, 0
        )
        // Crear ticket de compra
        const ticket = await TicketRepository.createTicket({
            code: uuidv4(),
            purchase_datetime: new Date(),
            amount: totalAmount,
            purchaser: purchaserEmail
        })
        // ACTUALIZAR CARRITO → dejar solo productos NO comprados
        // 🔥 Filtrar solo productos con IDs válidos y cantidad >= 1
        const validRemainingProducts = productsNotProcessed
            .filter(p => p.product) // elimina productos null o inválidos
            .map(p => ({
                product: p.product,
                quantity:
                    cart.products.find(
                        it =>
                            (it.product?._id?.toString() ??
                                it.product?.toString()) === p.product
                    )?.quantity || 1
            }))
            .filter(item => item.quantity >= 1); // asegura cantidad mínima
        await CartsRepository.updateCartProducts(cartId, validRemainingProducts)
        // ENVIAR EMAIL DE CONFIRMACIÓN
        await EmailService.sendPurchaseConfirmation({
            to: purchaserEmail,
            ticketCode: ticket.code,
            amount: totalAmount,
            items: productsToBuy
        });
        // Devolver ticket + productos no procesados
        return new TicketDTO(ticket, productsNotProcessed)
    }
}
