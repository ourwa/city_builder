const CARDS = {
 
  //GRUNNMUR (G1–G10)
 
  G1: {
    zone: 'G', color: 'green', topic: 'Variabler',
    code: `let navn = "Ali";\nconsole.log(navn);`,
    question: 'Hva skrives ut i konsollen?',
    type: 'mcq',
    options: ['Ali', 'navn', 'undefined', '"Ali"'],
    correct: 0,
    hint: 'let lagrer en verdi. console.log() skriver ut verdien, ikke variabelnavnet.',
    fagstoff: 'let lager en variabel som kan endres. const lager en variabel som ikke kan endres. var er gammel stil — unngå den. Variabler lagrer data slik at vi kan bruke den igjen.',
    building: { icon: '🏠', name: 'Hus', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser et <strong>hus</strong> på brettet i <strong>Zone 1</strong>!' }
  },
  G2: {
    zone: 'G', color: 'green', topic: 'Datatyper',
    code: `let x = 42;\nconsole.log(typeof x);`,
    question: 'Hva skriver typeof ut?',
    type: 'mcq',
    options: ['number', 'string', '42', 'integer'],
    correct: 0,
    hint: 'typeof returnerer typen som tekst. 42 er et tall.',
    fagstoff: 'JavaScript har disse primærtypene: string (tekst), number (tall), boolean (true/false), undefined, null, og object. typeof er et nyttig verktøy for å sjekke type.',
    building: { icon: '🛤️', name: 'Vei', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser en <strong>vei</strong> på brettet i <strong>Zone 1</strong>!' }
  },
  G3: {
    zone: 'G', color: 'green', topic: 'String',
    code: `let fornavn = "Sara";\nlet etternavn = "Ali";\nconsole.log(fornavn + " " + etternavn);`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['Sara Ali', 'SaraAli', 'fornavn etternavn', 'undefined'],
    correct: 0,
    hint: '+ mellom to strenger slår dem sammen. Mellomrom er også en streng.',
    fagstoff: 'Sammenslåing av strenger kalles konkatenering. Du kan også bruke template literals: `${fornavn} ${etternavn}` — mye ryddigere!',
    building: { icon: '🏫', name: 'Skole', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser en <strong>skole</strong> på brettet i <strong>Zone 1</strong>!' }
  },
  G4: {
    zone: 'G', color: 'green', topic: 'Boolean',
    code: `let er_student = true;\nconsole.log(typeof er_student);`,
    question: 'Hva returnerer typeof her?',
    type: 'mcq',
    options: ['boolean', 'true', 'string', 'number'],
    correct: 0,
    hint: 'true og false er av type boolean.',
    fagstoff: 'Boolean brukes til ja/nei-verdier. Brukes mye i if-setninger og logikk. true = sant, false = usant.',
    building: { icon: '🌉', name: 'Bro', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser en <strong>bro</strong> på brettet i <strong>Zone 1</strong>!' }
  },
  G5: {
    zone: 'G', color: 'green', topic: 'const vs let',
    code: `const PI = 3.14;\nPI = 3;`,
    question: 'Hva skjer når denne koden kjøres?',
    type: 'mcq',
    options: ['Feilmelding (TypeError)', 'PI blir 3', 'Ingenting skjer', 'PI blir undefined'],
    correct: 0,
    hint: 'const kan ikke tilordnes ny verdi etter at den er satt.',
    fagstoff: 'const betyr konstant — verdien kan ikke endres. Bruk const som standard, og bytt til let kun hvis du vet at verdien må endres.',
    building: { icon: '🏠', name: 'Hus', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser et <strong>hus</strong> på brettet i <strong>Zone 1</strong>!' }
  },
  G6: {
    zone: 'G', color: 'green', topic: 'Aritmetikk',
    code: `let a = 10;\nlet b = 3;\nconsole.log(a % b);`,
    question: 'Hva skrives ut? (% er modulo)',
    type: 'mcq',
    options: ['1', '3', '0', '3.33'],
    correct: 0,
    hint: 'Modulo gir resten etter divisjon. 10 delt på 3 = 3 rest 1.',
    fagstoff: 'Modulo (%) er nyttig for å sjekke om et tall er partall (x % 2 === 0) eller for å lage sykliske mønster.',
    building: { icon: '🛤️', name: 'Vei', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser en <strong>vei</strong> på brettet i <strong>Zone 1</strong>!' }
  },
  G7: {
    zone: 'G', color: 'green', topic: 'console.log',
    code: `console.log("Hei");\nconsole.log(2 + 2);\nconsole.log(true);`,
    question: 'I hvilken rekkefølge skrives disse ut?',
    type: 'mcq',
    options: ['"Hei", 4, true', '4, "Hei", true', 'true, 4, "Hei"', 'Alt på én linje'],
    correct: 0,
    hint: 'JavaScript kjører kode linje for linje, fra topp til bunn.',
    fagstoff: 'JavaScript er et synkront, sekvensielt språk. Koden kjøres linje for linje i rekkefølge. console.log() er ditt viktigste verktøy for debugging.',
    building: { icon: '🏡', name: 'Bolig', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser en <strong>bolig</strong> på brettet i <strong>Zone 1</strong>!' }
  },
  G8: {
    zone: 'G', color: 'green', topic: 'Undefined',
    code: `let x;\nconsole.log(x);`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['undefined', 'null', '0', 'Feilmelding'],
    correct: 0,
    hint: 'En variabel som er deklarert men ikke gitt en verdi er automatisk undefined.',
    fagstoff: 'undefined betyr "variabelen finnes men har ingen verdi". null betyr "med vilje ingen verdi". De er like men ikke identiske: undefined == null (sant), undefined === null (usant).',
    building: { icon: '🏫', name: 'Skole', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser en <strong>skole</strong> på brettet i <strong>Zone 1</strong>!' }
  },
  G9: {
    zone: 'G', color: 'green', topic: 'String lengde',
    code: `let ord = "programmering";\nconsole.log(ord.length);`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['13', '12', '14', 'undefined'],
    correct: 0,
    hint: 'Tell bokstavene i "programmering": p-r-o-g-r-a-m-m-e-r-i-n-g',
    fagstoff: '.length er en egenskap (property) på strenger. Den gir antall tegn inkludert mellomrom. Nyttig for å validere input, f.eks. sjekke om et passord er langt nok.',
    building: { icon: '🌉', name: 'Bro', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser en <strong>bro</strong> på brettet i <strong>Zone 1</strong>!' }
  },
  G10: {
    zone: 'G', color: 'green', topic: 'Sammenligning',
    code: `console.log(5 == "5");\nconsole.log(5 === "5");`,
    question: 'Hva skrives ut på linje 1 og linje 2?',
    type: 'mcq',
    options: ['true, false', 'false, false', 'true, true', 'false, true'],
    correct: 0,
    hint: '== sammenligner verdi (løs). === sammenligner verdi OG type (streng).',
    fagstoff: 'Bruk alltid === i JavaScript! == gjør automatisk typekonvertering som kan gi uventede resultater. === krever at både verdi og type er identisk.',
    building: { icon: '🏠', name: 'Hus', zone: 'Zone 1 — Grunnmur', instruction: 'Plasser et <strong>hus</strong> på brettet i <strong>Zone 1</strong>!' }
  },


  //CAMPUS (C1–C10)

  C1: {
    zone: 'C', color: 'yellow', topic: 'if / else',
    code: `let poeng = 72;\n\nif (poeng >= 90) {\n  console.log("A");\n} else if (poeng >= 70) {\n  console.log("B");\n} else {\n  console.log("C");\n}`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['B', 'A', 'C', 'undefined'],
    correct: 0,
    hint: '72 er ikke >= 90, men er >= 70.',
    fagstoff: 'if/else if/else lar oss ta beslutninger basert på betingelser. JavaScript sjekker betingelsene i rekkefølge og stopper ved første som er sann.',
    building: { icon: '🏛️', name: 'Universitet', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>universitet</strong> på brettet i <strong>Zone 2</strong>!' }
  },
  C2: {
    zone: 'C', color: 'yellow', topic: 'for-løkke',
    code: `for (let i = 1; i <= 4; i++) {\n  console.log(i);\n}`,
    question: 'Hva skrives ut? (velg riktig sekvens)',
    type: 'mcq',
    options: ['1, 2, 3, 4', '0, 1, 2, 3', '1, 2, 3, 4, 5', '0, 1, 2, 3, 4'],
    correct: 0,
    hint: 'i starter på 1, ikke 0. Løkken stopper når i > 4.',
    fagstoff: 'for-løkke: (startverdi; betingelse; oppdatering). Brukes når du vet nøyaktig hvor mange ganger du vil gjenta noe. i++ er kortform for i = i + 1.',
    building: { icon: '🔬', name: 'Laboratorium', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>laboratorium</strong> på brettet i <strong>Zone 2</strong>!' }
  },
  C3: {
    zone: 'C', color: 'yellow', topic: 'Funksjoner',
    code: `function hilsen(navn) {\n  return "Hei, " + navn + "!";\n}\n\nconsole.log(hilsen("Marius"));`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['Hei, Marius!', 'hilsen(Marius)', 'Hei, navn!', 'undefined'],
    correct: 0,
    hint: 'Parameteren navn får verdien "Marius" når funksjonen kalles.',
    fagstoff: 'Funksjoner er gjenbrukbar kode. De kan ta inn parametere og returnere verdier. return sender verdien tilbake til stedet funksjonen ble kalt.',
    building: { icon: '📚', name: 'Kunnskapsbygg', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>kunnskapsbygg</strong> på brettet i <strong>Zone 2</strong>!' }
  },
  C4: {
    zone: 'C', color: 'yellow', topic: 'Arrays',
    code: `let farger = ["rød", "grønn", "blå"];\nconsole.log(farger[1]);`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['grønn', 'rød', 'blå', 'undefined'],
    correct: 0,
    hint: 'Arrays starter på indeks 0. Indeks 1 = andre element.',
    fagstoff: 'Arrays lagrer lister av verdier. Indeksering starter på 0. farger[0] = "rød", farger[1] = "grønn", farger[2] = "blå".',
    building: { icon: '🏛️', name: 'Universitet', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>universitet</strong> på brettet i <strong>Zone 2</strong>!' }
  },
  C5: {
    zone: 'C', color: 'yellow', topic: 'while-løkke',
    code: `let i = 0;\nwhile (i < 3) {\n  console.log(i);\n  i++;\n}`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['0, 1, 2', '1, 2, 3', '0, 1, 2, 3', '1, 2'],
    correct: 0,
    hint: 'Løkken stopper når i ikke lenger er < 3, altså når i = 3.',
    fagstoff: 'while-løkke kjøres så lenge betingelsen er sann. Bruk den når du ikke vet på forhånd hvor mange ganger du skal gjenta. Husk å oppdatere variabelen, ellers får du en uendelig løkke!',
    building: { icon: '🔬', name: 'Laboratorium', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>laboratorium</strong> på brettet i <strong>Zone 2</strong>!' }
  },
  C6: {
    zone: 'C', color: 'yellow', topic: 'Array .push()',
    code: `let tall = [1, 2, 3];\ntall.push(4);\nconsole.log(tall.length);`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['4', '3', '5', '[1,2,3,4]'],
    correct: 0,
    hint: '.push() legger til et element på slutten av arrayen. Hva er lengden nå?',
    fagstoff: '.push() legger til i slutten. .pop() fjerner fra slutten. .unshift() legger til i starten. .shift() fjerner fra starten. Disse er de viktigste array-metodene.',
    building: { icon: '📚', name: 'Kunnskapsbygg', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>kunnskapsbygg</strong> på brettet i <strong>Zone 2</strong>!' }
  },
  C7: {
    zone: 'C', color: 'yellow', topic: 'Objekter',
    code: `let student = {\n  navn: "Lena",\n  alder: 22,\n  aktiv: true\n};\nconsole.log(student.navn);`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['Lena', 'student.navn', '22', 'undefined'],
    correct: 0,
    hint: 'Punkt-notasjon (dot notation) gir tilgang til egenskaper i et objekt.',
    fagstoff: 'Objekter lagrer relaterte data som nøkkel-verdi-par. Du kan aksessere verdier med punkt-notasjon (obj.egenskap) eller bracket-notasjon (obj["egenskap"]).',
    building: { icon: '🏛️', name: 'Universitet', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>universitet</strong> på brettet i <strong>Zone 2</strong>!' }
  },
  C8: {
    zone: 'C', color: 'yellow', topic: 'Return-verdi',
    code: `function dobbel(x) {\n  return x * 2;\n}\n\nlet resultat = dobbel(5);\nconsole.log(resultat);`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['10', '5', '2', 'undefined'],
    correct: 0,
    hint: 'dobbel(5) returnerer 5 * 2 = 10. Verdien lagres i resultat.',
    fagstoff: 'return sender en verdi ut av funksjonen. Denne verdien kan lagres i en variabel, brukes direkte i uttrykk, eller sendes videre til andre funksjoner.',
    building: { icon: '🔬', name: 'Laboratorium', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>laboratorium</strong> på brettet i <strong>Zone 2</strong>!' }
  },
  C9: {
    zone: 'C', color: 'yellow', topic: 'Logiske operatorer',
    code: `let a = true;\nlet b = false;\nconsole.log(a && b);\nconsole.log(a || b);`,
    question: 'Hva skrives ut på linje 3 og 4?',
    type: 'mcq',
    options: ['false, true', 'true, false', 'true, true', 'false, false'],
    correct: 0,
    hint: '&& = begge må være true. || = minst én må være true.',
    fagstoff: '&& (AND): begge må være sanne. || (OR): minst én må være sann. ! (NOT): snur verdien. Disse er grunnleggende for all logikk i programmering.',
    building: { icon: '📚', name: 'Kunnskapsbygg', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>kunnskapsbygg</strong> på brettet i <strong>Zone 2</strong>!' }
  },
  C10: {
    zone: 'C', color: 'yellow', topic: 'for...of',
    code: `let dyr = ["katt", "hund", "fugl"];\nfor (let d of dyr) {\n  console.log(d);\n}`,
    question: 'Hva skrives ut?',
    type: 'mcq',
    options: ['katt, hund, fugl', '0, 1, 2', 'dyr[0], dyr[1], dyr[2]', 'Feilmelding'],
    correct: 0,
    hint: 'for...of itererer over verdiene i en array direkte.',
    fagstoff: 'for...of er en enklere måte å iterere over arrays på. Den gir deg verdiene direkte, ikke indeksene. Bruk for...of når du ikke trenger indeksen, for (let i...) når du gjør.',
    building: { icon: '🏛️', name: 'Universitet', zone: 'Zone 2 — Campus', instruction: 'Plasser et <strong>universitet</strong> på brettet i <strong>Zone 2</strong>!' }
  },

 
  //SILICON VALLEY (S1–S10)

  S1: {
    zone: 'S', color: 'red', topic: 'Scope',
    code: `let x = "global";\n\nfunction test() {\n  let x = "lokal";\n  console.log(x);\n}\n\ntest();\nconsole.log(x);`,
    question: 'Hva skrives ut — i riktig rekkefølge?',
    type: 'text',
    correct: 'lokal\nglobal',
    correctAlt: ['lokal global', 'lokal, global'],
    hint: 'Variabelen x inne i funksjonen er en annen x enn den utenfor. De har ulik scope.',
    fagstoff: 'Scope bestemmer hvor en variabel er tilgjengelig. let og const har block scope (innenfor {}). Global scope er tilgjengelig overalt. En lokal variabel skygger over en global med samme navn.',
    building: { icon: '🏢', name: 'Google HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Google HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  },
  S2: {
    zone: 'S', color: 'red', topic: 'Array-metoder',
    code: `let tall = [3, 1, 4, 1, 5, 9];\nlet store = tall.filter(n => n > 3);\nconsole.log(store);`,
    question: 'Hva inneholder store-arrayen?',
    type: 'text',
    correct: '[4, 5, 9]',
    correctAlt: ['4, 5, 9', '4 5 9'],
    hint: 'filter() beholder bare elementene som oppfyller betingelsen (n > 3).',
    fagstoff: 'filter() lager en ny array med elementer som passerer en test. map() transformerer hvert element. reduce() akkumulerer til én verdi. Disse tre er de kraftigste array-metodene.',
    building: { icon: '🍎', name: 'Apple HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Apple HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  },
  S3: {
    zone: 'S', color: 'red', topic: 'Arrow-funksjoner',
    code: `const kvadrat = x => x * x;\nconsole.log(kvadrat(7));`,
    question: 'Hva skrives ut?',
    type: 'text',
    correct: '49',
    correctAlt: [],
    hint: 'Arrow-funksjoner: parameter => uttrykk. kvadrat(7) = 7 * 7.',
    fagstoff: 'Arrow-funksjoner er kortere syntaks for funksjoner. Én parameter trenger ikke parentes. Én linje trenger ikke return eller {}. const f = (a, b) => a + b; er det samme som function f(a,b){ return a+b; }',
    building: { icon: '🔵', name: 'Meta HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Meta HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  },
  S4: {
    zone: 'S', color: 'red', topic: 'Rekursjon',
    code: `function factorial(n) {\n  if (n === 0) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(4));`,
    question: 'Hva er resultatet av factorial(4)?',
    type: 'text',
    correct: '24',
    correctAlt: [],
    hint: '4 * 3 * 2 * 1 * 1 (base case). Regn steg for steg.',
    fagstoff: 'Rekursjon er når en funksjon kaller seg selv. Den trenger alltid: 1) Et base case (stopp-betingelse), 2) Et rekursivt kall som nærmer seg base case. factorial(4) = 4×3×2×1 = 24.',
    building: { icon: '🏢', name: 'Google HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Google HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  },
  S5: {
    zone: 'S', color: 'red', topic: 'Closures',
    code: `function teller() {\n  let count = 0;\n  return function() {\n    count++;\n    return count;\n  };\n}\nconst t = teller();\nconsole.log(t());\nconsole.log(t());`,
    question: 'Hva skrives ut på de to linjene?',
    type: 'text',
    correct: '1\n2',
    correctAlt: ['1, 2', '1 2'],
    hint: 'Den indre funksjonen "husker" count-variabelen fra ytre funksjon. Denne husker-effekten kalles closure.',
    fagstoff: 'En closure er en funksjon som husker variablene fra sitt ytre scope, selv etter at den ytre funksjonen har returnert. Closures brukes til private variabler, fabrikk-funksjoner og memoization.',
    building: { icon: '🍎', name: 'Apple HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Apple HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  },
  S6: {
    zone: 'S', color: 'red', topic: 'Destructuring',
    code: `const person = { navn: "Kim", alder: 25 };\nconst { navn, alder } = person;\nconsole.log(navn);`,
    question: 'Hva skrives ut?',
    type: 'text',
    correct: 'Kim',
    correctAlt: [],
    hint: 'Destructuring pakker ut egenskaper fra et objekt til egne variabler.',
    fagstoff: 'Destructuring lar deg hente ut verdier fra objekter og arrays elegant. Object: const {a, b} = obj. Array: const [x, y] = arr. Du kan også gi nye navn: const {navn: n} = person.',
    building: { icon: '🔵', name: 'Meta HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Meta HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  },
  S7: {
    zone: 'S', color: 'red', topic: 'map()',
    code: `let tall = [1, 2, 3, 4];\nlet doble = tall.map(x => x * 2);\nconsole.log(doble);`,
    question: 'Hva inneholder doble-arrayen?',
    type: 'text',
    correct: '[2, 4, 6, 8]',
    correctAlt: ['2, 4, 6, 8', '2 4 6 8'],
    hint: 'map() transformerer hvert element og lager en ny array.',
    fagstoff: 'map() brukes til å transformere arrays. Den lager alltid en ny array med samme antall elementer. Originalarray endres ikke. Kombinert med filter() og reduce() er den svært kraftig.',
    building: { icon: '🏢', name: 'Google HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Google HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  },
  S8: {
    zone: 'S', color: 'red', topic: 'Default parametere',
    code: `function velkommen(navn = "gjest") {\n  return "Hei, " + navn;\n}\nconsole.log(velkommen());\nconsole.log(velkommen("Omar"));`,
    question: 'Hva skrives ut på de to linjene?',
    type: 'text',
    correct: 'Hei, gjest\nHei, Omar',
    correctAlt: ['Hei, gjest, Hei, Omar'],
    hint: 'Når ingen argument sendes inn, brukes standardverdien.',
    fagstoff: 'Default parametere settes med = i funksjonsdefinisjonen. De brukes når argumentet er undefined eller ikke oppgitt. Nyttig for valgfrie innstillinger.',
    building: { icon: '🍎', name: 'Apple HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Apple HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  },
  S9: {
    zone: 'S', color: 'red', topic: 'Spread-operator',
    code: `const a = [1, 2, 3];\nconst b = [...a, 4, 5];\nconsole.log(b.length);`,
    question: 'Hva er lengden på b?',
    type: 'text',
    correct: '5',
    correctAlt: [],
    hint: '...a sprer ut elementene fra a. Så b = [1, 2, 3, 4, 5].',
    fagstoff: 'Spread (...) sprer elementene fra en array eller objekt. Nyttig for å kombinere arrays uten å mutere originalen. Fungerer også med objekter: const ny = {...obj, nyEgenskap: verdi}.',
    building: { icon: '🔵', name: 'Meta HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Meta HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  },
  S10: {
    zone: 'S', color: 'red', topic: 'Ternary operator',
    code: `let alder = 17;\nlet tilgang = alder >= 18 ? "Tillatt" : "Avvist";\nconsole.log(tilgang);`,
    question: 'Hva skrives ut?',
    type: 'text',
    correct: 'Avvist',
    correctAlt: [],
    hint: '17 >= 18 er false, så den siste verdien etter : velges.',
    fagstoff: 'Ternary operator: betingelse ? verdiHvisTrue : verdiHvisFalse. En kompakt erstatning for enkel if/else. Ikke overbruk den — komplekse ternary-uttrykk er vanskelige å lese.',
    building: { icon: '🏢', name: 'Google HQ', zone: 'Zone 3 — Silicon Valley', instruction: 'Plasser <strong>Google HQ</strong> på brettet i <strong>Zone 3</strong>!' }
  }
};

//STATE
let solved = new Set();
let hintUsed = new Set();
let currentCard = null;
let hintShown = false;
let currentZone = 'G';

//ZONE CONFIG
const ZONES = {
  G: { label: 'Grunnmur — Grunnleggende konsepter', btn: 0 },
  C: { label: 'Campus — Logikk og struktur', btn: 1 },
  S: { label: 'Silicon Valley — Avansert programmering', btn: 2 }
};

function showZone(zone) {
  currentZone = zone;
  const btns = document.querySelectorAll('.zone-btn');
  btns.forEach((b, i) => {
    b.className = 'zone-btn';
    if (i === ZONES[zone].btn) {
      b.classList.add(zone === 'G' ? 'active-green' : zone === 'C' ? 'active-yellow' : 'active-red');
    }
  });
  document.getElementById('zoneTitle').textContent = ZONES[zone].label;
  renderCards(zone);
}

function renderCards(zone) {
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = '';
  const prefix = zone;
  for (let i = 1; i <= 10; i++) {
    const id = prefix + i;
    const card = CARDS[id];
    if (!card) continue;
    const div = document.createElement('div');
    div.className = `card-thumb ${card.color}${solved.has(id) ? ' solved' : ''}`;
    div.onclick = () => openCard(id);
    div.innerHTML = `
      <div class="card-id ${card.color}">${id}</div>
      <div class="card-topic">${card.topic}</div>
      <div class="card-preview">${card.code.split('\n')[0]}</div>
    `;
    grid.appendChild(div);
  }
}

function lookupCard() {
  const input = document.getElementById('cardIdInput').value.trim().toUpperCase();
  const err = document.getElementById('errorMsg');
  if (!CARDS[input]) {
    err.textContent = `Kortets ID "${input}" finnes ikke. Prøv G1–G10, C1–C10 eller S1–S10.`;
    return;
  }
  err.textContent = '';
  document.getElementById('cardIdInput').value = '';
  openCard(input);
}

function openCard(id) {
  const card = CARDS[id];
  currentCard = id;
  hintShown = false;

  //zone styling
  const zoneNames = { G: '🟢 GRUNNMUR', C: '🟡 CAMPUS', S: '🔴 SILICON VALLEY' };
  document.getElementById('modalZone').className = `modal-zone ${card.color}`;
  document.getElementById('modalZone').textContent = zoneNames[card.zone];
  document.getElementById('modalId').textContent = id;
  document.getElementById('modalTopic').textContent = card.topic;

  //code block
  document.getElementById('codeSection').innerHTML = card.code
    ? `<div class="code-block">${highlightCode(card.code)}</div>` : '';

  //question
  document.getElementById('modalQuestion').textContent = card.question;

  //options or text input
  const optSection = document.getElementById('optionsSection');
  const txtSection = document.getElementById('textAnswerSection');

  if (card.type === 'mcq') {
    optSection.innerHTML = `<div class="options">${
      card.options.map((opt, i) => `
        <button class="option-btn" onclick="checkMCQ(${i})" id="opt${i}">
          <span class="option-letter">${String.fromCharCode(65+i)}</span>
          ${opt}
        </button>`).join('')
    }</div>`;
    txtSection.innerHTML = '';
  } else {
    optSection.innerHTML = '';
    txtSection.innerHTML = `
      <div class="answer-wrap">
        <input type="text" id="textAnswer" placeholder="Skriv svaret ditt..." autocomplete="off">
        <button class="btn-primary" onclick="checkText()">→</button>
      </div>`;
    setTimeout(() => {
      const el = document.getElementById('textAnswer');
      if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') checkText(); });
    }, 100);
  }

  //reset state
  document.getElementById('hintBox').style.display = 'none';
  document.getElementById('hintWarning').textContent = '';
  document.getElementById('resultBox').style.display = 'none';
  document.getElementById('resultBox').className = 'result-box';
  document.getElementById('fagstoffBox').style.display = 'none';
  document.getElementById('penaltyNotice').style.display = 'none';
  document.getElementById('passBtn').style.display = 'block';
  document.getElementById('buildingReward').style.display = 'none';

  if (solved.has(id)) {
    document.getElementById('penaltyNotice').style.display = 'none';
    showResult(true, card);
  }

  document.getElementById('overlay').classList.add('open');
}

function highlightCode(code) {
  return code
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/(\/\/.*)/g, '<span class="code-comment">$1</span>')
    .replace(/\b(let|const|var|function|return|if|else|while|for|of|in|new|true|false|null|undefined)\b/g, '<span class="code-kw">$1</span>')
    .replace(/"([^"]*)"/g, '<span class="code-str">"$1"</span>')
    .replace(/\b(\d+\.?\d*)\b/g, '<span class="code-num">$1</span>');
}

function checkMCQ(idx) {
  const card = CARDS[currentCard];
  const isCorrect = idx === card.correct;
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach((b, i) => {
    b.onclick = null;
    if (i === card.correct) b.classList.add('correct');
    else if (i === idx && !isCorrect) b.classList.add('wrong');
  });
  if (isCorrect) {
    solved.add(currentCard);
    updateScore();
    renderCards(currentZone);
  }
  showResult(isCorrect, card);
}

function checkText() {
  const card = CARDS[currentCard];
  const input = document.getElementById('textAnswer');
  if (!input) return;
  const answer = input.value.trim();
  const correct = card.correct.trim();
  const alts = card.correctAlt || [];
  const isCorrect = answer === correct || alts.some(a => answer.toLowerCase() === a.toLowerCase()) || answer.toLowerCase() === correct.toLowerCase();
  input.disabled = true;
  if (isCorrect) {
    solved.add(currentCard);
    updateScore();
    renderCards(currentZone);
  }
  showResult(isCorrect, card);
}

function showResult(isCorrect, card) {
  const box = document.getElementById('resultBox');
  box.style.display = 'block';
  box.className = `result-box ${isCorrect ? 'success' : 'fail'}`;
  document.getElementById('resultTitle').textContent = isCorrect ? '✅ Riktig svar!' : '❌ Feil. Kortet går videre.';
  document.getElementById('resultText').textContent = isCorrect ? '' : `Riktig svar: ${card.correct}`;

  const rewardEl = document.getElementById('buildingReward');

  if (isCorrect) {
    document.getElementById('fagstoffBox').style.display = 'block';
    document.getElementById('fagstoffText').textContent = card.fagstoff;
    document.getElementById('passBtn').style.display = 'none';

    //show building reward
    if (card.building) {
      rewardEl.style.display = 'block';
      document.getElementById('buildingIcon').textContent = card.building.icon;
      document.getElementById('buildingName').textContent = card.building.name + ' — ' + card.building.zone;
      document.getElementById('buildingInstruction').innerHTML = card.building.instruction;
    }
  } else {
    rewardEl.style.display = 'none';
  }
}

function showHint() {
  const card = CARDS[currentCard];
  hintShown = true;
  hintUsed.add(currentCard);
  document.getElementById('hintBox').textContent = `💡 ${card.hint}`;
  document.getElementById('hintBox').style.display = 'block';
  document.getElementById('hintWarning').textContent = '⚠️ Du har brukt hint — mister neste tur';
  document.getElementById('penaltyNotice').style.display = 'block';
  updateScore();
}

function passCard() {
  closeModal();
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('overlay')) return;
  document.getElementById('overlay').classList.remove('open');
  currentCard = null;
}

function updateScore() {
  const g = [...Object.keys(CARDS)].filter(k => k.startsWith('G') && solved.has(k)).length;
  const c = [...Object.keys(CARDS)].filter(k => k.startsWith('C') && solved.has(k)).length;
  const s = [...Object.keys(CARDS)].filter(k => k.startsWith('S') && solved.has(k)).length;
  document.getElementById('scoreGreen').textContent = `${g}/10`;
  document.getElementById('scoreYellow').textContent = `${c}/10`;
  document.getElementById('scoreRed').textContent = `${s}/10`;
  document.getElementById('scoreHint').textContent = hintUsed.size;
}

//keyboard
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Enter' && document.getElementById('cardIdInput') === document.activeElement) lookupCard();
});

//init
renderCards('G');
