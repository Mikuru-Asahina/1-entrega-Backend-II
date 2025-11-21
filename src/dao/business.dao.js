import {BusinessModel} from "../models/business.model.js";

export default class BusinessDAO {
    async getAll() {
        return await BusinessModel.find().lean();
    }
    async getById(id) {
        return await BusinessModel.findById(id).lean();
    }
    async create(data) {
        return await BusinessModel.create(data);
    }
    async addProduct(businessId, productId) {
        return await BusinessModel.findByIdAndUpdate(
        businessId,
        { $push: { products: productId } },
        { new: true }
        );
    }
}
