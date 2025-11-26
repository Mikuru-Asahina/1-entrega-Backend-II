import TicketRepository from "../repositories/ticket.repository.js";

export default class TicketService {
    static async generateTicket({ amount, purchaser }) {
        const ticket = await TicketRepository.create({
        amount,
        purchaser,
        });
        return ticket;
    }
}

