import {CartModel} from "../models/cart.model.js"

export default class CartsDAO {
    // Obtener todos los carritos
    static async getCarts() {
        return await CartModel.find().populate("products.product")
    }
    // Obtener carrito por ID
    static async getCartById(cid) {
        const cart = await CartModel.findById(cid).populate("products.product")
        if (!cart) throw new Error("Carrito no encontrado")
        return cart;
    }
    // Crear un carrito
    static async createCart() {
        return await CartModel.create({ products: [] })
    }
    // Agregar producto a un carrito
    static async addProduct(cid, pid, userId, quantity = 1) {
        const cart = await CartModel.findById(cid);
        if (!cart) throw new Error("Carrito no encontrado")
        // Buscar si el producto ya existe en el carrito
        const productIndex = cart.products.findIndex(
            p => p.product.toString() === pid
        )

        if (productIndex >= 0) {
            // SI YA EXISTE → Aumentar la cantidad REAL enviada por el usuario
            cart.products[productIndex].quantity += Number(quantity);
        } else {
            // SI NO EXISTE → Agregar producto con la cantidad REAL enviada
            cart.products.push({
                product: pid,
                quantity: Number(quantity)
            })
        }

        await cart.save()
        return await cart.populate("products.product")
    }
    // Reemplazar todo el contenido del carrito
    static async updateAllProducts(cid, products) {
        const cart = await CartModel.findById(cid);
        if (!cart) throw new Error("Carrito no encontrado")
        cart.products = products
        await cart.save()
        return await cart.populate("products.product")
    }
    // Actualizar solo quantity de un producto
    static async updateProductQuantity(cid, pid, quantity) {
        const cart = await CartModel.findById(cid)
        if (!cart) throw new Error("Carrito no encontrado")
        const product = cart.products.find(p => p.product.toString() === pid)
        if (!product) throw new Error("El producto no está en el carrito")
        product.quantity = Number(quantity)
        await cart.save()
        return await cart.populate("products.product")
    }
    // Eliminar un producto del carrito
    static async deleteProduct(cid, pid) {
        const cart = await CartModel.findById(cid)
        if (!cart) throw new Error("Carrito no encontrado")
        cart.products = cart.products.filter(
            p => p.product.toString() !== pid
        )
        await cart.save()
        return await cart.populate("products.product")
    }
    // Vaciar carrito
    static async clearCart(cid) {
        const cart = await CartModel.findById(cid)
        if (!cart) throw new Error("Carrito no encontrado")
        cart.products = []
        await cart.save()
        return cart
    }
}

