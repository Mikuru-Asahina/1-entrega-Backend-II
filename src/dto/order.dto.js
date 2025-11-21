export default class OrderDTO {
    constructor(order) {
        this.id = order._id;
        this.business = order.business;
        this.user = order.user;
        this.products = order.products;
        this.status = order.status ?? "pending";
        this.createdAt = order.createdAt;
    }
}
