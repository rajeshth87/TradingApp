import { state } from "../state.js";
import { offerCard } from "../components/offer-card.js";
import { orderTable } from "../components/order-table.js";

export function ordersPage() {
    const incoming = state.data.offers.filter(offer => offer.toId === state.user.id && offer.status === "OPEN");
    const outgoing = state.data.offers.filter(offer => offer.fromId === state.user.id || offer.toId === state.user.id);
    return `<div class="page-head"><div><h1>Orders & offers</h1><p>Track open orders and respond to price negotiations.</p></div>
        <button class="btn" data-action="new-order">Place an order</button></div>
        <section class="panel"><div class="panel-head"><h2>My orders</h2></div>${orderTable(state.data.ownOrders, "cancel")}</section>
        <section class="panel page-section"><div class="panel-head"><h2>Offers to review (${incoming.length})</h2></div>
            ${incoming.length ? incoming.map(offerCard).join("") : '<div class="empty">No offers are waiting for your response.</div>'}
        </section>
        <section class="panel page-section"><div class="panel-head"><h2>Offer history</h2></div>
            ${outgoing.length ? outgoing.map(offerCard).join("") : '<div class="empty">You have not sent or received any offers.</div>'}
        </section>`;
}
