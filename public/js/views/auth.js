import { api } from "../api.js";
import { state } from "../state.js";
import { toast } from "../toast.js";

export function loginView(onAuthenticated, register = false) {
    document.querySelector("#app").innerHTML = `
        <div class="auth-wrap">
            <div class="auth-card">
                <div class="brand"><span class="brand-mark">PX</span> Product Exchange</div>
                <h1>${register ? "Create account" : "Welcome back"}</h1>
                <p class="muted">${register ? "Join the local product trading marketplace." : "Sign in to manage your marketplace activity."}</p>
                <form id="authForm">
                    <div class="field"><label>Username</label><input name="username" required minlength="3" autocomplete="username" placeholder="e.g. trader1"></div>
                    <div class="field"><label>Password</label><input name="password" type="password" required minlength="${register ? 8 : 1}" autocomplete="${register ? "new-password" : "current-password"}" placeholder="Enter password"></div>
                    <button class="btn full">${register ? "Create account" : "Sign in"}</button>
                </form>
                <div class="auth-foot">${register ? "Already have an account?" : "New to the marketplace?"}
                    <span class="link" id="toggleAuth">${register ? "Sign in" : "Create account"}</span>
                </div>
                ${register ? "" : '<div class="notice">Demo login: trader1 / password123 · trader2 / password123 · trader3 / password123</div>'}
            </div>
        </div>`;
    document.querySelector("#toggleAuth").onclick = () => loginView(onAuthenticated, !register);
    document.querySelector("#authForm").onsubmit = async event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
            const result = await api(register ? "/auth/register" : "/auth/login", {
                method: "POST",
                body: JSON.stringify({ username: form.get("username"), password: form.get("password") })
            });
            state.user = result.user;
            state.page = "Dashboard";
            await onAuthenticated();
        } catch (error) {
            toast(error.message, true);
        }
    };
}
