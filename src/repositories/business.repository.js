import BusinessDAO from "../dao/business.dao.js";
import BusinessDTO from "../dto/business.dto.js";

export default class BusinessRepository {
    constructor() {
        this.dao = new BusinessDAO();
    }
    async getAll() {
        const businesses = await this.dao.getAll();
        return businesses.map(b => new BusinessDTO(b));
    }
    async getById(id) {
        const business = await this.dao.getById(id);
        return business ? new BusinessDTO(business) : null;
    }
    async create(data) {
        const newBusiness = await this.dao.create(data);
        return new BusinessDTO(newBusiness);
    }
    async addProduct(businessId, productId) {
        const updatedBusiness = await this.dao.addProduct(businessId, productId);
        return updatedBusiness ? new BusinessDTO(updatedBusiness) : null;
    }
}
