import OrdersService from "../services/orders.service.js";

export default class OrdersController {
  static async getOrders(req, res) {
    try {
      const orders = await OrdersService.getOrders();
      res.json({ status: "success", payload: orders });
    } catch (error) {
      res.status(500).json({ status: "error", error: error.message });
    }
  }
  static async getOrderById(req, res) {
    try {
      const { oid } = req.params;
      const order = await OrdersService.getOrderById(oid);
      res.json({ status: "success", payload: order });
    } catch (error) {
      res.status(404).json({ status: "error", error: error.message });
    }
  }
  static async createOrder(req, res) {
    try {
      const orderData = req.body;
      const newOrder = await OrdersService.createOrder(orderData);
      res.status(201).json({ status: "success", payload: newOrder });
    } catch (error) {
      res.status(400).json({ status: "error", error: error.message });
    }
  }
  static async resolveOrder(req, res) {
    try {
      const { oid } = req.params;
      const result = await OrdersService.resolveOrder(oid);
      res.json({ status: "success", payload: result });
    } catch (error) {
      res.status(400).json({ status: "error", error: error.message });
    }
  }
}

