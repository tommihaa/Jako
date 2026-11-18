import { useState, useEffect } from 'react';
import { spokenHtml } from './helpers.js';

// Visuaalisesti piilotettu live-alue. Ilmoittaa ruudunlukijalle pelin tapahtumat
// sitä mukaa kuin ne syntyvät. Aina läsnä, riippumatta siitä onko näkyvä
// tapahtumaloki auki vai kiinni.
//
// Peli ilmoittaa `announce`-funktiolla (useGameLog kutsuu sitä jokaisesta
// lokirivistä). Ennen 14.10.2026 alue luki App:n siirtorekisteriä, jota täytetään
// vain Bottien Taistelussa, joten tavallisessa pelissä ruudunlukija ei kuullut
// mitään (todettu Näkövammaisten liiton vastauksen jälkeen).

/** @type {Set<(text: string) => void>} */
const listeners = new Set();

// Viestit kuuluvat yksi kerrallaan. Ennen ne koottiin samasta tahdista yhdeksi
// ilmoitukseksi, ja pelin alku kuului TalkBackilla yhtenä virtana (Tommin kuuntelu
// Pixelillä 14.10.2026). Seuraava viesti odottaa arvioidun puheajan ja tauon, koska
// live-alue ei kerro milloin ruudunlukija on lopettanut.
const MS_PER_CHAR = 75;
const MIN_SPEECH_MS = 1000;
const GAP_MS = 700;
// Ensimmäinen viesti odottaa, että turvaverkko (focusRescue.js, 50 ms) on ehtinyt viedä
// kohdistuksen viestiriville, jolloin rivi ohittaa jonon (`skipAnnouncements`) ennen kuin
// oma siirto kuuluu täältä toiseen kertaan.
const FIRST_MS = 150;

/** @type {string[]} */
let queue = [];
let busy = false;
/** @type {ReturnType<typeof setTimeout> | null} */
let timer = null;
// Kesken olevan viestin loppuhetki tauko mukaan lukien, ja onko viesti vielä jonon kärjessä
// (ensimmäisen viiveen ajan se on, jotta `skipAnnouncements` saa sen talteen).
let busyUntil = 0;
let headInQueue = false;

/** @param {string} text */
const speechMs = text => Math.max(MIN_SPEECH_MS, text.length * MS_PER_CHAR);

// Asetus "Botti odottaa ilmoitukset" (Tommin valinta 23.10.2026). App omistaa arvon ja
// kirjoittaa sen tänne kuten kaksivärisen pakan, joten yhdeksään peliin ei tarvita propsia.
let waitForSpeech = false;
/** @param {boolean} on */
export function setWaitForSpeech(on) { waitForSpeech = on; }

// Arvioitu aika siihen, että jonossa olevat ilmoitukset ovat kuuluneet. Ville Lammisen
// AccessibleBridgessä palvelin lisää tämän robotin viiveeseen, ja siksi jono ei kasva pelin
// aikana (Jako/docs/VERTAILU-ACCESSIBLEBRIDGE.md › Opittavaa Jakoon, kohta 1). Nolla kun
// asetus on pois, jolloin näkijän peli ei hidastu.
export function pendingSpeechMs() {
  if (!waitForSpeech) return 0;
  const rest = queue.slice(headInQueue ? 1 : 0);
  return Math.max(0, busyUntil - Date.now())
    + rest.reduce((sum, text) => sum + FIRST_MS + speechMs(text) + GAP_MS, 0);
}

function pump() {
  if (busy || queue.length === 0) return;
  busy = true;
  headInQueue = true;
  busyUntil = Date.now() + FIRST_MS + speechMs(queue[0]) + GAP_MS;
  // Ensimmäinenkin viesti lähtee ajastimella, jotta kohdistus ehtii viestiriville (FIRST_MS).
  // Aiempi toinen syy, ilmoitus kesken toisen komponentin päivityksen, poistui 18.11.2026.
  // Sen ainoa löydetty lähde oli Moskan päivitysfunktio, joka korjattiin samalla.
  timer = setTimeout(() => {
    const next = /** @type {string} */ (queue.shift());
    headInQueue = false;
    listeners.forEach(l => l(next));
    // Puheajan jälkeen alue tyhjenee. Muuten viimeisin ilmoitus jää saavutettavuuspuuhun
    // ja sivun läpi pyyhkäisy luki sen toiseen kertaan ("Vastustajat vuorojärjestyksessä"
    // kuului kahdesti, auditointi J-9). Tyhjennystä ruudunlukija ei sano.
    timer = setTimeout(() => {
      listeners.forEach(l => l(''));
      timer = setTimeout(() => { busy = false; timer = null; pump(); }, GAP_MS);
    }, speechMs(next));
  }, FIRST_MS);
}

// Uusi peli tyhjentää edellisen pelin kuulumattomat viestit (useGameLog.resetLog).
export function clearAnnouncements() {
  queue = [];
  if (timer) clearTimeout(timer);
  timer = null;
  busy = false;
  busyUntil = 0;
  headInQueue = false;
}

// Viestirivi saa kohdistuksen oman siirron jälkeen ja sanoo jonossa odottaneet viestit itse,
// joten ne palautetaan sille ja alue tyhjennetään. Myöhemmät viestit kuuluvat taas täältä, koska
// TalkBack ei lue kohdistetun rivin jokaista muutosta: kierroksen yhdeksästä viestistä
// kuului neljä, eikä "Vuorossa Hero" kuulunut (puhetuloste Pixelillä 16.10.2026, J-22).
// Ennen 17.10.2026 rivi sanoi vain viimeisimmän viestin ja jono hylättiin, jolloin Maijan
// oma lyönti ja täydennyksen kortit katosivat (Tommin kuuntelu Pixelillä, J-26).
/** @returns {string[]} jonossa odottaneet viestit */
export function skipAnnouncements() {
  const pending = queue;
  clearAnnouncements();
  listeners.forEach(l => l(''));
  return pending;
}

// Sitova välilyönti (U+00A0) koodina, koska näkymätöntä merkkiä ei erota lähdekoodista.
const NBSP = String.fromCharCode(0xa0);

// Lokiteksti voi olla HTML-string tai React-node. Ilmoitetaan vain string-viestit.
// Maasymbolit kirjoitetaan sanoiksi (`spokenHtml`), koska TalkBack lukee ♣:n emojina
// eikä maana (Tommin kuuntelu Pixelillä 14.10.2026).
/** @param {unknown} message */
function toPlain(message) {
  if (typeof message !== 'string') return '';
  return spokenHtml(message);
}

// Jokainen viesti päättyy välimerkkiin, jotta puhe laskee sävelkorkeuden ja
// pysähtyy myös silloin kun lokirivi ei itse pääty pisteeseen ("(avaa maan)").
/** @param {unknown} message */
export function announce(message) {
  const plain = toPlain(message);
  if (!plain) return;
  queue.push(/[.!?…]$/.test(plain) ? plain : plain + '.');
  pump();
}

export default function Announcer() {
  const [text, setText] = useState('');
  useEffect(() => {
    // Sama teksti kahdesti peräkkäin ei muuttaisi aluetta, jolloin ruudunlukija
    // vaikenisi. Vuorotteleva sitova välilyönti tekee toistosta muutoksen.
    /** @param {string} t */
    const l = t => setText(prev => (t && prev === t ? t + NBSP : t));
    listeners.add(l);
    return () => { listeners.delete(l); };
  }, []);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      style={{
        position: 'absolute', width: 1, height: 1, padding: 0, margin: -1,
        overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0,
      }}
    >
      {text}
    </div>
  );
}
