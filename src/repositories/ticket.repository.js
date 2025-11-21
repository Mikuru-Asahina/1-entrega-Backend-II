import TicketDAO from "../dao/ticket.dao.js";

export default class TicketRepository {
    static create(data) {
        return TicketDAO.createTicket(data);
    }
    static findByCode(code) {
        return TicketDAO.getTicketByCode(code);
    }
}
