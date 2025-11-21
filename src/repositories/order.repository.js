import OrdersDAO from "../dao/order.dao.js";

export default class OrdersRepository {
    static getOrders() {
        return OrdersDAO.getOrders();
    }

    static getOrderById(id) {
        return OrdersDAO.getOrderById(id);
    }

    static createOrder(data) {
        return OrdersDAO.createOrder(data);
    }

    static resolveOrder(id) {
        return OrdersDAO.resolveOrder(id);
    }
}
