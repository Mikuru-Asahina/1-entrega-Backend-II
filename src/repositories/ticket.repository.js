import TicketDAO from "../dao/ticket.dao.js";

export default class TicketRepository {
    static create(data) {
        return TicketDAO.createTicket(data)
    }
    static async getTicketById(id) {
        return await TicketDAO.getTickets(id)
    }
    static getTicketByCode(code) {
        return TicketDAO.getByCode(code)
    }
}
