export default class TicketDTO {
    constructor(ticket, notProcessed) {
        this.ticket = ticket;                 // Ticket generado (o null)
        this.productsNotProcessed = notProcessed; // Productos con falta de stock
    }
}
