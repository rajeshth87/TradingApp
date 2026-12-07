import { state } from "../state.js";
import { orderTable } from "../components/order-table.js";
import { esc } from "../format.js";

export function marketPage() {
    const selected = state.data.orders.filter(order =>
        (state.marketProduct === "all" || order.productName === state.marketProduct) &&
        (state.marketSide === "all" || order.type === state.marketSide) &&
        order.participantId !== state.user.id
    );
    return `<div class="page-head"><div><h1>Market</h1><p>Browse open buy and sell orders and negotiate a price.</p></div>
        <button class="btn" data-action="new-order">Place an order</button></div>
        <section class="panel"><div class="filters">
            <select id="filterProduct" aria-label="Filter by product"><option value="all">All products</option>
                ${state.data.products.map(product => `<option value="${esc(product.name)}" ${state.marketProduct === product.name ? "selected" : ""}>${esc(product.name)}</option>`).join("")}
            </select>
            <select id="filterSide" aria-label="Filter by order side">
                <option value="all">Buy and sell orders</option><option value="SELL" ${state.marketSide === "SELL" ? "selected" : ""}>Sell orders</option>
                <option value="BUY" ${state.marketSide === "BUY" ? "selected" : ""}>Buy orders</option>
            </select>
        </div>${orderTable(selected, "market")}</section>`;
}
