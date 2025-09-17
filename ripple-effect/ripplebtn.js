export function attachRipple(selector = ".ripple") {
    document.addEventListener("click", function (e) {
        const button = e.target.closest(selector);
        if (!button) return;

        const circle = document.createElement("span");
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);

        circle.style.width = circle.style.height = size + "px";
        circle.style.left = e.clientX - rect.left - size / 2 + "px";
        circle.style.top = e.clientY - rect.top - size / 2 + "px";

        button.appendChild(circle);

        setTimeout(() => circle.remove(), 600);
    });
}