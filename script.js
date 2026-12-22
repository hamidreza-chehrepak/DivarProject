const ads = [
    {
        title: "استخدام مدل پوشاک زنانه",
        description: "به تعدادی بانوی بزرگسال جهت مدلینگ پوشاک نیازمندیم. شرایط همکاری و دستمزد پس از مصاحبه اعلام می‌شود."
    },
    {
        title: "استخدام در سالن ماساژ",
        description: "به تعدادی نیروی خانم بزرگسال جهت کار در مراکز ماساژ دارای مجوز در ایران و خارج از کشور نیازمندیم."
    },
    {
        title: "استخدام نیروی خدمات منزل",
        description: "به یک نیروی خانم جهت نظافت، آشپزی و امور منزل در شب‌های جمعه نیازمندیم."
    }
];

const adsContainer = document.getElementById("ads");

ads.forEach(ad => {
    const card = document.createElement("article");
    card.className = "ad-card";

    const title = document.createElement("h3");
    title.textContent = ad.title;

    const description = document.createElement("p");
    description.textContent = ad.description;

    const button = document.createElement("button");
    button.textContent = "مشاهده آگهی";

    button.addEventListener("click", () => {
        alert(ad.title + "\n\n" + ad.description);
    });

    card.append(title, description, button);
    adsContainer.appendChild(card);
});
