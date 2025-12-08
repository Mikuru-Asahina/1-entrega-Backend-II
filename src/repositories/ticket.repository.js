import TicketDAO from "../dao/ticket.dao.js";

export default class TicketRepository {
    static async createTicket(data) {
        return await TicketDAO.createTicket(data)
    }
    static async getTicketByCode(code) {
        return await TicketDAO.getTicketByCode(code)
    }
    static async getTickets() {
        return await TicketDAO.getTickets()
    }
}

