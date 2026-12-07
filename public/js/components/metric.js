import { esc } from "../format.js";

export function metric(label, value, note = "") {
    return `<div class="card"><div class="metric-label">${esc(label)}</div><div class="metric">${value}</div><div class="metric-note">${esc(note)}</div></div>`;
}
