import { state } from "../state.js";
import { metric } from "../components/metric.js";
import { transactionTable } from "../components/transaction-table.js";
import { money } from "../format.js";

export function walletPage() {
    const wallet = state.data.wallet;
    return `<div class="page-head"><div><h1>Wallet</h1><p>Funds available for buy orders and your trade history.</p></div></div>
        <div class="cards">${metric("Wallet balance", money(wallet.balance), "Current balance")}
            ${metric("Available funds", money(wallet.available), "After open buy order reservations")}
            ${metric("Reserved funds", money(wallet.reserved), "Committed to open buy orders")}
            ${metric("Net trade volume", money(wallet.totalSales - wallet.totalPurchases), "Sales less purchases")}
        </div><section class="panel"><div class="panel-head"><h2>Completed trades</h2></div>${transactionTable(state.data.transactions)}</section>`;
}
