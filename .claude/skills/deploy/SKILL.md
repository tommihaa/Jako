---
name: deploy
description: Julkaise Jako niin että SEKÄ GitHub ETTÄ Vercel-tuotanto sisältävät kaiken: päivitä CHANGELOG, TODO ja versio, buildaa, committaa ja pushaa (push on myös tuotantodeploy) ja varmista tuotantobundlesta. Käytä kun käyttäjä haluaa viedä muutokset liveen ("deploy", "julkaise", "vie tuotantoon").
---

# Deploy: Jako

**Periaate:** Vercelin git-integraatio on kytketty (todennettu 25.6.2026) → **`git -C Jako push origin main` ON julkaisu**: se vie commitin GitHubiin JA laukaisee tuotantodeployn molempiin domaineihin. Erillinen `npm run deploy` olisi redundantti tupladeploy, se on vain hätävara (ks. loppu).

## Vaiheet

1. **Esiehto.** `git -C Jako status`: olet `main`issa ja työpuu on juuri siinä tilassa jonka haluat julkaista.

   **Polku on osa komentoa, ei koristetta.** Bash-työkalun työhakemisto palautuu Projects-juureen vuorojen välissä, ja juuri on itsekin validi repo. Juuresta ajettu `git push` vastaa siis "Everything up-to-date" ja jättää Jakon commitit lähettämättä, eli komento onnistuu ja raportoi oikean näköisesti väärästä reposta. `cd`-ketju toimii vain kyseisen vuoron loppuun, `-C` ei vanhene. Branchia ei sen sijaan tarvitse lukea komennolla: `main` on tässä skillissä oikein, koska projektikohtainen skilli saa nimetä oman haaransa (kokoelmassa on kaksi branch-nimeä, ks. universaali `julkaise`-skill).

2. **Changelog + TODO (käsin, build EI tee tätä).**
   - **CHANGELOG:** `src/changelogs/fi.js` = ainoa tiedosto (vain suomeksi, päätös 3.7.2026: 22 kielen käännös per julkaisu paisutti tiedostomäärää turhaan ~450 kt duplikaattidataa, selain kääntää tarvittaessa Käännä-toiminnollaan). Lisää uusin `{ date, items }` taulukon alkuun, pelaajaystävällisesti suomeksi ilman jargonia. Lue teksti huolella, typot näkyvät suoraan käyttäjälle.
     **Poikkeus (16.8.2026): muutos joka ei näy pelaajalle ei saa merkintää.** Muutosloki kertoo
     pelattavista muutoksista eikä ole per-deploy-loki; testit, sisäiset korjaukset ja käytöksen
     kannalta neutraalit datamuutokset jäävät committiviestiin. Versiobumppi tehdään silti, koska
     bundle muuttuu. Ennakkotapaus 1.2.206, sanaston vartalomuutos ja termimoduulin testi.
   - **TODO** (`src/App.jsx`, `const TODO`): valmistunut kohta → `status: 'done'`, tai lisää rivi. Näkyvät rivit tulevat `ui.infoPanel.todoItems`-taulukoista (`src/locales/fi.js` + `en.js`) **indeksijärjestyksessä**: jos muutat rivejä, päivitä molemmat taulukot samaan järjestykseen, muuten EN näyttää väärän rivin.
   - **VERSIO (käsin: build EI enää laske tätä).** Bumppaa `package.json`in `version`-kentän patch-numeroa yhdellä (esim. `1.2.202` → `1.2.203`) ja committaa se samassa julkaisucommitissa. `vite.config.js` lukee luvun suoraan package.jsonista, joten committoitu luku on se mitä käyttäjä näkee.
     **Miksi käsin:** aiemmin versio johdettiin komennosta `git rev-list --count HEAD`, mutta Vercel kloonaa repon matalasti (shallow), joten laskuri palautti tuotannossa ~10 todellisen commit-määrän sijaan. Tuotannossa luki 1.2.010 kun lokaali build antoi 1.2.201, eikä mikään huutanut virhettä (todennettu 21.7.2026). Committoitu luku ei voi erota ympäristön mukaan.

