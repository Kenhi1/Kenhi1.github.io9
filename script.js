"use strict";
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");
const submenu = document.getElementById("submenu");
const servicesButton = document.getElementById("services-button");
menuButton.addEventListener("click", function () {
    menuButton.setAttribute("aria-expanded", String(menu.classList.toggle("open")));
});
servicesButton.addEventListener("click", function () {
    servicesButton.setAttribute("aria-expanded", String(submenu.classList.toggle("open")));
});
menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        menu.classList.remove("open");
        submenu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        servicesButton.setAttribute("aria-expanded", "false");
    });
});
document.querySelectorAll("[data-fallback]").forEach(function (img) {
    function fallback() { img.src = img.dataset.fallback; }
    img.addEventListener("error", fallback, {once: true});
    if (img.complete && !img.naturalWidth) { fallback(); }
});
const reviews = [
    {name: "Андрей", text: "После полировки кузов стал заметно аккуратнее. Результатом доволен."},
    {name: "Сергей", text: "Сделали химчистку салона, всё чисто и без посторонних запахов."},
    {name: "Илья", text: "Объяснили, какие работы нужны, и заранее согласовали цену."}
];
let current = 0;
function showReview() {
    document.getElementById("review-text").textContent = reviews[current].text;
    document.getElementById("review-name").textContent = reviews[current].name;
    document.getElementById("counter").textContent = (current + 1) + " / " + reviews.length;
}
document.getElementById("prev").addEventListener("click", function () {
    current = (current + reviews.length - 1) % reviews.length;
    showReview();
});
document.getElementById("next").addEventListener("click", function () {
    current = (current + 1) % reviews.length;
    showReview();
});
showReview();
const form = document.getElementById("feedback");
const status = document.getElementById("status");
const send = document.getElementById("send");
form.addEventListener("submit", async function (event) {
    event.preventDefault();
    send.disabled = true;
    status.textContent = "Отправка...";
    try {
        if (form.action.includes("YOUR_FORM_ID")) { throw new Error("Подключите Formcarry."); }
        const response = await fetch(form.action, {
            method: "POST",
            headers: {Accept: "application/json"},
            body: new FormData(form)
        });
        if (!response.ok) { throw new Error("Ошибка сервера."); }
        form.reset();
        status.textContent = "Заявка отправлена!";
    } catch (error) {
        status.textContent = "Не удалось отправить. " + error.message;
    } finally { send.disabled = false; }
});
