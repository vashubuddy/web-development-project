function formatName(name) {
    return name
        .trim()
        .split(/\s+/)
        .map(word =>
            word.charAt(0).toUpperCase() +
            word.slice(1).toLowerCase()
        )
        .join(" ");
}

function createSlug(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

function truncateText(text, limit) {
    if (text.length <= limit) {
        return text;
    }

    return text.slice(0, Math.max(0, limit - 3)) + "...";
}

function maskEmail(email) {
    const [name, domain] = email.split("@");

    return name.charAt(0) + "***@" + domain;
}

const results = [
    "1. Format Name: " + formatName("vashu kumar"),
    "2. Create Slug: " + createSlug("Learn JavaScript Basics"),
    "3. Truncate Text: " + truncateText("JavaScript is very interesting", 15),
    "4. Mask Email: " + maskEmail("vashu@example.com")
];

console.log(results.join("\n"));

document.getElementById("output").textContent = results.join("\n");