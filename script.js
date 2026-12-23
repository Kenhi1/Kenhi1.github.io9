/*global document, fetch, FormData */
(function () {
    "use strict";
    const byId = (id) => document.getElementById(id);
    function fill(id, items, render) {
        byId(id).innerHTML = items.map(render).join("");
    }
    fill("competencies", ["Добавление информации на сайт, создание новых разделов", "Разработка и оптимизация модулей сайта", "Интеграция с CRM, 1С и платежными системами", "Любые доработки функционала и дизайна", "Аудит и мониторинг безопасности Drupal", "Миграция и импорт контента", "Оптимизация и ускорение Drupal сайта", "Веб-маркетинг и SEO"], (text, i) => `<article><img src="img/competency-${i + 1}.svg" alt=""><p>${text}</p></article>`);
    fill("support-grid", ["Постановка задачи по Email", "Система Helpdesk — отчетность, прозрачность", "Расширенная техническая поддержка", "Персональный менеджер проекта", "Удобные способы оплаты", "Работаем с SLA и NDA", "Штатные специалисты", "Удобные каналы связи"], (text, i) => `<article class="support-card"><small>0${i + 1}.</small><h3>${text}</h3><p>Помогаем решать задачи вашего сайта и обеспечиваем его стабильную работу.</p><img src="img/support${i + 1}.svg" alt=""></article>`);
    fill("price-grid", ["Стартовый", "Бизнес", "VIP"], (name) => `<article class="price"><h3>${name}</h3><hr><ul><li>Консультации и работы по SEO</li><li>Услуги дизайнера</li><li>Техническая поддержка сайта</li><li>Мониторинг и обновления</li><li>Разработка функциональности</li></ul><a class="outline" href="#contact">Свяжитесь с нами</a></article>`);
    fill("tasks", [["20", "от 1ч", "Настройка обновлений"], ["21", "от 20ч", "Разработка модулей"], ["22", "от 8ч", "Интеграция сайта"]], (item) => `<article><img src="img/competency-${item[0]}.svg" alt=""><h3>${item[1]}</h3><p>${item[2]}</p></article>`);
    fill("team-grid", ["IMG_2472_0.jpg", "IMG_2539_0.jpg", "IMG_2522_0.jpg", "IMG_2474_1.jpg", "IMG_9971_16.jpg"], (file, i) => `<article><img src="img/${file}" alt="Участник команды ${i + 1}"><h3>${["Сергей", "Роман", "Алексей", "Дарья", "Ирина"][i]}</h3><p>Специалист команды Drupal-coder</p></article>`);
    fill("case-grid", [["laptop.png", "Настройка кеширования и ускорение сайта"], ["video.mp4", "Поддержка и развитие сайта"], ["laptop.png", "Повышение безопасности"], ["laptop.png", "Модернизация интернет-магазина"], ["laptop.png", "Интеграция сервисов"]], (item) => `<article class="case" style="background-image:linear-gradient(transparent,#10111e),url('img/${item[0] === "video.mp4" ? "laptop.png" : item[0]}')"><h3>${item[1]}</h3></article>`);
    const logos = ["logo_0.png", "logo_2.png", "logo-estee.png", "farbors_ru.jpg", "lpcma_rus_v4.jpg", "cableman_ru.png", "nashagazeta_ch.png", "logo.png"];
    fill("clients", logos, (file) => `<div><img src="img/${file}" alt="Логотип клиента"></div>`);
    fill("faq", ["Что входит в техническую поддержку?", "Как организована работа поддержки?", "Что происходит, когда отработаны все предоплаченные часы?", "Как происходит оценка и согласование работ?", "Сколько времени занимает выполнение задачи?", "Как происходит оплата?", "Можно ли изменить тариф?", "В какое время работает поддержка?", "Можно ли заказать отдельную разработку?", "Как связаться со специалистом?"], (q, i) => `<details ${i === 0 ? "open" : ""}><summary>${q}</summary><p>Условия и объем работ согласовываются индивидуально. Оставьте заявку, чтобы обсудить детали с менеджером.</p></details>`);
    let current = 0;
    function review() {
        byId("review-logo").src = "img/" + logos[current];
        byId("review-text").textContent = "Пример блока отзыва клиента для учебного макета. Здесь размещается текст отзыва о сотрудничестве и поддержке сайта.";
        byId("counter").textContent = String(current + 1).padStart(2, "0") + " / 08";
    }
    byId("prev").addEventListener("click", () => { current = (current + 7) % 8; review(); });
    byId("next").addEventListener("click", () => { current = (current + 1) % 8; review(); });
    review();
    byId("menu").addEventListener("click", () => {
        const open = byId("nav").classList.toggle("open");
        byId("menu").setAttribute("aria-expanded", String(open));
    });
    byId("nav").querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
        byId("nav").classList.remove("open");
        byId("menu").setAttribute("aria-expanded", "false");
    }));
    const form = byId("feedback");
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const button = form.querySelector("button");
        button.disabled = true;
        byId("status").textContent = "Отправка…";
        try {
            if (form.action.includes("YOUR_FORM_ID")) { throw new Error("Подключите Formcarry."); }
            const response = await fetch(form.action, {method: "POST", headers: {Accept: "application/json"}, body: new FormData(form)});
            if (!response.ok) { throw new Error("Ошибка сервера."); }
            form.reset();
            byId("status").textContent = "Заявка отправлена!";
        } catch (error) {
            byId("status").textContent = "Не удалось отправить заявку. " + error.message;
        } finally { button.disabled = false; }
    });
}());
