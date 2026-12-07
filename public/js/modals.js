import { api } from "./api.js";
import { state } from "./state.js";
import { esc, money } from "./format.js";

function openModal(title, body, submitLabel, onSubmit, onComplete) {
    const root = document.querySelector("#modalRoot");
    root.innerHTML = `<div class="modal-backdrop"><section class="modal">
        <div class="modal-head"><h2>${esc(title)}</h2><button class="close" type="button" data-action="close-modal">×</button></div>
        <form id="modalForm">${body}<div class="modal-actions"><button class="btn secondary" type="button" data-action="close-modal">Cancel</button>
            <button class="btn">${esc(submitLabel)}</button></div></form></section></div>`;
    root.querySelector(".modal-backdrop").addEventListener("click", event => {
        if (event.target.classList.contains("modal-backdrop")) root.innerHTML = "";
    });
    root.querySelector("#modalForm").onsubmit = async event => {
        event.preventDefault();
        try {
            await onSubmit(new FormData(event.currentTarget));
            root.innerHTML = "";
            await onComplete();
        } catch (error) {
            onComplete(error);
        }
    };
}

export function orderModal(onComplete) {
    const options = state.data.products.map(product => `<optgroup label="${esc(product.name)}">
        ${state.data.variants.filter(variant => variant.productId === product.id)
            .map(variant => `<option value="${esc(variant.id)}">${esc(variant.name)}</option>`).join("")}</optgroup>`).join("");
    openModal("Place a buy or sell order", `
        <div class="field"><label>Order side</label><select name="type"><option value="BUY">Buy</option><option value="SELL">Sell</option></select></div>
        <div class="field"><label>Product variant</label><select name="variantId">${options}</select></div>
        <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" step="1" required></div>
        <div class="field"><label>Price per unit (₹)</label><input name="price" type="number" min="0.01" step="0.01" required></div>
        <div class="field"><label>Description (optional)</label><textarea name="description" maxlength="250" rows="2"></textarea></div>
        <div class="notice">Buy orders reserve wallet funds; sell orders reserve stock until filled or cancelled.</div>`,
    "Create order", async form => api("/orders", {
        method: "POST",
        body: JSON.stringify({
            type: form.get("type"), variantId: form.get("variantId"),
            quantity: form.get("quantity"), price: form.get("price"),
            description: form.get("description")
        })
    }), onComplete);
}

export function offerModal(orderId, onComplete) {
    const order = state.data.orders.find(item => item.id === orderId);
    if (!order) return;
    openModal(`Make offer · ${order.productName}`, `
        <p class="muted">${esc(order.variantName)} · ${order.remaining} units remain · listed at ${money(order.price)} per unit</p>
        <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" max="${order.remaining}" value="${order.remaining}" required></div>
        <div class="field"><label>Your price per unit (₹)</label><input name="price" type="number" min="0.01" step="0.01" required></div>`,
    "Send offer", async form => api(`/orders/${encodeURIComponent(orderId)}/offers`, {
        method: "POST", body: JSON.stringify({ quantity: form.get("quantity"), price: form.get("price") })
    }), onComplete);
}

export function counterModal(offerId, onComplete) {
    const offer = state.data.offers.find(item => item.id === offerId);
    if (!offer) return;
    const order = state.data.orders.find(item => item.id === offer.orderId);
    openModal("Counteroffer", `
        <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" max="${order ? order.remaining : offer.quantity}" value="${offer.quantity}" required></div>
        <div class="field"><label>Counter price per unit (₹)</label><input name="price" type="number" min="0.01" step="0.01" value="${offer.price}" required></div>`,
    "Send counteroffer", async form => api(`/offers/${encodeURIComponent(offerId)}/action`, {
        method: "POST", body: JSON.stringify({ action: "COUNTER", quantity: form.get("quantity"), price: form.get("price") })
    }), onComplete);
}
