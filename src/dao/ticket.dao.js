import {TicketModel} from "../models/ticket.model.js"

export default class TicketDAO {
    static async createTicket(data) {
        const ticket = await TicketModel.create(data)
        return ticket.toObject()
    }
    static async getTicketByCode(code) {
        return await TicketModel.findOne({ code }).lean()
    }
    static async getTickets() {
        return await TicketModel.find().lean()
    }
}
