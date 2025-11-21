import {TicketModel} from "../models/ticket.model.js";

export default class TicketDAO {
    static createTicket(data) {
        return TicketModel.create(data);
    }
    static getTickets() {
        return TicketModel.find();
    }
    static getTicketByCode(code) {
        return TicketModel.findOne({ code });
    }
}
