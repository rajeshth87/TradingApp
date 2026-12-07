import { state } from "../state.js";
import { metric } from "../components/metric.js";
import { offerCard } from "../components/offer-card.js";
import { orderTable } from "../components/order-table.js";
import { transactionTable } from "../components/transaction-table.js";
import { money } from "../format.js";

export function dashboardPage() {
    const { wallet, portfolio, ownOrders, offers, transactions } = state.data;
    const stockCount = portfolio.reduce((sum, item) => sum + item.quantity, 0);
    const openCount = ownOrders.filter(order => ["OPEN", "PARTIALLY_FILLED"].includes(order.status)).length;
    const pendingOffers = offers.filter(offer => offer.toId === state.user.id && offer.status === "OPEN").length;
    return `<div class="page-head"><div><h1>Dashboard</h1><p>Your trading activity at a glance.</p></div>
        <button class="btn" data-action="new-order">Place an order</button></div>
        <div class="cards">
            ${metric("Wallet balance", money(wallet.balance), `${money(wallet.available)} available to trade`)}
            ${metric("Portfolio stock", stockCount, `${portfolio.length} product variants`)}
            ${metric("Open orders", openCount, "Buy and sell orders")}
            ${metric("Offers to review", pendingOffers, "Awaiting your response")}
        </div>
        <div class="section-grid">
            <section class="panel"><div class="panel-head"><h2>My open orders</h2><button class="link" data-page="Orders">View all</button></div>
                ${orderTable(ownOrders.filter(order => ["OPEN", "PARTIALLY_FILLED"].includes(order.status)).slice(0, 5))}
            </section>
            <section class="panel"><div class="panel-head"><h2>Offers to review</h2><button class="link" data-page="Orders">View all</button></div>
                ${pendingOffers ? offers.filter(offer => offer.toId === state.user.id && offer.status === "OPEN").slice(0, 2).map(offerCard).join("") : '<div class="empty">No offers need a response.</div>'}
            </section>
        </div>
        <section class="panel"><div class="panel-head"><h2>Recent trades</h2><button class="link" data-page="Wallet">View wallet</button></div>
            ${transactionTable(transactions.slice(0, 5))}
        </section>`;
}
