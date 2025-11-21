export default class BusinessDTO {
    constructor(business) {
        this.id = business._id;
        this.name = business.name;
        this.products = business.products; // solo IDs
        this.createdAt = business.createdAt;
    }
}
