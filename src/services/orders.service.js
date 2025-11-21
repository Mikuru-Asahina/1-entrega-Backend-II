import OrdersRepository from "../repositories/order.repository.js";
import OrderDTO from "../dto/order.dto.js";

export default class OrdersService {
    static async getOrders() {
        const data = await OrdersRepository.getOrders();
        return data.map(order => new OrderDTO(order));
    }
    static async getOrderById(id) {
        const order = await OrdersRepository.getOrderById(id);
        if (!order) throw new Error("Orden no encontrada");
        return new OrderDTO(order);
    }
    static async createOrder(orderData) {
        if (!orderData.business || !orderData.user || !orderData.products) {
        throw new Error("Faltan campos obligatorios");
        }
        const created = await OrdersRepository.createOrder(orderData);
        return new OrderDTO(created);
    }
    static async resolveOrder(id) {
        const updated = await OrdersRepository.resolveOrder(id);
        if (!updated) throw new Error("No se pudo resolver la orden");
        return new OrderDTO(updated);
    }
}
