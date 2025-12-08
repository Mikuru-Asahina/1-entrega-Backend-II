import ProductService from "../services/products.service.js"

export default class ProductsController {
    static async getProducts(req, res) {
        try {
            const { limit, page } = req.query
            const result = await ProductService.getProducts(limit, page)
            res.status(200).json({ status: "success", payload: result })
        } catch (error) {
            res.status(500).json({ status: "error", message: error.message })
        }
    }
    static async getProductById(req, res) {
        try {
            const { pid } = req.params;
            const product = await ProductService.getProductById(pid)
            res.status(200).json({ status: "success", payload: product })
        } catch (error) {
            res.status(404).json({ status: "error", message: error.message })
        }
    }
    static async createProduct(req, res) {
        try {
            const product = await ProductService.createProduct(req.body)
            res.status(201).json({ status: "success", payload: product })
        } catch (error) {
            res.status(400).json({ status: "error", message: error.message })
        }
    }
    static async updateProduct(req, res) {
        try {
            const { pid } = req.params;
            const updated = await ProductService.updateProduct(pid, req.body)
            res.status(200).json({ status: "success", payload: updated })
        } catch (error) {
            res.status(400).json({ status: "error", message: error.message })
        }
    }
    static async deleteProduct(req, res) {
        try {
            const { pid } = req.params;
            await ProductService.deleteProduct(pid)
            res.status(200).json({ status: "success", message: "Producto eliminado" })
        } catch (error) {
            res.status(404).json({ status: "error", message: error.message })
        }
    }
}
