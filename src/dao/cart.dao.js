import mongoose from "mongoose"
import {CartModel} from "../models/cart.model.js"
import {ProductModel} from "../models/product.model.js"
import {TicketModel} from "../models/ticket.model.js"
import { v4 as uuidv4 } from "uuid"

export default class CartDAO {
    static async getCarts() {
        return await CartModel.find().lean()
    }
    static async getCartById(cid) {
        return await CartModel.findById(cid)
            .populate("products.product")
            .lean()
    }
    static async createCart() {
        return await CartModel.create({ products: [] })
    }
    static async addProduct(cid, pid) {
        // Validación del ID de producto (o sea, que exista y este correctamente escrito)
        if (!mongoose.Types.ObjectId.isValid(pid)) {
            throw new Error("ID de producto inválido")
        }
        const cart = await CartModel.findById(cid)
        if (!cart) throw new Error("Carrito no encontrado")
        // Limpieza preventiva: eliminar productos corruptos
        cart.products = cart.products.filter(p => p.product)
        // Buscar producto existente de manera segura
        const existing = cart.products.find(p => {
            return p.product && p.product.toString() === pid
        })

        if (existing) {
            existing.quantity++
        } else {
            cart.products.push({ product: pid, quantity: 1 })
        }
        return await cart.save()
    }
    // Actualiza el carrito completo
    static async updateCart(cid, newCartData) {
        const updatedCart = await CartModel.findByIdAndUpdate(
            cid,
            newCartData,
            { new: true } // devuelve el carrito actualizado
        )
        return updatedCart
    }
    //COMPRA OPTIMIZADA
    static async purchaseCart(cid, purchaserEmail) {
        const cart = await CartModel.findById(cid).lean()
        if (!cart) throw new Error("Carito no encontrado")
        const purchasedProducts = [];
        const failedProducts = [];
        const saveOps = []; // operaciones de guardado de productos
        // Procesar cada ítem del carrito
        for (const item of cart.products) {
            // Obtener producto REAL desde MongoDB en este momento
            const product = await ProductModel.findById(item.product);
            // Producto inexistente o eliminado
            if (!product) {
                failedProducts.push(item.product || "unknown");
                continue;
            }
            // Validar stock en tiempo real
            if (product.stock >= item.quantity) {
                product.stock -= item.quantity;
                saveOps.push(product.save());       
                purchasedProducts.push({
                    product,
                    quantity: item.quantity
                });
            } else {
                failedProducts.push(product._id);
            }
        }
        // Guardar actualizaciones de stock en paralelo
        await Promise.all(saveOps);
        // Crear el ticket
        const ticket = await TicketModel.create({
            code: uuidv4(),
            purchase_datetime: new Date(),
            amount: purchasedProducts.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
            purchaser: purchaserEmail,
        });
        // Mantener solo los productos que FALLARON
        const updatedProducts = cart.products.filter(item =>
            failedProducts.includes(item.product.toString())
        );
        // Actualizar carrito
        await CartModel.findByIdAndUpdate(cid, { products: updatedProducts });
        return {
            ticket,
            failedProducts,
        };
    }
}
