/* =======================================
   Research Portfolio
   Basic Animations
======================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Sayfa yüklendiğinde kartları görünür yap
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {

            card.style.transition = "all .6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 150);

    });

    // Featured bölümünü yumuşak göster
    const featured = document.querySelector(".featured");

    if(featured){

        featured.style.opacity = "0";
        featured.style.transform = "translateY(20px)";

        setTimeout(() => {

            featured.style.transition = "all .8s ease";
            featured.style.opacity = "1";
            featured.style.transform = "translateY(0)";

        },200);

    }

});