3. **Build.** `npm run build`. Virhe → **pysähdy ja raportoi**, älä committaa rikkinäistä. Lokaali `dist/` toimii vaiheen 6 todennusreferenssinä. Tarkista tässä että versio meni bundleen: `grep -o '"1\.2\.[0-9]*"' dist/assets/index-*.js` antaa yhden osuman, ja se vastaa package.jsonia. Kuviossa ei ole muuttujanimeä, koska minifioija nimeää version muuttujan joka buildissa uudelleen: ohjeen aiempi kuvio `To="…"` ei 14.10.2026 (1.2.233) löytänyt mitään, kun nimi oli `Oo`.

4. **Verifioi UI-muutos previewissä** (rakenteellinen DOM-tarkistus; äänet pois ellet testaa niitä). Jos todennus vaatisi ei-deterministisen pelitilan, jätä se käyttäjän testattavaksi.

5. **Commit + push = julkaisu.** Stage `git -C Jako add src CLAUDE.md package.json` + muuttuneet pelikohtaiset `*.md` (ei `node_modules/`, `dist/`, `package-lock.json`). Commit-viesti: `$ARGUMENTS` jos annettu, muuten lyhyt suomenkielinen `feat:`/`fix:`. Viesti kulkee `commit-msg`-koukun läpi, joka hylkää sen jos ääkkösiä puuttuu; jos koukku laukeaa, korjaa viesti äläkä ohita porttia. Sitten `git -C Jako push origin main`, tämä vie GitHubin JA tuotannon kerralla. **Älä ohita pushia.**

6. **Varmista tuotanto, odota ensin ~30–60 s.** Git-build + CDN-propagaatio; välitön tarkistus näyttää vanhan bundlen → väärä "ei mennyt perille" -tulkinta. Deterministinen todennus: hae live-sivulta `assets/index-*.js` ja vertaa vaiheen 3 `dist`-buildiin.

   **Älä luota pelkkään hash-täsmäykseen: se voi erota vaikka sisältö on identtinen.** 25.7.2026 (v1.2.204) tuotanto oli `index-DFwtBpHJ.js` ja lokaali `index-DPa7DxOi.js`, mutta tiedostot olivat yhtä pitkät ja erosivat vain 171 merkkiä, kaikki lapsichunkkien nimissä (`assets/Koputus-*.js` ym.) joita Vercelin build hashaa eri tavalla. Sisältö oli sama. Oikea todennus on siis **lataa tuotantobundle ja tarkista siitä (a) versio `"1.2.NNN"` ja (b) tämän julkaisun muuttamat merkkijonot**; hash-täsmäys on vahvistus jos se osuu, ei epäonnistuminen jos ei osu. Käytä Pythonia UTF-8:lla, älä Bash-greppiä: Windowsin konsoli mankeloi ä/ö:t ja monitavuiset merkkiluokat (`[—–]`) antavat vääriä osumia. **Tarkista samalla versionumero tuotantobundlesta** (`"1.2.NNN"`) ja että se vastaa package.jsonia: hash-täsmäys yksin ei olisi paljastanut 21.7.2026 löytynyttä versiobugia. **`curl` EI saa tuotantosivua, se saa 403:n.** Vercelin botintorjunta vastaa `curl`ille sivulla
`Vercel Security Checkpoint` (HTTP 403, ~34 kt), eikä selainmainen User-Agent auta: kyse on
tarkistussivusta eikä otsakkeesta. Todettu 26.7.2026, kun odotussilmukka ehdolle "curl näkee
uuden bundlen" jäi pyörimään ehtoon joka ei voi täyttyä. **Älä siis rakenna odotusta curlin
varaan.** Toimivat reitit: (a) selain (`preview_start` tuotanto-URLiin, sitten `javascript_tool`
hakemaan `script[src]` ja `fetch`aamaan chunkit samasta originista, mikä kiertää tarkistuksen
koska selain on jo läpäissyt sen), tai (b) `npx vercel inspect <deployment-url>` joka kertoo
tilan ja aliakset ilman sivun latausta.

