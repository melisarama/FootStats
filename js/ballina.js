document.addEventListener("DOMContentLoaded", function () {

    const numrat = document.querySelectorAll(".rrjeta-statistika strong");

    numrat.forEach(function (numri) {
        const vleraPerfundimtare = Number(numri.getAttribute("data-count"));
        let vleraAktuale = 0;

        const rritja = Math.ceil(vleraPerfundimtare / 100);

        const intervali = setInterval(function () {
            vleraAktuale += rritja;

            if (vleraAktuale >= vleraPerfundimtare) {
                vleraAktuale = vleraPerfundimtare;
                clearInterval(intervali);}

            numri.textContent = vleraAktuale;
        }, 20);
    });

    const butoniLart = $('<button id="kthehu-lart">↑</button>');

    $("body").append(butoniLart);

    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 300) {
            butoniLart.fadeIn();
        } else {
            butoniLart.fadeOut(); }  });

    butoniLart.on("click", function () {
        $("html, body").animate({
            scrollTop: 0
        }, 700);  }); });