// ── Muutosloki (VAIN suomeksi) ────────────────────────────────────────────────
// Tämä on kansion ainoa tiedosto, ja niin on tarkoitus. Päätös 3.7.2026: 22 kielen
// käännös per julkaisu paisutti kansiota noin 450 kt:lla duplikaattidataa ja toisti
// saman käännöstyön joka deployssa ilman käännösmuistia. Selaimen oma Käännä-toiminto
// kattaa muut kielet niille jotka haluavat lukea lokin.
// Ladataan laiskana chunkkina vasta kun Tietoja → Muutosloki avataan.
// Rivi on yleensä merkkijono. Kumottu rivi on sen sijaan { text, revoked }, jossa `revoked`
// on lyhyt selitys siitä milloin ja miksi rivi lakkasi pitämästä paikkaansa. App.jsx piirtää
// sen himmennettynä ja Kumottu-merkin kanssa. **Älä muokkaa tai poista vanhaa riviä:**
// muutosloki on historiaa eikä nykytilan kuvaus, ja korjaus kuuluu uuteen merkintään.
// /deploy lisää uusimman merkinnän TÄHÄN tiedostoon, taulukon alkuun. Älä luo
// kielikohtaisia tiedostoja: tämän ylätunnisteen aiempi versio ohjeisti niin vielä
// kolme viikkoa sen jälkeen kun käytäntö oli jo muuttunut.
export const CHANGELOG = [
  {
    date: '22.12.2026',
    items: [
      'Etusivun alareunan versionumero avaa tämän muutoslokin. Kun Jako on päivittynyt, version ympärillä on purppura kehys, kunnes loki on avattu.',
      'Kapealla puhelimella etusivun yläpalkki mahtuu näytölle kaikilla kielillä. Ennen Asetukset-nappi jäi osin reunan taakse.',
      'Merkistössä Asetukset-napin selitys pitää taas paikkansa: sanasto ja merkistö ovat Tiedoissa, eivät Asetuksissa.',
    ],
  },
  {
    date: '22.12.2026',
    items: [
      'ℹ-napin takana olevan näkymän nimi on nyt suomeksi Tietoja, ennen Info. Sama nimi on käytössä myös Itussa ja Superjatsissa.',
    ],
  },
  {
    date: '25.10.2026',
    items: [
      'Koputus: vastustajat ovat leveällä näytöllä allekkain omilla riveillään. Kolmen vastustajan kortit menivät aiemmin toistensa päälle, ja vain ensimmäisen nimi näkyi.',
    ],
  },
  {
    date: '25.10.2026',
    items: [
      'Ruudunlukija: kun painettu nappi katoaa, kohdistus siirtyy heti pelin viestiriville eikä käy ensin sivun alussa.',
      'Moska, ruudunlukija: saman siirron kaadot kuuluvat yhtenä viestinä. Pöydän tilanne sanotaan kerran lopussa.',
      'Moska, ruudunlukija: sivustalyönnin vihje kertoo kortit, joilla voit lyödä. Ohita kertoo ohituksesi, joten vihje ei kuulu uudelleen.',
      'Moska, ruudunlukija: otto kertoo kaatamatta jääneet kortit ja myös kaadetut parit, jotka menevät puolustajan käteen.',
      'Moska, ruudunlukija: kun pöytä oli tyhjä ennen hyökkäystä tai sivusta lyöty kortti on ainoa kaatamaton, puolustusvuoro ei toista juuri kuultuja kortteja.',
      'Moska ja Maija, ruudunlukija: pakasta nostetut kortit kuuluvat kokonaan ja maittain järjestettyinä, joten kukin maa sanotaan kerran.',
    ],
  },
  {
    date: '23.10.2026',
    items: [
      'Ruudunlukija: saman maan peräkkäiset kortit sanotaan yhdellä maan nimellä, esimerkiksi ”pata kaksi, kolme, hertta kymmenen”.',
      'Uusi lisäasetus ”Botti odottaa, että ilmoitukset on luettu”. Kun se on päällä, botti pelaa vasta kun edelliset ilmoitukset ovat ehtineet kuulua ruudunlukijalla. Läpsyssä botti ei odota.',
      'Tilanne-nappi näkyy nyt pelin tilarivillä, joten sen löytää myös koskettamalla.',
      'Ruudunlukija: valittu kortti sanoo nimensä perään ”valittu”.',
    ],
  },
  {
    date: '23.10.2026',
    items: [
      'Maija ja Moska: puolustus on suoraviivaisempi. Valitse kädestä kaatavat kortit ja paina Kaada, niin peli parittaa ne pöydän kortteihin. Pöydän korttia ei enää valita erikseen.',
      'Maija ja Moska: Kaada kaataa niin monta pöydän korttia kuin valinnalla voi. Jos vaihtoehtoja on useita, pienin pöydän kortti kaatuu ensin. Valittu kortti, jolle ei löydy paria, jää käteen.',
      'Maija: kaatamatta jääneet kortit nostetaan samalla painalluksella.',
      'Moska: nostaminen on yhä oma nappinsa, koska hyökkääjät voivat lyödä lisää kaadon jälkeen. Samalla valinnalla voi myös siirtää hyökkäyksen Siirrä-napista.',
      'Maija, saavutettavuus: ruudunlukija kertoo, onko kortti valittu.',
    ],
  },
  {
    date: '20.10.2026',
    items: [
      'Ohje, Ruudunlukijalle: NVDA:n selaustilassa H-näppäin on NVDA:n oma otsikkonäppäin eikä mene pelille. Ohje kertoo nyt, että silloin Tilanne kuuluu Tilanne-napista Enterillä ja kohdistustilassa (NVDA+välilyönti) H toimii.',
      'Saavutettavuus: ruudunlukija ei enää lue tapahtumalokin kellonaikaa. Se kuulosti päivämäärältä, ja tapahtuma kuuluu jo silloin kun se tapahtuu. Näkevälle aika näkyy kuten ennen.',
      'Saavutettavuus: Tilanne lukee oman kätesi samassa järjestyksessä kuin se näkyy ruudulla. Ennen kortit kuuluivat jakojärjestyksessä Kasinossa, Maijassa, Moskassa, Paskahousussa, Ristiseiskassa ja Seiskassa.',
    ],
  },
  {
    date: '19.10.2026',
    items: [
      'Saavutettavuus: tulosruudun ja tilastojen sija kuuluu järjestyslukuna, esimerkiksi "ensimmäinen" ja "toinen", kaikilla kielillä.',
    ],
  },
  {
    date: '19.10.2026',
    items: [
      'Kultakala, saavutettavuus: poistopakasta voi nyt nostaa ruudunlukijalla ja näppäimistöllä. Poistopakka on nostovuorossa nappi "Nosta poistopakasta".',
      'Kultakala, saavutettavuus: Vaihda-napin paikka kuuluu perusmuodossa, esimerkiksi "paikan neljä korttiin", eikä enää "paikan neljään korttiin".',
    ],
  },
  {
    date: '19.10.2026',
    items: [
      'Saavutettavuus: tulosruudun ja tilastojen mitali kuuluu sijana, esimerkiksi "1.", eikä mitalin nimenä. Tilastojen pelikuvaketta ei enää lueta.',
    ],
  },
  {
    date: '19.10.2026',
    items: [
      'Kultakala: botin vaihto ei enää paljasta sen piilossa olevia kortteja. Viesti kertoo vain vaihdetut paikat ja poistopakkaan menevän kortin. Avoimet kortit ja Bottien Taistelu näyttävät kortit kuten ennenkin.',
      'Saavutettavuus: pelin lopussa paljastetut kortit kuuluvat pelaajittain yhtenä lauseena, eikä jokaisen kortin perään enää sanota "kuva".',
    ],
  },
  {
    date: '18.10.2026',
    items: [
      'Saavutettavuus: ruudunlukija ei enää lue koristeemojeja pelaajien nimien edessä, viestien alussa, lokissa eikä otsikoissa.',
      'Saavutettavuus: vuoro ja rooli kerrotaan sanoina nimen perässä, esimerkiksi "Jens, vuorossa", "Hero, puolustaa" ja Paskahousussa "menettää vuoronsa".',
      'Saavutettavuus: välipisteet kuuluvat pilkkuina, eikä pelkkiä nuolia enää lueta. Valikon tilasto kuuluu muodossa "voitot 2, pelit 5, 40 prosenttia", ja Ristiseiskan tornit kerrotaan sanoin "kuutosesta ässään" ja "kasista kuninkaaseen".',
    ],
  },
  {
    date: '17.10.2026',
    items: [
      'Valikon yläreunan virke kertoo, mitä sivulla on ja mitkä vastustajat ja taso ovat nyt valittuina. Ensimmäisellä käynnillä virke näkyy, myöhemmin sen saa auki linkistä "Mitä sivulla on?". Ruudunlukija kuulee virkkeen aina. Virke korvaa aiemman ★-vihjeen.',
      'Ensimmäisellä käynnillä vastustajat ovat suomeksi Paikalliset-ryhmästä, muilla kielillä Meme-jengistä.',
      'Moska: kun yhtään korttia ei ole vielä kaadettu, ruudunlukija sanoo vain kaatamattomien määrän eikä enää "kaadettu nolla".',
    ],
  },
  {
    date: '17.10.2026',
    items: [
      'Saavutettavuus: kun nostat kortteja Maijassa, Moskassa, Paskahousussa tai Seiskan Lappu-sakkona, ruudunlukija kertoo saamasi kortit. Paskahousun kasa nimetään kuuteen korttiin asti, isompi kerrotaan määränä. Vastustajien nostoja ei nimetä.',
      'Saavutettavuus: oman siirron jälkeen viestirivi kertoo kaikki siirron seuraukset järjestyksessä. Aiemmin vain viimeisin kuului, ja esimerkiksi oma lyönti ja täydennyksen kortit jäivät kuulumatta.',
      'Moska: ruudunlukija kertoo pöydän pareittain ("pata viisi, kaatajana hertta seitsemän; risti yhdeksän kaatamatta") ja määrät sanoina eikä emojeina. Pelin viestien emojit eivät enää kuulu missään pelissä.',
      'Moska: sivustalyönnin viesti ei enää paljasta, mitkä vastustajan käsikorteista kelpaisivat sivustalyöntiin.',
      'Seiska: useamman kortin lyönnissä ruudunlukija kertoo päällimmäisen kortin sanalla eikä toista sitä.',
      'Pelin aloitussivulla Aloita-nappi on valmiiksi valittuna, ja ruudunlukija sanoo sen pelin nimen kanssa ("Aloita Moska").',
      'Sivun nimi on nyt "Jako · korttipelikokoelma" valitulla kielellä, ja valikon alareunassa lukee "Versio … julkaistu …".',
    ],
  },
  {
    date: '17.10.2026',
    items: [
      'Saavutettavuus: Jaa-nappi ei enää sano yläindeksiä 9 nimensä perässä. Kielinappi ja kielivalikon kielet kuuluvat kerran.',
      'Maija: kaadot ja nostot kertovat kortit. Botin kaato kuuluu muodossa "kaatoi ruutu kaksi kortilla risti seitsemän". Botin nosto kuuluu kerran omana viestinään. Myös oma Ota kaikki kertoo nostetut kortit.',
    ],
  },
  {
    date: '17.10.2026',
    items: [
      'Saavutettavuus: kun nappi katoaa painamisen jälkeen, ruudunlukija ei enää lue koko sivua alusta. Oman siirron jälkeen kohdistus siirtyy pelin viestiriville, joka kertoo siirtosi kerran, ja valikkoon palatessa se siirtyy juuri pelatun pelin kohdalle. Asetuksista ja Infosta palataan siihen nappiin, josta ne avattiin.',
      'Saavutettavuus: pelin tapahtumat kuuluvat kerran ja järjestyksessä. Oma kortti kuului aiemmin jopa kolmesti, Heron vuoron alkua ei kuulunut lainkaan, ja botin vaihto kuului kahdesti.',
      'Saavutettavuus: kortit kuuluvat perusmuodossa ("ruutu viisi" eikä "ruutu viiteen"), kaadon tulos sanoina ("nolla kahdesta") ja versionumero selvästi ("1 piste 2 piste 238").',
      'Saavutettavuus: Mestarin neuvo kuuluu kokonaan, kun painat Kysy Mestarilta, ja sulkunappi kertoo neuvon. Nappien koriste-emojit, ✕-merkki ja nimen yläindeksi 9 eivät enää kuulu puheessa, ja ✕-napeilla on nimet.',
      'Maijassa ja Moskassa valtti on käden viimeinen kortti, kun ruudunlukija valitsee kortin puolestasi, koska valtit ovat arvokkaita pieninäkin.',
    ],
  },
  {
    date: '16.10.2026',
    items: [
      'Saavutettavuus: vastustajien nimet kuuluvat pelin alussa vain kerran. Eilinen korjaus ei auttanut, koska syy oli muualla: kun Aloita-nappi katosi, ruudunlukija luki koko sivun alusta loppuun. Nyt pelin alkaessa ruudunlukija siirtyy pelin nimeen otsikkorivillä.',
    ],
  },
  {
    date: '15.10.2026',
    items: [
      'Saavutettavuus: valittavat kortit kertovat taas nimensä ruudunlukijalle. Eilinen korjaus kertoi valitun kortin tilan, mutta Androidin Chromessa se samalla vei kortilta nimen. Ruudunlukija ei siis kertonut, mikä kortti oli kyseessä.',
      'Saavutettavuus: maat sanotaan ruudunlukijalle sanoina kaikkialla, myös napeissa, vihjeissä, pöydän riveissä, valttimaassa, säännöissä ja tulosruudussa. Esimerkiksi nappi kuuluu "Pelaa (hertta 10)" eikä maamerkkiä lueta emojina.',
      'Saavutettavuus: aloitusnäytön valinnat kertovat valitun vaihtoehdon. Pelaajamäärä, vastustajaryhmä ja pelien sääntövalinnat näkyivät valittuina vain kultaisena kehyksenä.',
      'Saavutettavuus: pelin alussa ei enää kuulu "nimetön, nimetön". Korttien sekoitusanimaatio ja kortinselät on piilotettu ruudunlukijalta.',
      'Saavutettavuus: viimeisin ilmoitus ei enää kuulu toiseen kertaan, kun selaat sivua pyyhkäisemällä.',
      'Saavutettavuus: kielivalitsimen ryhmien nimet (Testatut ja Testaamattomat) kuuluvat, ja valikon alalaidan versioleima luetaan selkeänä lauseena eikä numerosarjana.',
      'Saavutettavuus: kun kieli on vaihdettu ja sivu ladattu uudelleen, myös otsikkorivi luetaan valitun kielen äänellä.',
    ],
  },
  {
    date: '15.10.2026',
    items: [
      'Saavutettavuus: Tilanne-napin teksti on korjattu ranskaksi, latinaksi, unkariksi, islanniksi ja viroksi. Esimerkiksi latinaksi vuoro luettiin kieliopittomasti, ja ranskasta puuttui välilyönti kaksoispisteen edestä.',
    ],
  },
  {
    date: '14.10.2026',
    items: [
      'Saavutettavuus: ruudunlukija kertoo nyt mitkä kortit olet valinnut. Valittu kortti nousee näkyvästi, mutta ruudunlukija ei ennen kertonut sitä, joten esimerkiksi Paskahousussa ja Kasinossa et kuullut mitkä kortit olivat valittuina.',
      'Saavutettavuus: kielivalitsin toimii nyt ruudunlukijalla ja näppäimistöllä kuten tavallinen lista nappeja. Ruudunlukija ilmoitti sen ennen valintalistaksi, jossa liikutaan nuolinäppäimillä, vaikka nuolet eivät toimineet. Kielet ovat yhä kahdessa ryhmässä, ja valittu kieli kerrotaan.',
      'Saavutettavuus: ruudunlukija lukee nyt valitsemasi kielen sen kielen ääntämyksellä. Ennen sivu ilmoitti kieleksi aina suomen, joten esimerkiksi ruotsi ja englanti luettiin suomalaisella äänellä.',
      'Saavutettavuus: Kasinon Vaihtoehdot-ikkuna vie kohdistuksen mukanaan. Ruudunlukija ja näppäimistö siirtyvät ikkunaan sen auetessa, Tab kiertää ikkunan sisällä ja sulkemisen jälkeen palataan Vaihtoehdot-napille. Napilla on nyt nimi myös puhelimella, jossa siinä näkyy pelkkä kuvake.',
      'Saavutettavuus: ruudunlukija ilmoittaa nyt pelin tapahtumat myös omassa pelissäsi. Kesäkuun merkintä lupasi tämän jokaiseen peliin, mutta ilmoitukset kuuluivat vain Bottien Taistelussa. Kortit sanotaan nimillä ("risti 7") eikä maamerkkeinä, koska TalkBack luki ♣:n emojina.',
      'Saavutettavuus: pelin alussa ruudunlukija kertoo vastustajien nimet vuorojärjestyksessä, jotta tiedät keiden siirtoja odottaa. Tapahtumat kuuluvat yksi kerrallaan tauon kanssa eivätkä yhtenä virtana.',
      'Saavutettavuus: ruudunlukijalle tuli Tilanne-nappi, joka kertoo koko pöydän kerralla: vuoron, oman kätesi, pöydän kortit ja muiden korttimäärät. Maijassa ja Moskassa se kertoo hyökkääjän ja puolustajan. Nappi näkyy vain ruudunlukijalle ja näppäimistön kohdistukselle. Näppäimistöllä saman saa H-näppäimellä. Tilanne kertoo vain sen minkä näkevä pelaaja näkee, joten Koputuksessa muistamasi kortin arvoa ei sanota. Ohje on Infossa kohdassa Ruudunlukijalle.',
      'Saavutettavuus: Kultakalan nostopakka ja Läpsyn läpsäysnappi saivat ruudunlukijalle nimen.',
    ],
  },
  {
    date: '8.10.2026',
    items: [
      'Kaikki pelit toimivat nyt ilman verkkoa heti ensimmäisen avauksen jälkeen, myös ne joita et ole vielä avannut. Ennen vain avatut pelit tallentuivat, ja päivityksen jälkeen peli saattoi avautua ilman verkkoa tyhjänä ruutuna. Tallennus vie noin 1,7 Mt.',
    ],
  },
  {
    date: '14.9.2026',
    items: [
      'Paskahousun aloitusnäytölle tuli neljäs sääntövalinta: kovat kakkoset lyödään joko kerralla tai yksi kerrallaan. Vakio on kerralla, kuten tähänkin asti. Yksi kerrallaan tarkoittaa että arvon 15 kakkosista lyö vain yhden per lyönti, ja sama koskee vaihtoa sekä botteja. Punaiset arvon 2 kakkoset eivät ole rajoituksen piirissä. Valinta muistetaan selaimessa muiden sääntövalintojen tapaan.',
    ],
  },
  {
    date: '11.9.2026',
    items: [
      'Mestarin opastus: 🧙-napin viereen tuli 🎓 Opasta. Se kertoo säännön mutta ei korosta korttia, joten päättelet siirron itse. Kun olet pelannut, näet osuiko valintasi Mestarin valintaan. Jos ei, Mestarin kortti korostuu purppuralla siinä paikassa jossa se oli. Opastus on kahdeksassa pelissä, Läpsyssä ei, koska sen neuvo ohjaa huomiota eikä valitse korttia. Seiskassa ja Paskahousussa opastus sanoo ääneen, ettei Mestari ole niissä mitatusti Kisälliä parempi.',
      'Mestarin neuvot kertovat nyt säännön jolla kortti valittiin, eivät vain korttia. Seiskassa yksittäisen kortin neuvo sanoo onko se ainoa käypä, jättääkö se käteen ryhmän, säästääkö se parin vai onko sen arvoa nähty eniten. Moskan sivustalyönti ja siirto, Kasinon kaappaus ja jättö sekä Ristiseiskan lyönti saivat samanlaisen perustelun. Muutos koskee kaikkia 23 kieltä.',
      'Seiskan sääntö tarkentui: seiskan tai ässän saa lyödä viimeisenä korttina vain saman erikoiskortin päälle ja silloin lyöjä nostaa heti yhden kortin, koska peli ei saa loppua erikoiskorttiin. Lisäksi ässän rangaistusnosto ei enää jää väliin kun pakka loppuu kesken: kasa sekoitetaan ja nosto jatkuu. Botit noudattavat samaa sääntöä ja 400 pelin mittaus näytti ettei se muuttanut tasojen voimasuhteita.',
    ],
  },
  {
    date: '8.9.2026 ilta',
    items: [
      'Kaikki yhdeksän peliä käytiin läpi kysymyksellä: pääseekö botti tekemään jotain mikä sinulta on estetty, ja pääsetkö sinä kiertämään sääntöjä? Botin puolelta ei löytynyt yhtään etua. Sinun puoleltasi löytyi kolmetoista aukkoa, ja ne on nyt suljettu. Suurin osa oli samaa lajia: nopea toinen klikkaus ehti tehdä toisen siirron ennen kuin peli vaihtoi vaihetta. Koputuksessa saman kortin sai kahteen paikkaan, Seiskassa Lappu-ikkunan aikana sai lyödä toisen kortin ja voittaa, Moskassa oton jälkeen sai vielä siirtää tai kaataa. Kasinossa oman rakennelman sai jättää lunastamatta, Läpsyssä pudonnut pelaaja sai läpsäistä itsensä takaisin peliin, Paskahousussa punaisen ja mustan kakkosen sai lyödä yhtenä ryhmänä, ja Seiskassa ryhmälyönnin sai jättää väärän kortin päälle.',
      'Koputuksen botti ei enää tiedä korttia jonka vaihdoit sille Rouvalla tai Kuninkaalla. Tähän asti sen muisti jäi päivittämättä ja se lyö kortin reaktiossa oikein vaikkei ollut nähnyt sitä. Samalla botit alkoivat käyttää erityiskortteja itsekin: Kisälli katsoo Jätkällä ja Kuninkaalla, Mestari vaihtaa myös Rouvalla. Oppipoika ei käytä niitä.',
      'Seiskan Kisälli ja Mestari laskevat nyt kortteja, kuten säännöt ovat luvanneet alusta asti. Kisälli muistaa nähdyt arvot, Mestari myös maat, ja kumpikin lyö mieluummin kortin jota vastustajien on vaikea seurata. Seiskan botin loki ei enää paljasta nostettua korttia joka jää sen käteen, ja kolmannen epäonnistuneen noston jälkeen vuorosi ei siirry jos kädessäsi on yhä pelattava kortti.',
      'Moskan botit siirtävät hyökkäyksen nyt kaikilla samanarvoisilla korteillaan kerralla, samalla vapaudella kuin sinä. Paskahousussa ja Seiskassa nosto on sallittu myös silloin kun voisit pelata. Se on nyt kirjattu sääntöihin. Kultakalan Oppipoika ottaa poistopakasta vielä herkemmin kuin ennen, jotta se eroaa Kisällistä selvästi.',
    ],
  },
  {
    date: '8.9.2026',
    items: [
      'Kultakalan botit vaihtavat nyt samoilla säännöillä kuin sinä. Tähän asti botti sai viedä poistopakasta nostamansa kortin suoraan mihin tahansa paikkaan, vaikka pelaajan vaihto alkaa aina paikasta 5 ja etenee siitä. Etu oli koodissa ensimmäisestä versiosta asti ja löytyi Bottien Taistelua katsomalla. Nyt myös botti aloittaa paikasta 5, ja poistopakasta nostettu on sillekin pakko vaihtaa. Kisällin ja Oppipojan ero kapeni samalla, koska suora vaihto oli niiden tärkein keino.',
    ],
  },
  {
    date: '7.9.2026',
    items: [
      'Kultakalan Mestari vaihtaa kortteja nyt laskien. Aiemmin se noudatti samaa vaihtotaulukkoa kuin Kisälli, ja taulukko ei verrannut nostettua korttia siihen mikä paikassa jo on: viitonen saattoi mennä kakkosen tilalle. Nyt Mestari laskee jokaisen ketjun askeleen odotetun hyödyn loppuun asti ja vaihtaa vain kun se kannattaa. Oppipoika ja Kisälli pelaavat kuten ennen. Mittasimme muutoksen 400 pelin sarjoilla: Mestari voittaa Kisällin nyt kuusi kertaa kymmenestä, kun aiemmin se voitti vain vähän yli puolet. Kysy Mestalta -neuvo perustuu samaan laskentaan, joten se muuttui mukana.',
    ],
  },
  {
    date: '5.9.2026',
    items: [
      'Bottien Taistelun Tauko pysäyttää nyt oikeasti kaikki yhdeksän peliä. Aiemmin botit jatkoivat siirtojaan tauon aikana, ja Moskassa peli eteni tauolla joka kerta. Myös ajastetut ikkunat pysähtyvät, eli Koputuksen reaktiolaskuri ja Paskahousun äkkikuoleman kello odottavat jatkoa sen sijaan että kuluisivat loppuun taustalla.',
      'Läpsyssä läpsäysaika mitataan nyt ilman tauolla vietettyä aikaa. Aiemmin tauko kesken täsmäyksen saattoi kirjata lokiin mielettömän hitaan ajan.',
      'Asetuksista poistui Korttimäärät näkyvillä -kytkin. Se lupasi piilottaa nosto-, kaato- ja poistopakan koot, mutta yksikään peli ei lukenut sitä, eli pakkojen koot näkyivät aina. Lupaus peruttiin, ja pakkojen koot näkyvät kuten ennenkin.',
      'Bottien Taistelussa ruudun ylälaidassa ei enää lue "Sinun vuorosi", kun vuorossa on botti. Kehote näkyi Läpsyssä, Kasinossa, Kultakalassa ja Moskassa, vaikka katselutilassa kaikkia pelaajia pelaa kone. Kultakalassa korjaus koskee myös klikkauksia, sillä katselutilassa nosto- ja poistopakka reagoivat hiireen, vaikka niiden ei pitänyt.',
    ],
  },
  {
    date: '4.9.2026',
    items: [
      'Muutosloki merkitsee nyt kumoutuneet rivit. Kaksi vanhaa merkintää kertoi tason vaikuttavan vähän Ristiseiskassa, Kasinossa ja Paskahousussa. Ne näkyvät yhä, koska loki on historiaa, mutta himmennettyinä ja Kumottu-merkillä varustettuina.',
      'Asetusten Koneäly-osiosta on poistettu merkintä, joka kertoi tason vaikuttavan vähän Ristiseiskassa, Kasinossa ja Paskahousussa. Merkintä oli väärin. Mittarissamme oli vika, joka sekoitti pelaajan paikan ja tason keskenään ja sai nämä kolme peliä näyttämään tasaisemmilta kuin ne ovat. Mittasimme vian korjattuamme kaikki yhdeksän peliä uudelleen 13 500 pelin sarjoilla, ja tasoero on todellinen jokaisessa niistä. Kasino oli pahiten väärin. Siellä Mestari voittaa Oppipojan kolme kertaa neljästä, ei puolet kuten vanha luku väitti.',
      'Kasinossa vastustajien nimet pysyvät nyt samoina koko ottelun ajan. Aiemmin nimet arvottiin uudelleen jokaisen kierroksen alussa, joten sama pelaaja saattoi olla kierroksella eri niminen, vaikka hänen pisteensä seurasivat mukana.',
    ],
  },
  {
    date: '3.9.2026',
    items: [
      'Bottien Taistelu noudattaa nyt valitsemaasi koneälyn tasoa kaikissa peleissä. Kasinossa, Koputuksessa ja Seiskassa katselutila pelasi aiemmin aina Mestarin tasolla, vaikka aloitusnäytön teksti lupasi valitsemasi tason.',
      'Pelin omat kytkimet ja Asetukset puhuvat nyt samaa kieltä. Pelin äänikytkin ja lokin avaus muistetaan jatkossa. Asetuksista tehty muutos näkyy kesken pelin ilman uutta aloitusta.',
      'Bottien Taistelu näyttää kaikkien kortit kuten ennenkin. Se ei kuitenkaan enää jätä avoimia kortteja päälle sen jälkeen kun palaat tavalliseen peliin.',
      'Kasinon kolme toimintonappia kertovat taas syyn. Jätä, Rakenna ja Kaappaa jäivät aiemmin kokonaan reagoimatta juuri silloin kun niiden piti kertoa miksi toiminto ei onnistu, esimerkiksi kun kaappausmahdollisuuksia ei ollut. Vika oli koodissa toukokuusta asti.',
      'Bottien Taistelun tapahtumaloki ja kortit ovat nyt samassa hetkessä. Aiemmin lokirivi saattoi kertoa uudesta siirrosta samalla kun kortit näyttivät vielä edellisen tilanteen. Tämä koski kaikkia yhdeksää peliä.',
      'Kasinossa botin rivi rakennelman viemisestä, kähvelluksesta ja kaappauksesta ilmestyy lokiin vasta kun kortit liikkuvat. Ennen rivi tuli ennen korttien liikettä, vaikka se kertoo jo tapahtuneesta.',
    ],
  },
  {
    date: '22.8.2026',
    items: [
      'Vastustajien ensimmäinen nimiryhmä on nyt nimeltään Paikalliset. Nimet ryhmän sisällä ovat samat kuin ennen ja valintasi säilyy. Nimi vaihtui toista kertaa lyhyessä ajassa, koska Paikalliset kuvaa ryhmää paremmin ja kääntyy luontevasti jokaiselle kielelle.',
    ],
  },
  {
    date: '21.8.2026',
    items: [
      'Vastustajien nimiryhmistä ensimmäinen on nyt nimeltään Peliporukka. Ryhmän sisällä olevat nimet ovat samat kuin ennen, ja jos sinulla oli tämä ryhmä valittuna, valinta säilyy. Vaihdoimme nimen siksi, että ryhmän nimet ovat oikeiden ihmisten etunimiä, ja ryhmän vanha nimi kertoi heistä enemmän kuin heiltä on kysytty.',
    ],
  },
  {
    date: '20.8.2026',
    items: [
      'Moskan Mestari osaa nyt lyödä useamman samanarvoisen kortin kerralla, mutta vasta silloin kun nostopakka on tyhjä. Säännöt ovat sallineet sen alusta asti ja pelaaja on voinut tehdä niin, mutta botti löi aina vain yhden kortin. Pakan loputtua käsi ei enää täydenny, joten koko ryhmän lyöminen kerralla on silloin oikea siirto. Mittasimme muutoksen 400 pelin sarjalla eikä se muuttanut voitto-osuuksia, joten kyse on pelitavan uskottavuudesta eikä vaikeustason noususta. Kysy Mestalta kertoo saman perustelun kun tilanne osuu kohdalle.',
      {
        text: 'Paskahousun Koneäly-asetus kertoo nyt suoraan, että vaikeustason vaikutus jää tässä pelissä pieneksi. Mittasimme kaikki kolme tasoparia 400 pelin sarjoilla, ja voitto-osuudet olivat noin 54, 50 ja 49 prosenttia eli käytännössä kolikonheittoja. Botit pelaavat yhä eri tavoin ja tasovalitsin toimii, mutta ero ei muutu voitoiksi, joten emme lupaa sitä asetuksissa. Sama merkintä on ennestään Ristiseiskassa ja Kasinossa.',
        revoked: 'Kumottu 4.9.2026. Mittaus oli viallinen, ja merkintä on poistettu.',
      },
    ],
  },
  {
    date: '18.8.2026',
    items: [
      'Koputuksen tasatilanne ratkeaa nyt korttimäärällä: jos pisteet menevät tasan, voittaa se jolla on vähemmän pöytäkortteja. Sääntö on ollut peliohjeessa alusta asti, mutta sitä ei ollut koskaan toteutettu, joten samapisteiset jakoivat sijan. Käytännössä tämä palkitsee onnistuneesta lyönnistä ja rankaisee väärästä myös sijoituksessa eikä vain pisteissä.',
      'Kasinon korttienemmistö on nyt 3 pisteen arvoinen entisen yhden sijaan, eli kierroksesta jaetaan 11 pistettä tikkien lisäksi. Muutos palauttaa vakiosäännöt: kortteja kannattaa kerätä myös silloin kun ne eivät ole pistekortteja, ja korttienemmistöstä tulee tavallisin yksittäinen syy voittaa kierros. Muut pisteet ovat ennallaan (♦10 kaksi, ♠2 yksi, kukin ässä yksi, patojen enemmistö yksi).',
      'Ristiseiskan Mestari pidättelee porttikorttia (6 ja 8) nyt maakohtaisesti. Portti jää käteen lukoksi niin kauan kuin samassa maassa on enintään yksi kortti jota ei pääse pian pelaamaan, koska lukittu pöytä pakottaa passaamaan ja passatessa saa annettua juuri sen kortin panttina. Portti avataan vasta kun kaukaisia kortteja on siinä maassa kaksi tai enemmän, koska yhdellä pantilla ei pääse useasta eroon. Aiemmin Mestari katsoi koko kättä maasta riippumatta.',
      'Moskan botit siirtävät hyökkäyksen eteenpäin nyt samoilla säännöillä kuin sinä. Aiemmin botilla oli kaksi ylimääräistä rajoitusta: se ei siirtänyt kuin rajatun määrän kertoja peräkkäin, eikä se koskaan siirtänyt valttikortilla. Kumpikaan rajoitus ei koskenut ihmispelaajaa, joten sama tilanne salli sinulta siirron mutta esti botilta. Nyt sääntö on yksi ja sama, ja botit säästävät valttia vain silloin kun muutakin kelpaavaa korttia on. Samalla korjautui Mestarin neuvo, joka saattoi vaieta siirrosta joka oli sinulle sallittu.',
      'Kultakalan Mestari ottaa poistopakan pikkukortin herkemmin pelin kahdella viimeisellä kierroksella. Syy on se, ettei tuntemattomaksi jäänyttä paikkaa ehdi enää korjata: loppusuoralla kannattaa tyytyä pienempäänkin parannukseen. Oppipoika ja Kisälli pelaavat kuten ennenkin. Mittasimme muutoksen 400 pelin sarjoilla, eikä se muuttanut voimasuhteita, joten kyse on pelityylin johdonmukaisuudesta eikä vahvistuksesta.',
      'Mestarin neuvon perusteluja korjattiin kahdessa pelissä. Moskassa neuvo lupasi pienimmän voittavan kortin, vaikka Mestari säästää valtit puolustukseen ja kaataa mieluummin isollakin ei-valtilla. Koputuksessa neuvo lupasi varman pienennyksen summaan silloinkin kun se ohjasi vaihtamaan kortin tuntemattomaan paikkaan, jota pelaaja ei näe. Molemmissa neuvon siirto oli oikea, vain perustelu opetti väärää. Korjattu kaikkiin 23 kieleen.',
    ],
  },
  {
    date: '26.7.2026',
    items: [
      'Maijassa Oppipoika pelaa nyt selvästi aloittelijamaisemmin: se lyö pöytään vain yhden kortin kerrallaan, kun Kisälli ja Mestari lyövät koko maan yhdellä kertaa. Aiemmin kaikki kolme tasoa hyökkäsivät samalla tavalla, joten Kisälli ei käytännössä eronnut Oppipojasta. Mittasimme muutoksen 400 pelin sarjoilla: Kisälli voittaa Oppipojan nyt 68 prosentissa peleistä, kun aiemmin luku oli 51 eli sattuman tasolla.',
      'Moskan pöytäotsikko taipuu nyt oikein myös muilla kielillä kuin suomeksi. Yhden parin kohdalla luki esimerkiksi englanniksi "1 pairs" ja saksaksi "1 Paare". Suomen vastaava virhe korjattiin edellisessä julkaisussa, ja nyt sama korjaus on tehty kaikkiin 23 kieleen.',
    ],
  },
  {
    date: '25.7.2026',
    items: [
      'Suomenkieliset tekstit on viimeistelty läpi sovelluksen. Ajatusviiva on vaihdettu kaikkialla luontevampaan välimerkkiin: virkkeen sisällä pilkkuun, kaksoispisteeseen tai pisteeseen, ja otsikkoriveillä välipisteeseen. Näet muutoksen esimerkiksi pelinäkymän riveillä Pöytä · 3 korttia ja Pakka · 27 korttia sekä Sanaston ja Merkistön selityksissä. Sisältö ei muuttunut, vain kieliasu.',
      'Kaksi kirjoitusvirhettä korjattu: Merkistön Mökki-selitteessä luki "yhdellä siirolla", ja Moskan pöytäotsikko sanoi "1 paria" silloinkin kun pöydällä oli vain yksi pari.',
    ],
  },
  {
    date: '21.7.2026',
    items: [
      {
        text: 'Ristiseiskassa ja Kasinossa Koneälyn taso -asetus kertoo nyt suoraan, että näissä peleissä tason vaikutus lopputulokseen on pieni. Mittasimme bottien keskinäisiä otteluita 400 pelin sarjoilla, eivätkä tasot erottuneet toisistaan: jokainen tasopari voitti noin puolet peleistä. Ristiseiskassa kenelläkään ei ole etulyöntiasemaa eikä tietoa toisten korteista, joten pelissä on vaikea pelata pahasti väärin; Kasinossa taas jakotuuri ratkaisee kaappauspelin siinä määrin, että taito hukkuu siihen. Muissa peleissä tasoero on mitattu todelliseksi, joten merkintä näkyy vain näissä kahdessa.',
        revoked: 'Kumottu 4.9.2026. Mittaus oli viallinen, ja merkintä on poistettu.',
      },
      'Info-paneelin versionumero näyttää nyt oikean version. Aiemmin tuotannossa näkyi väärä, liian pieni numero (esimerkiksi 1.2.010), koska numero laskettiin julkaisupalvelimella tavalla joka ei nähnyt kuin pienen osan projektin historiasta. Numero on nyt kiinteä osa julkaisua, joten se on sama kaikkialla. Buildin päiväys ja kellonaika ovat olleet koko ajan oikein.',
      'Mestarin neuvo erottuu nyt selvemmin: osoitettu kortti saa sykkivän purppurakehän ja nousee hieman ylös, ja muut kortit himmenevät neuvon ajaksi. Aiemmin korostus oli vaisu ja osoitettu kortti saattoi hukkua käteen. Koskee kaikkia pelejä.',
      'Seiska ja Paskahousu: näkymä ei enää nytkähdä ylöspäin kesken pelin, kun joku pääsee korteistaan eroon. Aiemmin pelaajan korttirivi kutistui tyhjäksi sillä hetkellä kun hän lopetti, jolloin kaikki sen alapuolella oleva hyppäsi ylös. Nyt rivi säilyttää korkeutensa loppuun asti.',
      'Koputus, katselutila: kortit joiden arvon botti muistaa korostuvat nyt myös silloin kun seuraat bottien keskinäistä peliä. Aiemmin korostus näkyi vain tavallisessa pelissä, koska katselutila piirsi bottien kortit eri tavalla eikä korostusasetus yltänyt sinne.',
      'Paskahousu: viimeisimmän lyönnin ilmaisin näkyy nyt pinon vasemmassa alakulmassa kuten muissa peleissä. Aiemmin se vilahti pinon yläpuolella, koska ilmaisin oli sijoitettu pinoa ennen.',
      'Mestarin neuvo, kaksi lisäkorjausta hyökkäysneuvoihin: neuvo nimesi väärän perusteen sille minkä kortin se itse valitsi. Maijassa neuvo kehotti hyökkäämään maalla, jossa on eniten matalia kortteja, vaikka se valitsee sen maan jota sinulla on eniten. Moskassa neuvo kehotti aloittamaan pienimmillä ei-valteilla, vaikka se valitsee ensisijaisesti arvon, jota on jo eniten pelattu pois, jolloin vastustajilla on harvemmin sama arvo kädessä. Molemmissa peleissä ehdotettu siirto oli oikea, mutta perustelu opetti väärää strategiaa.',
      'Mestarin neuvo, kuusi tekstikorjausta: neuvo lupasi paikoin eri asian kuin mitä se todella suositteli. Maijassa neuvo kehotti säästämään valtit puolustukseen silloinkin kun se itse osoitti hyökkäämään niillä, joten valttihyökkäys sai oman neuvonsa. Moskassa neuvo kehotti säästämään kortteja myös silloin kun lyötäviä kortteja ei ollut lainkaan. Kultakalassa pakkovaihto esitettiin kannattavana valintana, vaikka vaihtoa ei voi pysäyttää poistopakasta noston jälkeen. Seiskassa neuvo väitti säästävänsä parisi myös silloin kun paria ei ollut; nyt perustelu näkyy vain kun pari on oikeasti pelattavissa ja jää lyömättä. Koputuksessa neuvo viittasi paikkanumeroon jota ruudulla ei näy, joten se osoittaa nyt korostettuun korttiin. Kasinossa neuvo lupasi kiireen laskematta varastamisriskiä; nyt riski lasketaan näkyvistä korteista ja neuvo kertoo erikseen, kun rakennelmaa ei voi enää viedä.',
    ],
  },
  {
    date: '20.7.2026',
    items: [
      'Seiska, sääntökorjaus ässän bonusvuoroon: kun tekoäly lyö bonusvuorollaan useamman saman arvoisen kortin kerralla, se pelaa nyt bonusmaan kortin ensin eli alimmaiseksi, jolloin ryhmän viimeinen kortti jää päällimmäiseksi ja määrää seuraavan maan. Aiemmin kortit lähtivät käden järjestyksessä, jolloin maa saattoi jäädä vaihtumatta ja seuraavan pelaajan siirrot menivät toisin kuin sääntö edellyttää. Ihmispelaajalta oikea järjestys on aina vaadittu, joten tekoäly noudattaa nyt samaa sääntöä.',
      'Seiska: kun tekoäly pelaa seiskan noston jälkeen, valittu maa kirjautuu taas tapahtumalokiin. Aiemmin rivi jäi näissä tilanteissa pois, jolloin lokista ei voinut lukea mihin maahan peli vaihtui.',
    ],
  },
  {
    date: '19.7.2026',
    items: [
      'Uusi ominaisuus kaikissa yhdeksässä pelissä: Kysy Mestarilta neuvoa. Omalla vuorolla voi painaa 🧙-nappia, jolloin Mestari-tason tekoäly kertoo mitä se pelaisi sinun tilanteessasi: ehdotettu kortti korostuu violetilla ja lyhyt perustelu näkyy kuplassa. Nyt mukana myös monivaiheiset pelit (Moska, Paskahousu, Kasino, Maija), joissa neuvo tunnistaa vaiheen: hyökkää, kaada, siirrä, lisää, rakenna tai jätä. Kasinossa korostuvat yhtä aikaa käsikortti, pöytäkohteet ja rakennelma. Neuvo käyttää vain samaa tietoa jonka itsekin näet, joten se on reilu oppimisen apu.',
    ],
  },
  {
    date: '17.7.2026',
    items: [
      'Tekoälyn vaikeustasoja hiottiin useissa peleissä (Kultakala, Koputus, Maija, Kasino, Läpsy). Oppipoika-taso pelaa nyt inhimillisemmin ja tekee uskottavampia aloittelijan virheitä, jolloin ero kokeneempaan vastustajaan tuntuu selkeämmältä. Aiemmin osa tasoerosta syntyi satunnaisesta hutiloinnista; nyt heikkoudet ja vahvuudet ovat johdonmukaisia pelitaitoja.',
      'Kultakalassa bottien korttirivi näkyy nyt tasaisesti: jokaisella kortilla on sama kehys.',
    ],
  },
  {
    date: '16.7.2026',
    items: [
      'Info-näytön Esittelyyn lisättiin "Muut pelit" -osio, joka linkittää saman tekijän muihin ilmaisiin peleihin (Itu ja Superjatsi). Näkyy vain suomenkielisessä versiossa, koska nämä pelit ovat toistaiseksi vain suomeksi.',
    ],
  },
  {
    date: '7.7.2026',
    items: [
      'Asetuksiin uusi "Kokeile ääniä" -osio (näkyy kun äänet ovat päällä): jokaisen pelitapahtuman äänen voi kuunnella etukäteen, ja äänet voi hiljentää yhdellä napilla suoraan samasta paikasta.',
      'Uusi ääniteema: Torvi & kantele. Asetuksista (Lisäasetukset → Äänet) löytyy nyt vaihtoehtoinen äänimaailma, jossa korttitoiminnot kuulostavat kanteleen näppäykseltä ja isot voitot torvifanfaarilta.',
      'Paskahousussa korjattu bugi: vaihtotarjous saattoi ehdottaa lyömään yhdessä kaksi kakkosta joiden arvo ei ollut sama (esim. musta ja punainen kakkonen).',
    ],
  },
  {
    date: '4.7.2026',
    items: [
      'Peliohjeet, säännöt ja viestit ovat nyt selkeämpiä ja lyhyempiä sekä suomeksi että englanniksi: mutkikkaita virkkeitä on suoristettu koko sovelluksesta.',
      'Kultakalan sääntöteksti täsmentyi: kenttäkortit oppii vain vaihtamalla niitä, ei katsomalla etukäteen.',
    ],
  },
  {
    date: '3.7.2026',
    items: [
      'Tauko toimii nyt luotettavasti kaikissa peleissä: kun pysäytät bottiottelun, tekoäly pysähtyy heti eikä ehdi tehdä siirtoa tauon aikana.',
    ],
  },
  {
    date: '28.6.2026',
    items: [
      'Jakolla on uusi sovelluskuvake: korttiviuhka pakan neljällä värillä. Jos olet lisännyt Jakon laitteesi aloitusnäytölle, kuvake ja avausruutu näyttävät nyt siistimmiltä ja yhtenäisiltä.',
    ],
  },
  {
    date: '24.6.2026',
    items: [
      'Saavutettavuusparannus: päävalikon Säännöt-painikkeen ja kielivalitsimen tekstit erottuvat nyt selkeämmin taustasta, ja kielivalitsin tunnistuu paremmin ruudunlukijalla.',
    ],
  },
  {
    date: '23.6.2026',
    items: [
      'Uusille pelaajille selkeämpi aloitus: suositellut pelit on merkitty ★-tähdellä, ja ennen ensimmäistä peliä valikko vinkkaa mistä kannattaa aloittaa.',
      'Jokaisen pelin säännöt löytyvät nyt selkeästä Säännöt-painikkeesta, ja samasta paikasta pääsee suoraan sanastoon.',
      'Asetuksiin lisätty Aloittelija/Kokenut-pikavalinta, joka säätää opastuksen kerralla sopivaksi; yksittäiset asetukset löytyvät nyt Lisäasetukset-kohdan takaa.',
      'Vastustajien nimiryhmän voi nyt valita suoraan pelin aloitusnäytöltä, pelaajamäärän vierestä.',
      'Jokaiseen peliin lisätty selkeä Sinun vuorosi -kehote, joka kertoo omalla vuorollasi mitä sinun on määrä tehdä.',
    ],
  },
  {
    date: '20.6.2026',
    items: [
      'Uusi 📊 Tilastot-näkymä (Info-valikosta): näet pelikohtaisesti montako kertaa olet pelannut ja voittanut, sijoitusjakaumasi sekä voitot eri vaikeustasoilla. Lisäksi yhteenveto kokeilluista peleistä, pelikerroista ja pelisessioista. Tilastot tallentuvat vain tähän selaimeen ja voit tyhjentää ne koska tahansa.',
      'Tilastonäkymä on käännetty kaikille 23 kielelle.',
    ],
  },
  {
    date: '19.6.2026',
    items: [
      'Asetukset muistetaan nyt: valitsemasi näkyvyysasetukset, koneälyn taso, vastustajien nimet sekä Paskahousun, Ristiseiskan ja Kasinon sääntövalinnat säilyvät seuraavallakin pelikerralla.',
      'Valikon yläpalkki on selkeämpi pienellä näytöllä: pelin nimi ja kielivalinta eivät enää mene päällekkäin.',
    ],
  },
  {
    date: '13.6.2026',
    items: [
      'Muilla kielillä pelien lempinimet on siistitty lapsiystävällisemmiksi. Suomenkieliset pelinimet pysyvät ennallaan.',
      'Versio 1.2 🎉 Muutosloki näkyy nyt omalla kielellä kaikilla 23 kielellä, myös kaikkein uusimmilla.',
      'Kolme uutta kieltä lisätty: tšekki, unkari ja romania (yhteensä 23 kieltä). Mukana tuttuja klassikoita: Seiska = Prší / Makaó / Septică, Maija = Černý Petr / Fekete Péter / Baba. Löytyvät kielivalikon "Testaamattomat"-ryhmästä: käännökset odottavat vielä natiivipuhujan tarkistusta.',
      'Jaa-napista aukeaa nyt QR-koodi: kaveri pääsee peliin skannaamalla sen puhelimella, ilman linkin näpyttelyä.',
    ],
  },
  {
    date: '12.6.2026',
    items: [
      'Kolme uutta kieltä lisätty: pohjoissaame, romani ja latina (yhteensä 20 kieltä). Ne löytyvät kielivalikon "Testaamattomat"-ryhmästä: käännökset odottavat vielä natiivipuhujan tarkistusta.',
    ],
  },
  {
    date: '11.6.2026',
    items: [
      'Muutosloki näkyy nyt omalla kielelläsi: koko historia on käännetty kaikille 17 kielelle.',
      'Uusi asetus: kaksivärinen korttipakka (♠ ja ♣ mustia, ♥ ja ♦ punaisia). Valinta muistetaan kuten kieli ja äänet.',
      'Uusi ohje Info-paneelissa: näin lisäät pelin aloitusnäytölle tai työpöydälle, peli avautuu kuin sovellus.',
      'Maijan ja Kasinon kortti-ikonit näkyvät nyt oikein kaikilla laitteilla.',
    ],
  },
  {
    date: '10.6.2026',
    items: [
      'Sovellus avautuu nyt selvästi nopeammin: kielet ja muutosloki haetaan vasta tarvittaessa, joten ensilataus keveni noin 70 %.',
      'Peli kulkee nyt mukana myös ilman verkkoa: kerran avatut pelit ja kielet toimivat offline-tilassa, vaikka mökillä ilman kenttää.',
    ],
  },
  {
    date: '9.6.2026',
    items: [
      'Esittelyteksti on nyt luettavissa kaikilla kielillä, ei vain suomeksi.',
      'Uusi Jaa-nappi valikossa: jaa pelin linkki kaverille yhdellä napautuksella.',
    ],
  },
  {
    date: '7.6.2026',
    items: [
      'Palautteen voi nyt antaa kahdella tavalla: arvioi kokoelma lomakkeella tai lähetä risut ja ruusut suoraan sähköpostilla, kumpi sinulle sopii.',
    ],
  },
  {
    date: '7.6.2026',
    items: [
      'Palaute uudistui: pelin sisäinen palautelomake, jossa voit antaa arvosanan ja kehitysehdotuksia. Löytyy Info-paneelin (ℹ) Esittely-osiosta.',
      'Voit halutessasi tukea peliä Ko-fissa: pieni tukilinkki palautteen vierestä. Ei mainoksia eikä pakkoa.',
      'Kieli- ja ääniasetukset muistetaan nyt käyntien välillä. Muut asetukset palautuvat oletuksiin kuten ennenkin.',
      'Uusi vastustajaryhmä Goa\'uld (Stargaten System Lordit). Onnen jumalat -ryhmä sai uusia jäseniä: Onnetar, Macuilxochitl ja Felicitas.',
      'Jokaisella vastustajaryhmällä on nyt pieni kuvaus, ja ensimmäisellä käynnillä vastustajiksi valitaan Meme-jengi.',
      'Esittelyteksti uudistui selkeämmäksi: kerromme nyt suoraan, ettei peli käytä evästeitä, tilejä, sähköpostia tai mainoksia, ja että vain kieli- ja ääniasetukset tallentuvat omaan selaimeesi.',
    ],
  },
  {
    date: '5.6.2026',
    items: [
      'Kaksi uutta kieltä lisää: portugali ja karjala, sovellus on nyt 17 kielellä. Karjala (varsinaiskarjala) on kokeellinen käännös, joten se löytyy kielivalikon "testaamattomat"-ryhmästä. Lisäksi kielivalitsin on siirretty ylös info- ja asetukset-nappien viereen, tiiviiksi lippuvalikoksi.',
    ],
  },
  {
    date: '5.6.2026',
    items: [
      'Kolme uutta kieltä: kreikka, puola ja viro, sovellus on nyt 15 kielellä. Kielivalinta on muuttunut siistiksi alasvetovalikoksi (pelilistan alla), jossa kielet on ryhmitelty: testatut (suomi natiivina ✓, muut "web"-varmistettuina) ja testaamattomat omassa ryhmässään. Puola sai vakiintuneet pelinimet (Seiska → Makao, Maija → Piotruś, Moska → Dureń), viro samoin (Maija → Must Peeter).',
    ],
  },
  {
    date: '4.6.2026',
    items: [
      'Kielivalinta siirretty Info-paneelista suoraan päävalikkoon (pelilistan alle). Kielet on ryhmitelty varmennustason mukaan: suomi on natiivi (✓), muut on merkitty "web" eli pelinimet on varmistettu verkkohaulla mutta ei vielä äidinkielisen tarkistamana. Korjattu myös pari pelinimeä (espanjaksi Ristiseiska → Cinquillo, islanniksi Seiska → Olsen Olsen, Paskahousu → Skítakall).',
    ],
  },
  {
    date: '4.6.2026',
    items: [
      'Valikon pelinimet kielikohtaisesti! Jokaisella kielellä pelin nimen alla näkyy nyt sen oman korttipelikulttuurin vakiintunut vastine: esim. Moska on saksaksi "Durak", ruotsiksi näkyy Paskahousu → "Skitgubbe", Seiska → "Mau-Mau", Kasino → "Cassino". Kun vakiintunutta nimeä ei ole, tilalla on lyhyt kuvaus kyseisellä kielellä. Suomeksi pelit pysyvät ilman alaotsikkoa.',
    ],
  },
  {
    date: '4.6.2026',
    items: [
      'Kymmenen uutta kieltä! Sovellus toimii nyt suomen ja englannin lisäksi myös ruotsiksi, norjaksi, tanskaksi, islanniksi, saksaksi, ranskaksi, espanjaksi, italiaksi, ukrainaksi ja venäjäksi: kaikkiaan 12 kielellä. Kieli tunnistetaan selaimesta, ja sen voi vaihtaa Info-paneelin lippuvalikosta. Valikot, pelien kuvaukset ja säännöt, sanasto sekä kaikki pelinaikaiset viestit ja vihjeet on käännetty.',
      'Pelien omat nimet (Moska, Seiska, Kasino…) pysyvät tuttuina kaikilla kielillä: kunkin kielen vakiintuneet vastineet hiotaan myöhemmin.',
    ],
  },
  {
    date: '3.6.2026',
    items: [
      'Valikko: englanninkielisessä tilassa pelin nimen alla näkyy nyt kansainvälinen vastine (esim. Kasino → "Classic Cassino", Moska → "a Finnish Durak variant", Paskahousu → "Finnish Palace variant"): tutut pelit on helpompi tunnistaa',
    ],
  },
  {
    date: '3.6.2026',
    items: [
      'Kielivalinta: sovellus on nyt kokonaan käytettävissä myös englanniksi: valikot, pelien kuvaukset ja säännöt, sanasto sekä pelinaikaiset tapahtumaviestit ja vihjeet. Kieli tunnistetaan selaimesta ja sen voi vaihtaa Info-paneelin FI | EN -napista',
      'Kasino: omalla vuorollasi eniten pisteitä kaappaava kortti siirtyy kätesi vasempaan reunaan: paras siirto on helpompi bongata',
      'Kasino: rakennelman tekemisestä kertova lokiviesti näyttää nyt myös käytetyt kortit (esim. "rakentaa rakennelman (5♣ + 4♦), arvo 9")',
      'Ristiseiska: kun kaadat pinon ja saat jatkaa, napin teksti on nyt selkeämpi "En jatka" (aiemmin "Lopeta")',
    ],
  },
  {
    date: '2.6.2026',
    items: [
      'Saavutettavuus: pelikortteja, nostopakkoja ja nappeja voi nyt käyttää myös näppäimistöllä (Tab-selaus, Enter tai väli pelaa) ja kohdistettu elementti saa selkeän kullanvärisen reunuksen: peliä voi pelata ilman hiirtä',
      'Saavutettavuus: ruudunlukija lukee nyt korttien nimet (esim. "pata 7") ja ilmoittaa pelin tapahtumat ääneen jokaisessa pelissä',
      'Saavutettavuus: jos laitteessa on "vähennä liikettä" -asetus käytössä, peli kunnioittaa sitä eikä toista animaatioita',
      'Nopeampi avautuminen: sovelluksen ensilataus kevennetty noin puoleen: kunkin pelin koodi haetaan vasta kun peli avataan',
    ],
  },
  {
    date: '1.6.2026',
    items: [
      'Oletusasetukset: äänet pois päältä ja tapahtumaloki auki oletuksena (myös puhelimen kokoisella näytöllä)',
      'Ohjevihjeet (esim. Seiskan "lyö ♠-maa tai 4") näytetään nyt aina: erillinen opetustila-kytkin poistettu',
      'Koputus: lisätty puuttuneet äänet: nosto, vaihto, kortin heitto, koputus, korttien paljastus ja voitto soivat nyt myös tekoälyn vuoroilla (peli oli aiemmin lähes mykkä)',
      'Seiska: korjattu bugi jossa "Lappu" jäi vaatimatta kun käsi oli kasvanut takaisin yhteen korttiin sakkokorttien tai ässärangaistuksen jälkeen: Lappu vaaditaan nyt aina yhteen korttiin tultaessa',
      'Ristiseiska: kun annat passaajalle panttikortin, valinta vahvistetaan nyt erillisellä "Anna"-napilla: ei enää vahinkolahjoituksia yhdellä klikkauksella. Satunnaispantin loki muotoiltu luettavammaksi',
      'Paskahousu: kuvakortin minimikynnykseen kaksi uutta vaihtoehtoa: "0" (kuvakortin saa minkä tahansa ei-erityiskortin päälle) ja "6"',
      'Läpsy: haasteviestit selkeytetty: "siirsi haasteen kortilla X" ja "haastaa kortilla X pelaajan Y" (vähemmän toistoa, selvempää kuka haastaa ketä)',
      'Sisäinen siivous: poistettu käyttämätön Momentti-keruu (kehittäjän palautetyökalu + localStorage) ja siihen liittynyt saavuttamaton Admin-näkymä kaikista peleistä, ei vaikutusta pelaamiseen',
    ],
  },
  {
    date: '1.6.2026',
    items: [
      'Sisäinen siivous: tekoälytasojen nimistö yhtenäistetty (poistettu vanhentunut "Yliluonnollinen"-jäänne koodista, joka oli jo sulautettu Mestari-tasoon) ja sen jättämää kuollutta koodia karsittu, ei muutoksia pelin toimintaan. Pelikohtaiset sääntödokumentit (Seiska, Paskahousu) ajantasaistettu vastaamaan kolmea tekoälytasoa',
    ],
  },
  {
    date: '1.6.2026',
    items: [
      'Seiska: kun et voi lyödä, on pakko nostaa pakasta (enintään 3): poistettu virheellinen "Lopeta vuoro" -nappi joka antoi passata kesken nostoja. Kolmannen noston jälkeen vuoro siirtyy yhä automaattisesti; nostetun pelattavan kortin saa silti jättää lyömättä ja nostaa lisää (ässä/maanvaihto taktiikkana)',
    ],
  },
  {
    date: '1.6.2026',
    items: [
      'Pakka näytetään nyt yhtenäisesti kaikissa peleissä: termi "PAKKA" ja korttimäärä Pöydän yhteydessä (Koputuksen ja Kultakalan "NOSTOPAKKA" → "PAKKA"; Kultakala näyttää nyt myös "TYHJÄ!"-tilan)',
      'Viimeisin siirto -merkki kelluu nyt pöydän päällä eikä varaa omaa riviään: tiiviimpi näkymä, etenkin puhelimella',
      'Sisäinen siivous: Pöytä- ja pakkanäkymät jaettu yhteisiksi komponenteiksi; poistettu päällekkäistä koodia ja kaksi eri "pakka ehtyi" -animaatiota yhdistetty yhdeksi',
    ],
  },
  {
    date: '1.6.2026',
    items: [
      'Paskahousu: poistumisviestit eritelty sijoituksen mukaan (voitto 🏆 / poistui pelistä 👏 / jäi Paskahousuksi 💩), ei enää useaa "vei voiton"',
      'Paskahousu: korjattu bugi jossa vastustaja pelasi 10/A:n tyhjälle ja vaihtoi sen pienempään korttiin, mutta seuraava pelaaja menetti silti vuoronsa',
    ],
  },
  {
    date: '31.5.2026',
    items: [
      'Bottien Taistelu käynnistää nyt valitun pelaajamäärän verran botteja kaikissa peleissä (ei enää aina 4); napin teksti seuraa valintaa ("3 bottia")',
    ],
  },
  {
    date: '31.5.2026',
    items: [
      'Ristiseiska, Moska, Maija, Kultakala ja Paskahousu: vastustajien kortit pienennetty Seiskan kokoon (xsmall): mahtuvat ruudulle paremmin puhelimella, etenkin Bottien Taistelu -tilassa',
    ],
  },
  {
    date: '31.5.2026',
    items: [
      'Ristiseiska: uusi sääntövalinta aloitusnäytöllä: panttikortti "Valittu" (vakio: edellinen pelaaja valitsee kortin) tai "Satunnainen" (kortti arvotaan antajan kädestä)',
      'Paskahousu: "kovat kakkoset" -napissa ♠2 ♣2 nyt maaväreissä (musta pata, vihreä risti): selkeämpää mitä vakiosääntö tarkoittaa',
      'Valikko: Maijan ikoni nyt selkeä Q♠-pikkukortti ja Kasino kultakolikko 🪙 (entiset tummat korttiglyyfit näkyivät huonosti)',
      'Kasino: tekoälyn jättöriskin arvio huomioi nyt myös ♠2- ja ♦10-kaappaukset (sisäinen viilaus)',
    ],
  },
  {
    date: '31.5.2026',
    items: [
      'Valikko: Info eriytetty omaksi paneeliksi (ℹ-nappi rattaan vieressä): Asetukset sisältää enää muutettavat arvot, Info luettavat tekstit (Esittely, Sanasto & Merkistö, Muutosloki, Tulossa)',
      'Pelikohtaiset sääntövalinnat aloitusnäyttöön (pelaajamäärän viereen)',
      'Paskahousu: käsikoko 5/6 · kovat kakkoset: napit "Kaikki" (kaikki 2 = 15) tai "♠2 ♣2" (vakio: vain mustat kakkoset kovia, ♥2/♦2 tavalliset) · kuvakortin minimikynnys 7/8/9',
      'Kasino: salli erikoisrakennelmat arvoille 14-16 (A = 14, ♠2 = 15, ♦10 = 16)',
    ],
  },
  {
    date: '30.5.2026',
    items: [
      'Moska: loppupelin loki yhtenäistetty Maijan tyyliin: "X poistui pelistä 👏" ja "X hävisi." (poistettu kömpelö verbitaivutus)',
    ],
  },
  {
    date: '30.5.2026',
    items: [
      'Versio 0.3: Bottien Taistelu -kokonaisuus valmis 🎉',
      'Tekoäly: Maija pelaa nyt Maija-kortin (♠Q) pois patojen mukana; Seiska osaa voittaa ässä-bonusketjulla (ässä ensin, nostettu kortti perään)',
      'Kasino (Bottien Taistelu): rakennelman omistajan nimi näkyy katselutilassa (ei enää "oma"); kierrosten välissä katsoja etenee "Seuraava peli →" -napilla',
      'Koputus (Bottien Taistelu): aikomus-kortti näkyy nyt kokonaan',
    ],
  },
  {
    date: '30.5.2026',
    items: [
      'Pelaajamäärä valitaan vain pelin aloitusnäytöllä (poistettu päällekkäinen säädin Asetuksista)',
      'Katselutila-palkki (tahtisäädin) nyt kaikissa 9 pelissä: myös Läpsy, Ristiseiska ja Paskahousu',
      'Vuoroviesti yhtenäistetty: "Vuorossa X." kaikissa vuoropohjaisissa peleissä',
      'Tapahtumaviestit yhtenäistetty kolmanteen persoonaan (pohjaa kieliversioinnille)',
      'Ristiseiska: pelatun kortin vaikutus näkyy lokissa (esim. "avaa maan", "alapino ei avaudu vielä")',
      'Bottien Taistelu: korjattu kohtia joissa bottia puhuteltiin pelaajana',
      'Seiska: Bottien Taistelu -rivin korkeus: aikomus-kortti ei enää leikkaudu',
      'Sisäinen siivous: Moskasta poistettu vähän käytetty Momentti-tallennus, korjattu kirjoitusasu',
    ],
  },
  {
    date: '29.5.2026',
    items: [
      'Katselutila-palkki yhtenäistetty: kaikissa peleissä sama tahtisäädin (Seiskan +/- napit korvattu liukusäätimellä)',
      'Sisäinen siivous: kuollut koodi poistettu, korttipakan luonti ja katselutila-palkki jaettu yhteisiksi moduuleiksi',
      'Strategiatippi-tila (teachMode) poistettu kokonaan',
    ],
  },
  {
    date: '29.5.2026',
    items: [
      'Bottien Taistelu: AI-taso seuraa Asetuksista valittua tasoa (Oppipoika/Kisälli/Mestari)',
      'Bottien Taistelu -nappi näyttää valitun tason dynaamisesti',
    ],
  },
  {
    date: '29.5.2026',
    items: [
      'Koneälyn tasot nimetty uudelleen: Oppipoika · Kisälli · Mestari',
      'Asetukset: kaikki osiot suljettu oletuksena, avautuvat napautuksella',
      'Asetukset: Muutosloki ja Tulossa -osiot lisätty',
      '/deploy-komento päivittää Muutoslokin automaattisesti',
    ],
  },
  {
    date: '28.5.2026',
    items: [
      'Asetukset: "Näytä kaikki kortit" ja muistipeliasetus piilotettu Bottien Taistelu -tilassa',
      '"Bottien Taistelu" -nappi näyttää "Mestari": kaikki 9 peliä',
      'Debug-näkymän nappi nimetty "Avoimet kortit": kaikki 9 peliä',
      'Replay: väritetyt korttimerkit renderöityvät lokissa oikein',
      'Seiska: katselutila-palkki ja AI-ässäbonus-bugit korjattu',
    ],
  },
  {
    date: '27.5.2026',
    items: [
      'Bottien Taistelu: tapahtumaloki ja pelaajatilat näkyvät pelin aikana',
      'Kultakala: allBots: pelaaja 0 ei enää näy muiden bottien joukossa',
    ],
  },
  {
    date: '26.5.2026',
    items: [
      'Bottien Taistelu: askelpalautus: selaa jokaista siirtoa taaksepäin',
      'AllBots-parannukset: vuoroviestit, pakkasekoitus, AI-maanvaihto',
      'AI-tasot 3 kpl: Oppipoika · Kisälli · Mestari',
    ],
  },
  {
    date: '25.5.2026',
    items: [
      'Paskahousu: AI-inferenssi, äkkikuolema, parannettuja viestejä',
      'AllBots-katselutila: pelattavat kortit korostettu, järjestys yhtenäistetty',
    ],
  },
];
