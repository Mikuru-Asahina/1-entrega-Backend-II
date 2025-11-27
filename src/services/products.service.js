import ProductsRepository from "../repositories/product.repository.js"
import ProductDTO from "../dto/product.dto.js"

export default class ProductService {
    static async getProducts(limit, page) {
        return await ProductsRepository.getProducts(limit, page)
    }
    static async getProductById(pid) {
        return await ProductsRepository.getProductById(pid);
    }
    static async createProduct(data) {
        // Validaciones de negocio
        const required = ["title", "description", "price", "stock", "category", "code"]
        required.forEach(field => {
            if (!data[field]) throw new Error(`Campo '${field}' es requerido`)
        })
        // Validar código único
        const exists = await ProductsRepository.getProductBy({ code: data.code })
        if (exists) throw new Error(`Código '${data.code}' ya existente`)
        const product = await ProductsRepository.createProduct(data)
        return new ProductDTO(product)
    }
    static async updateProduct(pid, data) {
        const updated = await ProductsRepository.updateProduct(pid, data)
        if (!updated) throw new Error("Producto no encontrado")
        return new ProductDTO(updated)
    }
    static async deleteProduct(pid) {
        const success = await ProductsRepository.deleteProduct(pid)
        if (!success) throw new Error("Producto no encontrado")
        return true
    }
}

