import CartRepository from "../repositories/cart.repository.js";

export default class CartService {
    static async getCarts() {
        return await CartRepository.getCarts();
    }
    static async getCartById(cid) {
        return await CartRepository.getCartById(cid);
    }
    static async createCart() {
        return await CartRepository.createCart();
    }
    static async addProduct(cid, pid) {
        return await CartRepository.addProduct(cid, pid);
    }
    static async purchaseCart(cid, purchaser) {
        return await CartRepository.purchaseCart(cid, purchaser);
    }
}