Vaihtoehto: `npx vercel ls jako` → uusin `● Ready` ja syntyi pushistasi. Molemmat tuotantodomainit päivittyvät: https://tommi-jako.vercel.app (ensisijainen) + https://tommi-jako52.vercel.app.

7. **Raportoi.** `APP_VERSION` + commit-hash + live-URL. Vahvista erikseen että SEKÄ GitHub ETTÄ Vercel-tuotanto ovat ajan tasalla, se on tämän skillin koko pointti.

8. **Ennen laitekuuntelua: lue laitteen ajama bundle.** Tuotannon todennus ei kerro mitä
   laitteen välilehti ajaa. Avoin välilehti ajaa sitä bundlea jonka se latasi, joten
   19.10.2026 Tommi kuunteli Pixelillä 1.2.241:tä, vaikka 1.2.242 oli julkaistu
   (`docs/AUDITOINTI-RUUDUNLUKIJA.md` › Oikaisu 19.10.2026). Ennen kuin Tommi kuuntelee:

   ```bash
   "$LOCALAPPDATA/Android/Sdk/platform-tools/adb.exe" -s 43291JEKB08875 forward tcp:9333 localabstract:chrome_devtools_remote
   ```
   ```bash
   node C:/Users/nojop/Documents/Claude/Projects/Tyokalut/laitebundle/laitebundle.mjs --odotettu index-XXXX.js --versio 1.2.NNN
   ```

   `--odotettu` on vaiheen 6 tuotantobundlen nimi ja `--versio` package.jsonin luku. Apuri
   tulostaa jokaisen Jako-välilehden skriptit ja `.sr-only`-versioleiman; exit 0 kun kaikki
   vastaavat, 1 kun jokin poikkeaa (pyydä Tommia lataamaan välilehti uudelleen ja lue uudestaan),
   2 kun luku ei onnistunut. Pixel on `43291JEKB08875` (USB). Lopuksi
   `adb -s 43291JEKB08875 forward --remove tcp:9333`.

   **Selain on Brave, ja tuloste kertoo sen.** Tommi kuuntelee Bravella, ja Brave avaa saman
   soketin kuin Chrome. Ensin käynnistynyt selain saa nimen `chrome_devtools_remote`,
   myöhempi nimen `chrome_devtools_remote_<pid>`. Tarkista tulosteen kenttä `selain`
   (`com.brave.browser`). Jos siinä lukee `com.android.chrome`, luettele soketit
   (`adb -s <laite> shell grep devtools_remote /proc/net/unix`) ja ohjaa portti Braven
   sokettiin. Todettu 16.12.2026 tabletilla ja Pixelillä (`Tyokalut/docs/AUDITOINTI-OIKEELLISUUS.md` › H12).

   **Ansa: älä aktivoi välilehteä.** `Target.activateTarget` ja `/json/activate` tuovat
   välilehden laitteen ruudulle. 19.10. aktivointi vaihtoi Pixelin näkyvän välilehden Tommin
   käsissä. Apuri lukee aktivoimatta. Taustalla jäätynyt välilehti ei vastaa evaluointiin, ja
   kun selain itse on taustalla, `/json/list` ei vastaa lainkaan (exit 2). Silloin pyydä Tommia
   tuomaan selain esiin, älä herätä sitä itse. Muut ansat (offline, siivous, TalkBackin puhe):
   kokoelman muisti `workflow_tabletin_chrome_cdp.md`.

## Varoitukset & hätävara

- **ÄLÄ käytä `vercel alias set`** julkiselle domainille: luo suojatun 401-aliaksen; domain-aliasointi hoidetaan Vercel-dashboardista.
- `unset GH_TOKEN GITHUB_TOKEN` ennen git/vercel-komentoja jos tokenit häiritsevät.
- **Hätävara** (vain jos push ei enää päivitä tuotantoa = git-integraatio irronnut): `npm run deploy` (= `npx vercel build --prod && npx vercel deploy --prebuilt --prod`); kertasetup per kone `npx vercel pull --yes --environment production`; kytke integraatio takaisin `npx vercel git connect <repo-url>`.
