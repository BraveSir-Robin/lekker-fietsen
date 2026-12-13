// ============================================================
//  DE ROUTES – hier voeg je filmpjes toe of haal je ze weg.
//  Per filmpje: een naam, een korte zin, de YouTube-link en een
//  introductie (info) die op het startscherm staat.
//  De foto op de tegel wordt automatisch van YouTube gehaald.
//  Kies lange, doorlopende ritten gefilmd vanaf de fiets.
//  Elk filmpje start na 20 seconden (intro overslaan). Anders: zet
//  bijvoorbeeld  start: 60  erbij (in seconden).
// ============================================================
const ROUTES = [
  {
    groep: "Nederland",
    ritten: [
      { naam: "Langs de IJssel", zin: "Van Deventer naar Zwolle en terug", link: "https://www.youtube.com/watch?v=u7RNURzAi_A",
        info: "Een rondje langs de IJssel: van de Hanzestad Deventer stroomafwaarts naar Zwolle en weer terug. Onderweg uiterwaarden, dijken, boerderijen en typisch Overijssels rivierlandschap." },
      { naam: "Giethoorn", zin: "Langs grachtjes en bruggetjes", link: "https://www.youtube.com/watch?v=U5KkfNEK7A8",
        info: "Giethoorn, het 'Venetië van het Noorden'. Je fietst langs smalle vaarten, rieten daken en de vele houten bruggetjes van dit bijzondere dorp in de kop van Overijssel." },
      { naam: "Molens van Kinderdijk", zin: "Door de polder naar de molens", link: "https://www.youtube.com/watch?v=y1dUs4xiNBg",
        info: "Door de polder, onder zeeniveau, naar de molens van Kinderdijk. De negentien molens uit de achttiende eeuw staan op de Werelderfgoedlijst en pompten vroeger het water uit de Alblasserwaard." },
      { naam: "Langs de Vecht", zin: "Van Loenen naar Utrecht", link: "https://www.youtube.com/watch?v=34H2Ko2L_BE",
        info: "Een rit op een zonnige lenteavond langs de Utrechtse Vecht: van het dorp Loenen aan de Vecht via de oude buitenplaatsen en landhuizen naar de Domtoren in Utrecht." },
      { naam: "Langs de Vecht naar Breukelen", zin: "Van Utrecht via Maarssen naar Breukelen", link: "https://www.youtube.com/watch?v=dT7WBhcvKjE",
        info: "Vanaf de Weerdsluis in Utrecht langs de Vecht, door Oud-Zuilen en Maarssen naar Breukelen, het dorp waar New York zijn wijk Brooklyn naar vernoemde. Ongeveer 14 kilometer." },
      { naam: "Rondje Posbank", zin: "Door de bossen van de Veluwezoom", link: "https://www.youtube.com/watch?v=WJEOsxipBWo",
        info: "Het Rondje Posbank door Nationaal Park Veluwezoom bij Rheden. Bossen, heide en een flinke klim naar het bekende uitzichtpunt over de IJsselvallei." },
      { naam: "Heuvels van Zuid-Limburg", zin: "Over de Limburgse heuvels naar het Drielandenpunt", link: "https://www.youtube.com/watch?v=Oix_GcbbLsQ",
        info: "Een rondje door de heuvels van Zuid-Limburg, een stuk van het parcours van de Amstel Gold Race. Het eindigt bij het hoogste punt van Nederland, bij het Drielandenpunt in Vaals. Dit is een wielrenrit, dus wat sneller." },
    ],
  },
  {
    groep: "Buitenland",
    ritten: [
      { naam: "Achensee, Oostenrijk", zin: "Langs een blauw bergmeer", link: "https://www.youtube.com/watch?v=Pzx9hk1UT1Y",
        info: "Een rustige rit langs het turquoise water van de Achensee in Tirol, het grootste meer van Oostenrijk, met de bergen er pal naast." },
      { naam: "Allgäu, Duitsland", zin: "Meren en bergen in Beieren", link: "https://www.youtube.com/watch?v=v30uG7yFf4g",
        info: "Een rit door de Allgäu in Zuid-Duitsland, langs meren, riviertjes, groene weiden en met de Alpen aan de horizon." },
      { naam: "Lago di Tenno, Italië", zin: "Naar een kasteel en een bergmeer", link: "https://www.youtube.com/watch?v=RvDXaVAROyI",
        info: "Een lenterit boven het Gardameer in Noord-Italië: langs het middeleeuwse kasteel van Tenno naar het helderblauwe Lago di Tenno." },
      { naam: "Toscane, Italië", zin: "Van Florence de heuvels in", link: "https://www.youtube.com/watch?v=EZ1VAobIc2I",
        info: "Vanuit Florence, de stad van de Dom en de kunst, de glooiende heuvels van Toscane in, langs olijfbomen, cipressen en wijngaarden." },
      { naam: "Noorwegen", zin: "Langs een Noorse rivier", link: "https://www.youtube.com/watch?v=Dgt8tZSoQKw",
        info: "Een rit langs een Noorse rivier door een groen dal tussen de bergen." },
    ],
  },
  {
    groep: "Steden",
    ritten: [
      { naam: "Amsterdam", zin: "Langs de grachten in de zomer", link: "https://www.youtube.com/watch?v=kLskpoOz_W8",
        info: "Een zomerse fietstocht door het centrum van Amsterdam, langs de grachten, bruggetjes en grachtenpanden." },
    ],
  },
  {
    groep: "Mountainbike (sneller en hobbelig)",
    ritten: [
      { naam: "Bossen bij Sibculo", zin: "Door het bos rond Sibculo en Kloosterhaar", link: "https://www.youtube.com/watch?v=KW_DRu-3gXU",
        info: "De groene mountainbikeroute bij Sibculo: ongeveer 28 kilometer door de bossen en het veengebied rond Sibculo en Kloosterhaar." },
      { naam: "Rondom Wierden", zin: "Door de bossen en het Lageveld", link: "https://www.youtube.com/watch?v=u9Aam5Mi5LQ",
        info: "De mountainbikeroute rond Wierden, ongeveer 36 kilometer, door de bossen en over het Lageveld." },
    ],
  },
];
