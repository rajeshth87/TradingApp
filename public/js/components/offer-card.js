import { state } from "../state.js";
import { esc, money } from "../format.js";

export function offerCard(offer) {
    const incoming = offer.toId === state.user.id && offer.status === "OPEN";
    const history = offer.history.map(entry => entry.price === undefined
        ? esc(entry.action)
        : `${esc(entry.action)} · ${money(entry.price)} · ${entry.quantity || offer.quantity} units`
    ).join(" → ");
    return `<div class="panel offer-card">
        <div class="panel-head"><div><h3>${esc(offer.orderType)} order offer</h3><div class="muted">Offer ${esc(offer.id)}</div></div>
            <span class="badge ${offer.status === "OPEN" ? "orange" : offer.status === "EXECUTED" ? "green" : ""}">${esc(offer.status)}</span>
        </div>
        <p><strong>${offer.quantity} units</strong> at <strong>${money(offer.price)}</strong> per unit</p>
        <div class="muted">${history}</div>
        ${incoming ? `<div class="split offer-actions">
            <button class="btn small" data-action="accept" data-id="${esc(offer.id)}">Accept & trade</button>
            <button class="btn secondary small" data-action="counter" data-id="${esc(offer.id)}">Counter</button>
            <button class="btn danger small" data-action="reject" data-id="${esc(offer.id)}">Reject</button>
        </div>` : ""}
    </div>`;
}
