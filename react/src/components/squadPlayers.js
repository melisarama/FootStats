import fatonMaloku from './portrete/faton-maloku.png'
import lauritBehluli from './portrete/laurit-behluli.png'
import eronIsufi from './portrete/eron-isufi.png'
import besnikKrasniqi from './portrete/besnik-krasniqi.png'
import blertonSheji from './portrete/blerton-sheji.png'
import juanCamiloMesa from './portrete/juan-camilo-mesa.png'
import marselIsmajlgeci from './portrete/marsel-ismajlgeci.png'
import abdoulKarimDante from './portrete/abdoul-karim-dante.png'
import altinBytyci from './portrete/altin-bytyci.png'
import raddyOvouka from './portrete/raddy-ovouka.png'
import aganMjaki from './portrete/agan-mjaki.png'
import jorgoPellumbi from './portrete/jorgo-pellumbi.png'
import hajdinSalihu from './portrete/hajdin-salihu.png'
import rronBroja from './portrete/rron-broja.png'
import veselLimaj from './portrete/vesel-limaj.png'
import liridonBalaj from './portrete/liridon-balaj.png'
import besarHalimi from './portrete/besar-halimi.png'
import albertDabiqaj from './portrete/albert-dabiqaj.png'
import eduartRroca from './portrete/eduart-rroca.png'
import kemehloNguena from './portrete/kemehlo-nguena.png'
import igballJashari from './portrete/igball-jashari.png'
import arbManaj from './portrete/arb-manaj.png'
import oniksGrezda from './portrete/oniks-grezda.jpg'
import blerimKrasniqi from './portrete/blerim-krasniqi.png'
import williamBaeten from './portrete/william-baeten.png'
import kristalAbazaj from './portrete/kristal-abazaj.png'
import mikeArthur from './portrete/mike-arthur.png'

// Skedari i të dhënave. Ndrysho tekstin "historia" për secilin lojtar.
const burimet = {
  uefa: "https://www.uefa.com/nationalassociations/teams/2608290/squad/",
  champions: "https://www.uefa.com/uefachampionsleague/clubs/2608290/squad/",
  conference: "https://www.uefa.com/uefaconferenceleague/clubs/2608290/squad/",
  transfers: "https://m.dongqiudi.com/en/transfers/team/50013762",
  besoccer: "https://www.besoccer.com/team/transfers/fc-drita",
  scout: "https://www.scoutbase.football/clubs/drita-kos",
  goal: "https://goalsignal.com/ie/teams/drita?tab=squad",
  squad: "https://www.transfermarkt.com/fc-drita/kader/verein/33741/saison_id/2026/plus/1",
  europa: "https://www.fussballeuropa.com/team/kf-drita/2026-27"
};

