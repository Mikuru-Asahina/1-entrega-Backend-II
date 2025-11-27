import CartsDAO from "../dao/cart.dao.js"

export default class CartsRepository {
    static async getCarts() {
        return await CartsDAO.getCarts()
    }
    static async getCartById(cid) {
        return await CartsDAO.getCartById(cid) //tomar esta funcion en vez de CartsDAO.getById(id)
    }
    static async createCart() {
        return await CartsDAO.createCart()
    }
    static async addProduct(cid, pid, userId) {
        return await CartsDAO.addProduct(cid, pid, userId)
    }
    static async updateCartProducts(cid, products) {
        return await CartsDAO.updateAllProducts(cid, products)
    }
    static async updateProductQuantity(cid, pid, quantity) {
        return await CartsDAO.updateProductQuantity(cid, pid, quantity)
    }
    static async deleteProduct(cid, pid) {
        return await CartsDAO.deleteProduct(cid, pid)
    }
    static async clearCart(cid) {
        return await CartsDAO.clearCart(cid)
    }
}

