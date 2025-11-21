import BusinessRepository from "../repositories/business.repository.js";

export default class BusinessService {
    constructor() {
        this.repository = new BusinessRepository();
    }
    async getBusiness() {
        return this.repository.getAll();
    }
    async getBusinessById(id) {
        const business = await this.repository.getById(id);
        if (!business) throw new Error("Business not found");
        return business;
    }
    async createBusiness(data) {
        if (!data.name) throw new Error("Name is required");
        return this.repository.create(data);
    }
    async addProductToBusiness(businessId, productId) {
        // Aquí podrías validar si el producto existe
        return this.repository.addProduct(businessId, productId);
    }
}
