import { state } from "../state.js";
import { metric } from "../components/metric.js";
import { esc, money } from "../format.js";

export function portfolioPage() {
    const rows = state.data.portfolio.filter(item => item.quantity > 0);
    return `<div class="page-head"><div><h1>Stock portfolio</h1><p>Your current product holdings and available stock.</p></div></div>
        <div class="cards">${metric("Product variants", rows.length, "With current stock")}
            ${metric("Total units", rows.reduce((sum, item) => sum + item.quantity, 0), "Across all products")}
            ${metric("Estimated cost basis", money(rows.reduce((sum, item) => sum + item.quantity * item.averagePrice, 0)), "Based on average purchase price")}
        </div>
        <section class="panel"><div class="table-wrap"><table><thead><tr><th>Product</th><th>Quantity</th><th>Reserved</th><th>Available</th><th>Average price</th><th>Cost basis</th></tr></thead><tbody>
            ${rows.length ? rows.map(item => `<tr><td><strong>${esc(item.productName)}</strong><div class="muted">${esc(item.variantName)}</div></td>
                <td>${item.quantity}</td><td>${item.reserved || 0}</td><td>${Math.max(0, item.quantity - (item.reserved || 0))}</td>
                <td>${money(item.averagePrice)}</td><td>${money(item.quantity * item.averagePrice)}</td></tr>`).join("") : '<tr><td colspan="6" class="empty">No stock in your portfolio.</td></tr>'}
        </tbody></table></div></section>`;
}
