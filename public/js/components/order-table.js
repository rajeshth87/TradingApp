import { state } from "../state.js";
import { esc, money } from "../format.js";

function orderRows(orders, action = "") {
    if (!orders.length) return '<tr><td colspan="7" class="empty">No orders to show.</td></tr>';
    return orders.map(order => `<tr>
        <td><strong>${esc(order.productName)}</strong><div class="muted">${esc(order.variantName)}</div></td>
        <td><span class="badge ${order.type === "BUY" ? "blue" : "green"}">${esc(order.type)}</span></td>
        <td>${esc(order.username)}</td><td>${order.remaining} / ${order.quantity}</td>
        <td>${money(order.price)}</td><td><span class="badge ${order.status === "OPEN" ? "green" : "orange"}">${esc(order.status)}</span></td>
        <td>${action === "market"
            ? `<button class="btn small" data-action="offer" data-id="${esc(order.id)}">Make offer</button>`
            : action === "cancel" && order.participantId === state.user.id && ["OPEN", "PARTIALLY_FILLED"].includes(order.status)
                ? `<button class="btn danger small" data-action="cancel" data-id="${esc(order.id)}">Cancel</button>`
                : "—"}</td>
    </tr>`).join("");
}

export function orderTable(orders, action = "") {
    return `<div class="table-wrap"><table><thead><tr>
        <th>Product</th><th>Side</th><th>Trader</th><th>Remaining</th><th>Price / unit</th><th>Status</th><th></th>
    </tr></thead><tbody>${orderRows(orders, action)}</tbody></table></div>`;
}
