import {OrderModel} from "../models/order.model.js";

export default class OrdersDAO {
    static getOrders() {
        return OrderModel.find().lean();
    }
    static getOrderById(id) {
        return OrderModel.findById(id).lean();
    }
    static createOrder(data) {
        return OrderModel.create(data);
    }
    static async resolveOrder(id) {
        return OrderModel.findByIdAndUpdate(
        id,
        { status: "resolved" },
        { new: true }
        ).lean();
    }
}
