import { api } from "./api.js";
import { state } from "./state.js";
import { counterModal, offerModal, orderModal } from "./modals.js";
import { loginView } from "./views/auth.js";
import { render } from "./views/render.js";
import { toast } from "./toast.js";

export function bindEvents(refresh) {
    const onModalComplete = async error => {
        if (error) return toast(error.message, true);
        await refresh();
        toast("Your request was completed.");
    };

    document.addEventListener("click", async event => {
        const pageButton = event.target.closest("[data-page]");
        if (pageButton) {
            state.page = pageButton.dataset.page;
            render();
            return;
        }
        const button = event.target.closest("[data-action]");
        if (!button) return;
        const { action, id: recordId } = button.dataset;
        try {
            if (action === "new-order") return orderModal(onModalComplete);
            if (action === "offer") return offerModal(recordId, onModalComplete);
            if (action === "counter") return counterModal(recordId, onModalComplete);
            if (action === "close-modal") return document.querySelector("#modalRoot").innerHTML = "";
            if (action === "logout") {
                await api("/auth/logout", { method: "POST" });
                state.user = null;
                state.data = null;
                return loginView(refresh);
            }
            if (action === "cancel") {
                await api(`/orders/${encodeURIComponent(recordId)}/cancel`, { method: "POST" });
                await refresh();
                return toast("Order cancelled.");
            }
            if (["accept", "reject"].includes(action)) {
                await api(`/offers/${encodeURIComponent(recordId)}/action`, {
                    method: "POST", body: JSON.stringify({ action: action.toUpperCase() })
                });
                await refresh();
                return toast(action === "accept" ? "Trade completed." : "Offer rejected.");
            }
        } catch (error) {
            toast(error.message, true);
        }
    });

    document.addEventListener("change", event => {
        if (event.target.id === "filterProduct") state.marketProduct = event.target.value;
        if (event.target.id === "filterSide") state.marketSide = event.target.value;
        if (event.target.id === "filterProduct" || event.target.id === "filterSide") {
            render();
        }
    });
}
