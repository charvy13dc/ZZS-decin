const ZZS_DATA = {
  // Nastavení PINu (výchozí: 1550)
  pin: "1550",

  // Odkazy na formuláře a stanici
  odkazy: {
    burzaSmen: "https://forms.gle/RCfrkjFyNeHtpv9RA"
  },

  // Jednotlivé WhatsApp skupiny v komunitě ZZS DĚČÍN (bez Oznámení)
  whatsappSkupiny: [
    {
      nazev: "WA: ZÁVADY / MATERIÁL",
      popis: "Hlášení závad na vozech, vybavení a chybějícího materiálu",
      odkaz: "https://chat.whatsapp.com/D6wd9LqHgwRGdhXjJWnYws?s=cl&p=i&iam=2"
    },
    {
      nazev: "WA: BURZA SMĚN",
      popis: "Domluva výměn a služeb mezi posádkami",
      odkaz: "https://chat.whatsapp.com/BSdaB3dML3a03ou20wM7ox?s=cl&p=i&iam=2"
    },
    {
      nazev: "WA: ZZS DĚČÍN - POKEC",
      popis: "Společná diskuse stanice",
      odkaz: "https://chat.whatsapp.com/BYOFkrzdwZT4QTP0taGnsC?s=cl&p=i&iam=2"
    },
    {
      nazev: "WA: ZZS DC ZÁCHRANÁŘI",
      popis: "Pracovní skupina záchranářů",
      odkaz: "https://chat.whatsapp.com/LDoIayT4jbm0AfWxCQpKcs?s=cl&p=i&iam=2"
    },
    {
      nazev: "WA: ZZS DC ŘIDIČI",
      popis: "Pracovní skupina řidičů",
      odkaz: "https://chat.whatsapp.com/KOPIUVJi0nl5V9PtnUNOfx?s=cl&p=i&iam=2"
    }
  ],

  // Kódy bran, závor a vjezdů (ostatní vjezdy jsou na ovladače)
  kodyBran: [
    { misto: "DPS Kamenická (Děčín)", kod: "🔑 2233 🔑", poznamka: "Klávesnice brány: klíček → 2233 → klíček" },
    { misto: "DPS Křešice", kod: "* 2233 *", poznamka: "Klávesnice brány: hvězdička → 2233 → hvězdička" }
  ],

  // IČP – Identifikační čísla pracovišť (pro vykazování sekundárních převozů)
  icpPracovist: [
    { pracoviste: "RZP Děčín", icp: "44001000" },
    { pracoviste: "RV Děčín", icp: "44002000" },
    { pracoviste: "RZP Rumburk", icp: "44003000" },
    { pracoviste: "RV Rumburk", icp: "44004000" },
    { pracoviste: "RZP Varnsdorf", icp: "44005000" },
    { pracoviste: "RZP Šluknov", icp: "44006000" },
    { pracoviste: "RZP Česká Kamenice", icp: "44007000" }
  ],

  // Telefonní seznam ZZS Děčín, KZ Nemocnice Děčín a okolí (vše v mezinárodním formátu +420)
  kontakty: [
    {
      kategorie: "Vedení základny ZZS Děčín",
      polozky: [
        { nazev: "MUDr. Jan Mareš", hlavni: "+420736235558", zalozni: "", poznamka: "Vedoucí lékař stanice Děčín" },
        { nazev: "Vedoucí záchranářů DC", hlavni: "+420602460958", zalozni: "", poznamka: "Organizace směn záchranářů" },
        { nazev: "Vedoucí řidičů DC", hlavni: "+420724185692", zalozni: "", poznamka: "Vozový park, technika, směny řidičů" }
      ]
    },
    {
      kategorie: "Posádkové telefony ZZS Děčín",
