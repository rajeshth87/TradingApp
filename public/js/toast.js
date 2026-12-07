export function toast(message, error = false) {
    const element = document.createElement("div");
    element.className = "toast" + (error ? " error" : "");
    element.textContent = message;
    document.body.append(element);
    setTimeout(() => element.remove(), 3200);
}
