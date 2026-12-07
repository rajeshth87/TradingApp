import { api } from "./api.js";
import { state } from "./state.js";
import { toast } from "./toast.js";
import { loginView } from "./views/auth.js";
import { render } from "./views/render.js";
import { bindEvents } from "./events.js";

async function refresh() {
    state.data = await api("/marketplace");
    render();
}

async function boot() {
    try {
        const { user } = await api("/auth/me");
        state.user = user;
        if (user) await refresh();
        else loginView(refresh);
    } catch (error) {
        loginView(refresh);
        toast(error.message, true);
    }
}

bindEvents(refresh);
boot();
