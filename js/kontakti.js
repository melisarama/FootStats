// Marrja e elementeve nga HTML
const formulari = document.querySelector(".formulari-kontakti form");
const emri = document.getElementById("emri");
const email = document.getElementById("email");
const mesazhi = document.getElementById("mesazhi");
const njoftimi = document.getElementById("njoftimi");
const numeruesi = document.getElementById("numeruesi");

// Numerimi i karaktereve
mesazhi.addEventListener("input", function() {
    numeruesi.textContent = mesazhi.value.length + " / 500 karaktere";
});
// Shfaqja e gabimeve ne faqe
function shfaqGabimin(teksti) {
    njoftimi.textContent = teksti;
    njoftimi.style.color = "red";
}

// Validimi përmes JavaScript
formulari.noValidate = true;

formulari.addEventListener("submit", function(event) {
    event.preventDefault();

    if (emri.value.trim().length < 2) {
       shfaqGabimin("Ju lutem shkruani një emër të vlefshëm!");
        emri.focus();
        return;
    }

    if (email.value.trim() === "" || !email.validity.valid) {
       shfaqGabimin("Ju lutem shkruani një email të vlefshëm!");
        email.focus();
        return;
    }

    if (mesazhi.value.trim().length < 10) {
        shfaqGabimin("Mesazhi duhet të ketë së paku 10 karaktere!");
        mesazhi.focus();
        return;
    }

   njoftimi.textContent = "Formulari është plotësuar me sukses!";
njoftimi.style.color = "green";
formulari.reset();
numeruesi.textContent = "0 / 500 karaktere";

// Largimi automatik i njoftimit
setTimeout(function() {
    if (njoftimi.style.color === "green") {
        njoftimi.textContent = "";
    }
}, 4000);
});