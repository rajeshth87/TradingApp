export async function api(url, options = {}) {
    const response = await fetch("/api" + url, {
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", ...(options.headers || {}) },
        ...options
    });
    let data = {};
    try {
        data = await response.json();
    } catch { }
    if (!response.ok) throw Error(data.error || "Request failed.");
    return data;
}
