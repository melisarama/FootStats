// Kodi ekzekutohet pasi faqja (DOM) të jetë ngarkuar (kërkon jQuery)
$(function () {
    // Kontejneri i shiritit dhe kartat brenda tij
    const $shirit = $(".shirit-kutite");
    const $kartatShiritit = $shirit.children(".shirit-kuti");
    // Numri maksimal i kartave që shfaqen njëkohësisht
    const kartaPerFaqe = 3;
    // Indeksi i kartës së parë të dukshme
    let fillimi = 0;
    // Kartat si varg (array) i zakonshëm, për t'i zgjedhur me indeks
    const kartatNeShirit = $kartatShiritit.toArray();
    // Parandalon klikimet e shpejta gjatë animacionit
    let iBllokuar = false;

    // Krijon dritaren (modal) për leximin e lajmit dhe e shton në fund të body
    const $modal = $(`
        <div id="lajmi-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="modal-titulli">
            <div class="modal-kutia">
                <img id="modal-foto" src="" alt="">
                <div class="modal-permbajtje">
                    <h3 id="modal-titulli"></h3>
                    <p id="modal-teksti"></p>
                    <button type="button" id="modal-mbyll">Mbylle</button>
                </div>
            </div>
        </div>
    `).appendTo("body");

    // Vendos cilat karta shfaqen dhe animon kartën që sapo hyn
    function rifreskoShiritin(kartaNeHyrje, drejtimi) {
        const kartatDukshme = [];

        if (kartatNeShirit.length) {
            // Nëse ka më pak se 3 karta, merren aq sa ka
            const numerDukshme = Math.min(kartaPerFaqe, kartatNeShirit.length);
            for (let i = 0; i < numerDukshme; i++) {
                // Operatori % e kthen numërimin në fillim kur arrihet fundi
                kartatDukshme.push(kartatNeShirit[(fillimi + i) % kartatNeShirit.length]);
            }
        }

        // Fsheh kartat jashtë pamjes dhe heq animacionin e mëparshëm
        $kartatShiritit.each(function () {
            const eshteDukshme = kartatDukshme.includes(this);
            $(this).toggleClass("is-hidden", !eshteDukshme).removeClass("anim-hyrje");
        });

        if (kartaNeHyrje && kartatDukshme.includes(kartaNeHyrje)) {
            // Cakton nga cila anë fillon animacioni
            kartaNeHyrje.style.setProperty("--nisja", drejtimi === "pas" ? "26px" : "-26px");
            // Detyron shfletuesin të rillogarisë pamjen, që animacioni të nisë përsëri
            void kartaNeHyrje.offsetWidth;
            $(kartaNeHyrje).addClass("anim-hyrje");
        }
    }

    // Lëviz shiritin me një kartë
    function levizShiritin(drejtimi) {
        // Nuk bën asgjë nëse është i bllokuar ose s'ka karta të tjera për të shfaqur
        if (iBllokuar || kartatNeShirit.length <= kartaPerFaqe) {
            return;
        }

        iBllokuar = true;
        const numerDukshme = Math.min(kartaPerFaqe, kartatNeShirit.length);
        let kartaNeHyrje;

        // Vini re: këtu "pas" do të thotë kalim te karta vijuese
        if (drejtimi === "pas") {
            kartaNeHyrje = kartatNeShirit[(fillimi + numerDukshme) % kartatNeShirit.length];
            fillimi = (fillimi + 1) % kartatNeShirit.length;
        } else {
            // Çdo vlerë tjetër ("para") kthen te karta e mëparshme
            fillimi = (fillimi - 1 + kartatNeShirit.length) % kartatNeShirit.length;
            kartaNeHyrje = kartatNeShirit[fillimi];
        }

        rifreskoShiritin(kartaNeHyrje, drejtimi);
        // E zhbllokon pas 300 milisekondash
        window.setTimeout(function () {
            iBllokuar = false;
        }, 300);
    }

    // Shfaqja fillestare e shiritit
    rifreskoShiritin();

    // Butonat për lëvizjen e shiritit
    $(".shirit-pas").on("click", function (event) {
        event.preventDefault();
        levizShiritin("pas");
    });

    $(".shirit-para").on("click", function (event) {
        event.preventDefault();
        levizShiritin("para");
    });

    // Llojet e kartave që hapin modalin
    const perzgjedhesiKartave = ".lajmi-kryesor, .lajm-kuti, .shirit-kuti";

    // I bën kartat të arritshme me tastierë dhe lexues ekrani
    $(perzgjedhesiKartave)
        .attr("tabindex", "0")
        .attr("role", "button")
        .attr("aria-haspopup", "dialog");

    // Me klikim, merr të dhënat e kartës dhe i shfaq në modal
    $(document).on("click", perzgjedhesiKartave, function () {
        const $karta = $(this);
        const $foto = $karta.find("img").first();
        const titulli = $karta.find("h2, h3").first().text();
        // Bashkon të gjithë paragrafët me një rresht bosh mes tyre
        const teksti = $karta.find("p").map(function () {
            return $(this).text().trim();
        }).get().join("\n\n");

        $("#modal-foto")
            .attr("src", $foto.attr("src") || "")
            .attr("alt", $foto.attr("alt") || titulli);
        $("#modal-titulli").text(titulli);
        $("#modal-teksti").text(teksti);
        $modal.addClass("eshte-hapur").attr("aria-hidden", "false");
        // Kalon fokusin te butoni "Mbylle"
        $("#modal-mbyll").trigger("focus");
    });

    // Mbyll modalin
    function mbyllModal() {
        $modal.removeClass("eshte-hapur").attr("aria-hidden", "true");
    }

    // Mbyllja me butonin "Mbylle"
    $("#modal-mbyll").on("click", mbyllModal);

    // Mbyllja kur klikohet sfondi jashtë kutisë
    $modal.on("click", function (event) {
        if (event.target === this) {
            mbyllModal();
        }
    });

    // Hap kartën me tastin Enter ose Space
    $(document).on("keydown", perzgjedhesiKartave, function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            $(this).trigger("click");
        }
    });

    // Mbyll modalin me tastin Escape
    $(document).on("keydown", function (event) {
        if (event.key === "Escape" && $modal.hasClass("eshte-hapur")) {
            mbyllModal();
        }
    });
});