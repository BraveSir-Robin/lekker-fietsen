// ============================================================
//  AANMOEDIGINGEN – de familie die Jan onderweg aanmoedigt.
//  Namen toevoegen of weghalen kan hier gewoon.
//  Maria noemt hem Jan, de kinderen zeggen pa, de kleinkinderen opa.
// ============================================================
const FAMILIE = {
  vrouw: "Maria",
  kinderen: ["Ernesto", "Marius", "Christian"],
  kleinkinderen: ["Esmee", "Mart", "Sara", "Mees", "Roos", "Lana", "Abel"],
};

// Zinnetjes onder de aanmoediging. {kind} = een van de kinderen,
// {kk} en {kk2} = twee verschillende kleinkinderen, {vrouw} = Maria.
const ZINNETJES = [
  "{vrouw} is trots op je, Jan.",
  "{vrouw} zet vast de koffie al klaar ☕",
  "“Zo pa, sterk bezig!” – {kind}",
  "{kind} is trots op je.",
  "“Hup pa, hup!” – {kind}",
  "“Hup opa, hup!” – {kk}",
  "{kk} en {kk2} duimen voor je 🤞",
  "“Wat fiets jij goed, opa!” – {kk}",
  "{kk} zwaait naar je 👋",
  "“Opa is de beste!” – {kk}",
];

// Als het doel gehaald is
const FEESTZINNETJES = [
  "{kk} en {kk2} klappen voor je! 👏",
  "{vrouw} is trots op je, Jan.",
  "“Top gedaan, pa!” – {kind}",
  "“Super, opa!” – {kk}",
];

// Bij het begin van elke rit, van een kleinkind: [kop, zinnetje].
// {doel} wordt bijvoorbeeld "15 minuten" (of "de hele rit").
const STARTZINNETJES = [
  ["“Zet 'm op, opa!”", "{doel}, je kunt het! – {kk}"],
  ["“Hup opa, daar ga je!”", "Wij duimen voor je! – {kk} en {kk2}"],
  ["“Goeie reis, opa!”", "{doel}, dat kun jij best! – {kk}"],
  ["“Zet 'm op, opa!”", "We zijn trots op je! – {kk} en {kk2}"],
];
