export default class TicketDTO {
    constructor(ticket, productsNotProcessed = []) {
        this.ticket = ticket
        ? {
            id: ticket._id,
            code: ticket.code,
            amount: ticket.amount,
            purchaser: ticket.purchaser,
            purchase_datetime: ticket.purchase_datetime
            }
        : null;
        this.productsNotProcessed = productsNotProcessed.map(p => ({
            product: p.product,
            requested: p.requested,
            available: p.available,
            reason: p.reason
        }))
    }
}
