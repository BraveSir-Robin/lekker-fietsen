// ============================================================
//  DE ROUTES – hier voeg je filmpjes toe of haal je ze weg.
//  Per filmpje: een naam, een korte zin en de YouTube-link.
//  De foto op de tegel wordt automatisch van YouTube gehaald.
//  Kies lange, doorlopende ritten gefilmd vanaf de fiets.
// ============================================================
const ROUTES = [
  {
    groep: "Nederland",
    ritten: [
      { naam: "Langs de IJssel", zin: "Van Deventer naar Zwolle en terug", link: "https://www.youtube.com/watch?v=u7RNURzAi_A" },
      { naam: "Giethoorn", zin: "Langs grachtjes en bruggetjes", link: "https://www.youtube.com/watch?v=U5KkfNEK7A8" },
      { naam: "Molens van Kinderdijk", zin: "Door de polder naar de molens", link: "https://www.youtube.com/watch?v=y1dUs4xiNBg" },
      { naam: "Langs de Vecht", zin: "Van Loenen naar Utrecht", link: "https://www.youtube.com/watch?v=34H2Ko2L_BE" },
      { naam: "Langs de Vecht naar Breukelen", zin: "Van Utrecht via Maarssen naar Breukelen", link: "https://www.youtube.com/watch?v=dT7WBhcvKjE" },
      { naam: "Rondje Posbank", zin: "Door de bossen van de Veluwezoom", link: "https://www.youtube.com/watch?v=WJEOsxipBWo" },
      { naam: "Heuvels van Zuid-Limburg", zin: "Over de Limburgse heuvels naar het Drielandenpunt", link: "https://www.youtube.com/watch?v=Oix_GcbbLsQ" },
    ],
  },
  {
    groep: "Buitenland",
    ritten: [
      { naam: "Achensee, Oostenrijk", zin: "Langs een blauw bergmeer", link: "https://www.youtube.com/watch?v=Pzx9hk1UT1Y" },
      { naam: "Allgäu, Duitsland", zin: "Meren en bergen in Beieren", link: "https://www.youtube.com/watch?v=v30uG7yFf4g" },
      { naam: "Lago di Tenno, Italië", zin: "Naar een kasteel en een bergmeer", link: "https://www.youtube.com/watch?v=RvDXaVAROyI" },
      { naam: "Toscane, Italië", zin: "Van Florence de heuvels in", link: "https://www.youtube.com/watch?v=EZ1VAobIc2I" },
      { naam: "Noorwegen", zin: "Langs een Noorse rivier", link: "https://www.youtube.com/watch?v=Dgt8tZSoQKw" },
    ],
  },
  {
    groep: "Steden",
    ritten: [
      { naam: "Amsterdam", zin: "Langs de grachten in de zomer", link: "https://www.youtube.com/watch?v=kLskpoOz_W8" },
      { naam: "Stavanger, Noorwegen", zin: "Door een Noorse havenstad", link: "https://www.youtube.com/watch?v=8FaBAopGLpY" },
    ],
  },
  {
    groep: "Mountainbike (sneller en hobbelig)",
    ritten: [
      { naam: "Bossen bij Sibculo", zin: "Door het bos rond Sibculo en Kloosterhaar", link: "https://www.youtube.com/watch?v=KW_DRu-3gXU" },
      { naam: "Rondom Wierden", zin: "Door de bossen en het Lageveld", link: "https://www.youtube.com/watch?v=u9Aam5Mi5LQ" },
    ],
  },
];
