import {TicketModel} from "../models/ticket.model.js"

export default class TicketDAO {
    static createTicket(data) {
        return TicketModel.create(data);
    }
    static getTickets(id) {
        return TicketModel.findById(id).lean()
    }
    static getByCode(code) {
        return TicketModel.findOne({ code }).lean()
    }
}