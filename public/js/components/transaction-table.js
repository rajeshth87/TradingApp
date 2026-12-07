import { state } from "../state.js";
import { money, esc } from "../format.js";

export function transactionTable(transactions) {
    if (!transactions.length) return '<div class="empty">No completed trades yet.</div>';
    return `<div class="table-wrap"><table><thead><tr><th>Product</th><th>Quantity</th><th>Price</th><th>Total</th><th>Date</th></tr></thead><tbody>
        ${transactions.map(transaction => {
            const variant = state.data.variants.find(item => item.id === transaction.variantId);
            return `<tr><td>${esc(variant ? variant.name : transaction.variantId)}</td><td>${transaction.quantity}</td>
                <td>${money(transaction.price)}</td><td>${money(transaction.amount)}</td><td>${new Date(transaction.createdAt).toLocaleString()}</td></tr>`;
        }).join("")}</tbody></table></div>`;
}
