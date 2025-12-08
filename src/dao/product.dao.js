import {ProductModel} from "../models/product.model.js"

export default class ProductDAO {
    static async getProducts(limit = 10, page = 1) {
        return await ProductModel.find()
            .limit(limit)
            .skip((page - 1) * limit)
            .lean()
    }
    static async getProductById(pid) {
        const product = await ProductModel.findById(pid).lean()
        if (!product) throw new Error("Producto no encontrado")
        return product
    }
    static async getProductBy(filter) {
        return await ProductModel.findOne(filter).lean()
    }
    static async createProduct(data) {
        return await ProductModel.create(data)
    }
    static async updateProduct(pid, data) {
        return await ProductModel.findByIdAndUpdate(pid, data, { new: true }).lean()
    }
    static async deleteProduct(pid) {
        const result = await ProductModel.findByIdAndDelete(pid)
        return !!result
    }
    //MÉTODO NUEVO → usado para purchaseCart
    static async updateStock(pid, newStock) {
        return await ProductModel.findByIdAndUpdate(
            pid,
            { stock: newStock },
            { new: true }
        ).lean()
    }
}