export const players = [
  { numri: 1, emri: "Faton Maloku", foto: fatonMaloku, pozita: "Portier", mosha: 35, shteti: "Kosovë", historia: "Maloku është portier nga Kosova. Ai iu bashkua Dritës në vitin 2019 dhe ka përfaqësuar klubin edhe në garat evropiane.", burimi: burimet.scout },
  { numri: 22, emri: "Laurit Behluli", foto: lauritBehluli, pozita: "Portier", mosha: 26, shteti: "Kosovë", historia: "Behluli iu bashkua Dritës në korrik 2023. Ai figuron në listën e portierëve të skuadrës për sezonin 2026/27.", burimi: burimet.squad },
  { numri: 74, emri: "Eron Isufi", foto: eronIsufi, pozita: "Portier", mosha: 22, shteti: "Kosovë", historia: "Isufi është pjesë e Dritës që nga viti 2022. Në sezonin 2025/26 kaloi një periudhë huazimi te Tefik Çanga.", burimi: "https://www.transfermarkt.com/fc-drita-gjilan/transferrekorde/verein/33741/saison_id/2025" },

  { numri: 2, emri: "Besnik Krasniqi", foto: besnikKrasniqi, pozita: "Mbrojtës", mosha: 36, shteti: "Kosovë", historia: "Krasniqi u bashkua me klubin në verën e vitit 2022. Ai luan në krahun e djathtë të mbrojtjes.", burimi: burimet.scout },
  { numri: 3, emri: "Blerton Sheji", foto: blertonSheji, pozita: "Mbrojtës", mosha: 26, shteti: "Maqedoni e Veriut", historia: "Sheji luajti te Struga dhe Shkupi para se të kalonte te Drita në 2024. Me Shkupin fitoi kampionatin maqedonas në sezonin 2021/22.", burimi: "https://en.wikipedia.org/wiki/Blerton_Sheji" },
  { numri: 5, emri: "Juan Camilo Mesa", foto: juanCamiloMesa, pozita: "Mbrojtës", mosha: 28, shteti: "Kolumbi", historia: "Mbrojtësi kolumbian u transferua nga Dinamo City te Drita në janar 2024.", burimi: "https://m.dongqiudi.com/en/transfers/team/50013762" },
  { numri: 16, emri: "Marsel Ismajlgeci", foto: marselIsmajlgeci, pozita: "Mbrojtës", mosha: 26, shteti: "Shqipëri", historia: "Mbrojtësi i majtë luajti për Ballkanin nga 2024 deri në 2026, përpara transferimit te Drita në gusht 2026.", burimi: "https://en.wikipedia.org/wiki/Marsel_Ismailgeci" },
  { numri: 21, emri: "Abdoul Karim Danté", foto: abdoulKarimDante, pozita: "Mbrojtës", mosha: 28, shteti: "Mali", historia: "Danté erdhi nga FK Panevėžys i Lituanisë në shkurt 2026 për të vazhduar karrierën te Drita.", burimi: burimet.transfers },
  { numri: 25, emri: "Altin Bytyçi", foto: altinBytyci, pozita: "Mbrojtës", mosha: 25, shteti: "Kosovë", historia: "Bytyçi luan si qendërmbrojtës. Në korrik 2026 u transferua nga Partizani i Tiranës te Drita.", burimi: burimet.europa },
  { numri: 26, emri: "Raddy Ovouka", foto: raddyOvouka, pozita: "Mbrojtës", mosha: 27, shteti: "Republika e Kongos", historia: "Ovouka luan në krahun e majtë të mbrojtjes dhe u bashkua me Dritën në vitin 2024.", burimi: burimet.scout },
  { numri: 28, emri: "Agan Mjaki", foto: aganMjaki, pozita: "Mbrojtës", mosha: 23, shteti: "Shqipëri", historia: "Mjaki është mbrojtës i djathtë. U transferua nga Laçi në korrik 2026.", burimi: burimet.europa },
  { numri: 32, emri: "Jorgo Pëllumbi", foto: jorgoPellumbi, pozita: "Mbrojtës", mosha: 26, shteti: "Shqipëri", historia: "Pëllumbi iu bashkua Dritës në shtator 2025. Qendërmbrojtësi ka qenë pjesë edhe e përfaqësueseve të moshave të Shqipërisë.", burimi: burimet.scout },
  { numri: 55, emri: "Hajdin Salihu", foto: hajdinSalihu, pozita: "Mbrojtës", mosha: 24, shteti: "Kosovë", historia: "Salihu u largua nga Drita drejt LNZ Cherkasy në janar 2024 dhe u rikthye në korrik 2026.", burimi: burimet.transfers },

  { numri: 4, emri: "Rron Broja", foto: rronBroja, pozita: "Mesfushor", mosha: 30, shteti: "Kosovë", historia: "Broja iu bashkua Dritës në vitin 2021. Ai luan në mesfushën defensive dhe ka përfaqësuar Kosovën.", burimi: burimet.scout },
  { numri: 8, emri: "Vesel Limaj", foto: veselLimaj, pozita: "Mesfushor", mosha: 30, shteti: "Gjermani", historia: "Limaj u bashkua me Dritën në korrik 2025. Në skuadër luan në mesfushën qendrore.", burimi: burimet.goal },
  { numri: 10, emri: "Liridon Balaj", foto: liridonBalaj, pozita: "Mesfushor", mosha: 27, shteti: "Kosovë", historia: "Balaj e nisi karrierën te Besa e Pejës dhe luajti për Aarau, Schaffhausen e Deinze. Në vitin 2025 kaloi nga Skënderbeu te Drita.", burimi: "https://frontonline.net/zyrtare-drita-perforcohet-me-liridon-balajn/" },
  { numri: 11, emri: "Besar Halimi", foto: besarHalimi, pozita: "Mesfushor", mosha: 32, shteti: "Kosovë", historia: "Halimi kaloi nga Raja Casablanca te Drita në shtator 2026. Ai ka qenë gjithashtu pjesë e përfaqësueses së Kosovës.", burimi: burimet.transfers },
  { numri: 14, emri: "Albert Dabiqaj", foto: albertDabiqaj, pozita: "Mesfushor", mosha: 30, shteti: "Kosovë", historia: "Dabiqaj luajti me Besën e Pejës, Feronikelin dhe Gjilanin para transferimit te Drita në korrik 2023. Me Feronikelin ka fituar titullin e Kosovës.", burimi: "https://www.koha.net/en/sport/drita-forcohet-me-dabiqajn" },
  { numri: 23, emri: "Eduart Rroca", foto: eduartRroca, pozita: "Mesfushor", mosha: 33, shteti: "Shqipëri", historia: "Rroca u bashkua me Dritën në gusht 2026, pasi kishte luajtur për Keçiörengücü në Turqi.", burimi: burimet.transfers },
  { numri: 40, emri: "Art Veseli", foto: null, pozita: "Mesfushor", mosha: 18, shteti: "Kosovë", historia: "Veseli është mesfushor i ri nga Kosova, i regjistruar me Dritën në janar 2026 dhe i listuar në faqen e skuadrës së UEFA-s.", burimi: "https://www.transfermarkt.com/art-veseli/profil/spieler/1549386" },
  { numri: 93, emri: "Kemehlo Nguena", foto: kemehloNguena, pozita: "Mesfushor", mosha: 26, shteti: "Francë", historia: "Nguena u transferua nga Auda e Letonisë në shkurt 2026. Ai ka luajtur për Dritën edhe në kualifikimet e Conference League.", burimi: burimet.transfers },

  { numri: 7, emri: "Igball Jashari", foto: igballJashari, pozita: "Sulmues", mosha: 21, shteti: "Kosovë", historia: "Jashari u transferua nga Drenica në korrik 2026. Ai shënoi një gol në dy paraqitjet e Dritës në kualifikimet e Champions League 2026/27.", burimi: burimet.europa },
  { numri: 9, emri: "Arb Manaj", foto: arbManaj, pozita: "Sulmues", mosha: 28, shteti: "Kosovë", historia: "Manaj u transferua nga Ballkani në janar 2024. Ai luan si qendërsulmues dhe ka përvojë në garat evropiane me Dritën.", burimi: burimet.transfers },
  { numri: 17, emri: "Oniks Grezda", foto: oniksGrezda, pozita: "Sulmues", mosha: 19, shteti: "Kosovë", historia: "Grezda iu bashkua Dritës në janar 2026 dhe është ndër lojtarët e rinj të repartit ofensiv.", burimi: burimet.besoccer },
  { numri: 19, emri: "Blerim Krasniqi", foto: blerimKrasniqi, pozita: "Sulmues", mosha: 30, shteti: "Shqipëri", historia: "Krasniqi është pjesë e Dritës që nga viti 2023. Ai ka luajtur edhe për përfaqësueset e moshave të Shqipërisë.", burimi: burimet.scout },
  { numri: 24, emri: "William Baeten", foto: williamBaeten, pozita: "Sulmues", mosha: 29, shteti: "Belgjikë", historia: "Baeten u bashkua me Dritën në korrik 2026. Ai mund të aktivizohet në repartin ofensiv dhe si mesfushor sulmues.", burimi: burimet.besoccer },
  { numri: 77, emri: "Kristal Abazaj", foto: kristalAbazaj, pozita: "Sulmues", mosha: 30, shteti: "Shqipëri", historia: "Abazaj ka luajtur për klube si Luftëtari, Anderlecht, Kukësi dhe Tirana. Në gusht 2025 firmosi me Dritën pas përvojës në Turqi.", burimi: "https://www.koha.net/futboll/abazaj-i-bashkohet-kampiones-se-kosoves" },
  { numri: 99, emri: "Mike Arthur", foto: mikeArthur, pozita: "Sulmues", mosha: 19, shteti: "Ganë", historia: "Arthur u prezantua te Drita në tetor 2025 pasi erdhi nga akademia United Black Eagles në Ganë. Luan kryesisht në krahun e djathtë.", burimi: "https://www.koha.net/en/futboll/drita-transferon-dy-futbolliste-nga-gana?__r=eu" }
];
