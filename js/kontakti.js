// Marrja e elementeve nga HTML
const formulari = document.querySelector(".formulari-kontakti form");
const emri = document.getElementById("emri");
const email = document.getElementById("email");
const mesazhi = document.getElementById("mesazhi");

// Validimi përmes JavaScript
formulari.noValidate = true;

formulari.addEventListener("submit", function(event) {
    event.preventDefault();

    if (emri.value.trim().length < 2) {
        alert("Ju lutem shkruani një emër të vlefshëm!");
        emri.focus();
        return;
    }

    if (email.value.trim() === "" || !email.validity.valid) {
        alert("Ju lutem shkruani një email të vlefshëm!");
        email.focus();
        return;
    }

    if (mesazhi.value.trim().length < 10) {
        alert("Mesazhi duhet të ketë së paku 10 karaktere!");
        mesazhi.focus();
        return;
    }

    alert("Formulari është plotësuar me sukses!");
    formulari.reset();
});