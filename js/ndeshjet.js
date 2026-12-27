// Anëtari 3 – Validim, evente, reduce dhe llogaritje.
const ndeshja = document.querySelector('#match');
const bileta = document.querySelector('#ticket');
const sasia = document.querySelector('#quantity');
const totali = document.querySelector('#total');
const mesazhi = document.querySelector('#booking-feedback');
const forma = document.querySelector('#booking');

const karta = document.querySelector('#ticket-card');
let nrRezervimit = 0;

function sasiaValide() {
    const numer = Number(sasia.value);
    return Number.isInteger(numer) && numer >= 1 && numer <= 6;
}

function llogaritTotalin() {
    if (!sasiaValide()) {
        totali.textContent = '—';
        return 0;
    }
    const cmimet = [];
    for (let i = 0; i < Number(sasia.value); i++) {
        cmimet.push(Number(bileta.value));
    }
    const shuma = cmimet.reduce(function (total, cmimi) {
        return total + cmimi;
    }, 0);
    totali.textContent = shuma.toFixed(2) + ' €';
    return shuma;
}

// Kur ndryshon forma, karta e vjetër fshihet
function ndryshim() {
    mesazhi.textContent = '';
    karta.hidden = true;
    llogaritTotalin();
}

// Mbush kartën dhe e shfaq
function shfaqKarten() {
    nrRezervimit++;
    document.querySelector('#card-number').textContent = 'D-' + String(nrRezervimit).padStart(3, '0');
    document.querySelector('#card-match').textContent = ndeshja.value;
    document.querySelector('#card-ticket').textContent = bileta.options[bileta.selectedIndex].textContent;
    document.querySelector('#card-quantity').textContent = sasia.value;
    document.querySelector('#card-total').textContent = llogaritTotalin().toFixed(2) + ' €';

    karta.hidden = false;
    karta.scrollIntoView({ behavior: 'smooth', block: 'center' });
    karta.focus({ preventScroll: true });
}

bileta.addEventListener('change', ndryshim);
sasia.addEventListener('input', ndryshim);
ndeshja.addEventListener('change', ndryshim);

forma.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!sasiaValide()) {
        karta.hidden = true;
        mesazhi.classList.add('error');
        mesazhi.textContent = 'Shkruaj një numër të plotë nga 1 deri në 6.';
        return;
    }
    mesazhi.classList.remove('error');
    mesazhi.textContent = '';
    shfaqKarten();
});

llogaritTotalin();