import ProductDAO from "../dao/product.dao.js"
import ProductDTO from "../dto/product.dto.js"

export default class ProductsRepository {
    static async getProducts(limit, page) {
        const products = await ProductDAO.getProducts(limit, page)
        return products.map(p => new ProductDTO(p))
    }
    static async getProductById(pid) {
        const product = await ProductDAO.getProductById(pid)    ////tomar esta funcion en vez de ProductsDAO.getById(id)
        return new ProductDTO(product)
    }
    static async getProductBy(filter) {
        return await ProductDAO.getProductBy(filter)
    }
    static async createProduct(data) {
        const product = await ProductDAO.createProduct(data)
        return new ProductDTO(product);
    }
    static async updateProduct(pid, data) {
        const product = await ProductDAO.updateProduct(pid, data)
        return product ? new ProductDTO(product) : null
    }
    static async deleteProduct(pid) {
        return await ProductDAO.deleteProduct(pid)
    }
    static async updateStock(pid, newStock) {
        return await ProductDAO.updateProduct(pid, { stock: newStock })
    }
}
