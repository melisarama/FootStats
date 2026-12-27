// Ngjarjet historike te klubit
const ngjarjet = [
    {
        viti: 1947,
        titulli: "Themelimi",
        pershkrimi: "Fillimi i historisë së klubit Drita në Gjilan."
    },
    {
        viti: 2001,
        titulli: "Kupa e Kosovës",
        pershkrimi: "Drita fiton Kupën e Kosovës."
    },
    {
        viti: 2003,
        titulli: "Titulli i kampionit",
        pershkrimi: "Drita shpallet kampione e Kosovës."
    },
    {
        viti: 2018,
        titulli: "Suksesi evropian",
        pershkrimi: "Klubi fiton titullin e dytë dhe merr pjesë në kualifikimet e Ligës së Kampionëve."
    },
    {
        viti: 2020,
        titulli: "Titulli i tretë",
        pershkrimi: "Drita shpallet përsëri kampione e Kosovës."
    },
    {
        viti: 2026,
        titulli: "Historia vazhdon",
        pershkrimi: "Drita arrin në fazën me eliminim direkt të UEFA Conference League."
    }
];

// Shfaqja dinamike e ngjarjeve
const kronologjia = document.querySelector(".kronologjia");

function shfaqNgjarjet(lista) {
    kronologjia.innerHTML = lista.map(function(ngjarja) {
        return `
            <article class="ngjarja">
                <span>${ngjarja.viti}</span>
                <h3>${ngjarja.titulli}</h3>
                <p>${ngjarja.pershkrimi}</p>
            </article>
        `;
    }).join("");
}

shfaqNgjarjet(ngjarjet);
// Filtrimi i ngjarjeve sipas periudhes
const filtri = document.getElementById("filtri");

filtri.addEventListener("change", function() {
    if (filtri.value === "para") {
        shfaqNgjarjet(ngjarjet.filter(n => n.viti < 2000));
    } else if (filtri.value === "pas") {
        shfaqNgjarjet(ngjarjet.filter(n => n.viti >= 2000));
    } else {
        shfaqNgjarjet(ngjarjet);
    }
});
// Llogaritja e viteve te klubit
const vitiAktual = new Date().getFullYear();
const vitet = vitiAktual - 1947;

document.getElementById("vitet-klubit").textContent =
    vitet + " vite histori, traditë dhe krenari!";
    // Shfaqja dhe fshehja e butonit
$(window).on("scroll", function() {
    if ($(this).scrollTop() > 300) {
        $("#kthehu-lart").show();
    } else {
        $("#kthehu-lart").hide();
    }
});

// Kthimi ne fillim te faqes
$("#kthehu-lart").on("click", function() {
    $("html, body").animate({ scrollTop: 0 }, 500);
});