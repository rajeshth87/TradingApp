import { state } from "../state.js";
import { esc } from "../format.js";
import { dashboardPage } from "./dashboard.js";
import { marketPage } from "./market.js";
import { ordersPage } from "./orders.js";
import { portfolioPage } from "./portfolio.js";
import { walletPage } from "./wallet.js";

const pages = {
    Dashboard: dashboardPage,
    Market: marketPage,
    Orders: ordersPage,
    Portfolio: portfolioPage,
    Wallet: walletPage
};

function pageTitle(page) {
    if (page === "Portfolio") return "Stock Portfolio";
    if (page === "Orders") return "Orders & Offers";
    return page;
}

export function render() {
    const content = (pages[state.page] || dashboardPage)();
    document.querySelector("#app").innerHTML = `<div class="layout">
        <aside class="sidebar"><div class="brand"><span class="brand-mark">PX</span> Product Exchange</div>
            <div><div class="nav-label">Trading</div><nav class="nav">
                ${Object.keys(pages).map(page => `<button data-page="${page}" class="${state.page === page ? "active" : ""}">${pageTitle(page)}</button>`).join("")}
            </nav></div>
            <div class="sidebar-bottom">Local demo exchange · ₹ INR</div>
        </aside>
        <main class="main"><header class="topbar"><h2>${esc(pageTitle(state.page))}</h2>
            <div class="user-chip"><div class="avatar">${esc(state.user.username.slice(0, 1).toUpperCase())}</div><span>${esc(state.user.username)}</span>
                <button class="btn secondary small" data-action="logout">Logout</button></div></header>
            <div class="content">${content}</div>
        </main>
    </div><div id="modalRoot"></div>`;
}
