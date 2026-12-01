const styles = getComputedStyle(document.documentElement);
const names = Array.from(styles);
const colors = document.querySelector("[data-kit-colors]");
const colorOrder = ["primary", "primary-hover", "on-primary", "secondary", "secondary-hover",
    "text", "surface", "focus", "disabled", "on-disabled"].map((name) => "--sk-color-" + name);
const availableColors = names.filter((key) => key.startsWith("--sk-color-"));
const arrangedColors = [
    ...colorOrder.filter((name) => availableColors.includes(name)),
    ...availableColors.filter((name) => !colorOrder.includes(name)).sort(),
];

for (const name of arrangedColors) {
    const value = styles.getPropertyValue(name).trim();
    const item = document.createElement("div");
    const swatch = document.createElement("div");
    swatch.className = "kit-swatch";
    swatch.style.backgroundColor = value;
    const label = document.createElement("code");
    label.textContent = name;
    const text = document.createElement("small");
    text.textContent = value;
    item.append(swatch, label, text);
    colors.append(item);
}
