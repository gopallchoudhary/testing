export function normalizeInput(input) {
    if (!input) return "";

    if (typeof input !== "string") return "enter valid string";
    let result = input;
    result = result.replace(/\s+/g, " ").trim();
    result = result
        .split(" ")
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ')
    return result;
}
