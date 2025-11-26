import CartDAO from "../dao/cart.dao.js";
import CartDTO from "../dto/cart.dto.js";

export default class CartRepository {
    static async getCarts() {
        const carts = await CartDAO.getCarts()
        return carts.map(c => new CartDTO(c))
    }
    static async getCartById(cid) {
        const cart = await CartDAO.getCartById(cid)
        return new CartDTO(cart)
    }
    static async createCart() {
        const cart = await CartDAO.createCart()
        return new CartDTO(cart)
    }
    static async addProduct(cid, pid) {
        const cart = await CartDAO.addProduct(cid, pid)
        return new CartDTO(cart)
    }
    static async updateCart(cid, cartData) {
        const updatedCart = await CartDAO.updateCart(cid, cartData)
        return new CartDTO(updatedCart)
    }
    static async purchaseCart(cid, purchaserEmail) {
        const result = await CartDAO.purchaseCart(cid, purchaserEmail)
        return result
    }
}
