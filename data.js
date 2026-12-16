const ZZS_DATA = {
  // Nastavení PINu
  pin: "2027",

  // Odkazy na formuláře a stanici
  odkazy: {
    burzaSmen: "https://forms.gle/RCfrkjFyNeHtpv9RA"
  },

  // Jednotlivé WhatsApp skupiny v komunitě ZZS DĚČÍN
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
      polozky: [
        { nazev: "Posádka RZP 3", hlavni: "+420725200261", zalozni: "+420725200281", poznamka: "Služební mobil výjezdové skupiny RZP 3" },
        { nazev: "Posádka RZP 4", hlavni: "+420725200266", zalozni: "+420725200286", poznamka: "Služební mobil výjezdové skupiny RZP 4" },
        { nazev: "Posádka RZP 5", hlavni: "+420725200268", zalozni: "+420725200288", poznamka: "Služební mobil výjezdové skupiny RZP 5" }
      ]
    },
    {
      kategorie: "Konzultace & Specializovaná centra",
      polozky: [
        { nazev: "Konzultace – lékař ZZS Děčín", hlavni: "+420725200251", zalozni: "+420725200271", poznamka: "Konzultace terapie a směřování" },
        { nazev: "Iktový telefon – Nemocnice Děčín", hlavni: "+420603392219", zalozni: "", poznamka: "Avízo CMP / trombolýza" },
        { nazev: "Spojovatelka – Masarykova nemocnice Ústí n. L.", hlavni: "+420477111111", zalozni: "", poznamka: "Krajská zdravotní, a.s. – přepojení" },
        { nazev: "Toxikologie (TIS Praha)", hlavni: "+420224919293", zalozni: "", poznamka: "Nepřetržitá linka otrav" },
        { nazev: "Popáleninové centrum FNKV Praha", hlavni: "+420267162441", zalozni: "", poznamka: "Konzultace popálenin" },
        { nazev: "SPIS – Psychosociální intervence", hlavni: "+420530331122", zalozni: "+420530331131", poznamka: "Podpora pro členy posádek" }
      ]
    },
    {
      kategorie: "Nemocnice Děčín (KZ a.s.)",
      polozky: [
        { nazev: "Urgentní příjem / Příjmová ambulance", hlavni: "+420412705700", zalozni: "+420412705111", poznamka: "Avízo příjmu a akutní stavy" },
        { nazev: "Interní oddělení – JIP / Příjem", hlavni: "+420412705212", zalozni: "+420412705222", poznamka: "Akutní kardiologie, interní příjmy" },
        { nazev: "Chirurgická ambulance", hlavni: "+420412705315", zalozni: "+420412705311", poznamka: "Úrazy, náhlé příhody břišní" },
        { nazev: "ARO – Služba", hlavni: "+420412705411", zalozni: "", poznamka: "Resuscitační lůžka, UPV" },
        { nazev: "Dětské oddělení – Příjem", hlavni: "+420412705515", zalozni: "+420412705511", poznamka: "Pediatrické příjmy" },
        { nazev: "Gynekologicko-porodnické odd.", hlavni: "+420412705615", zalozni: "+420412705611", poznamka: "Porodní sál, akutní gynekologie" },
        { nazev: "Neurologické oddělení", hlavni: "+420412705255", zalozni: "", poznamka: "CMP, křečové stavy" },
        { nazev: "Spojovatelka Nemocnice Děčín", hlavni: "+420412705111", zalozni: "", poznamka: "Přepojení na ostatní stanice" }
      ]
    },
    {
      kategorie: "Úmrtí v terénu & Pohřební služby",
      polozky: [
        { nazev: "Koroner – Centrální dispečink (1. koronerská)", hlavni: "+420499949949", zalozni: "", poznamka: "Jednotný dispečink pro prohlídky zemřelých" },
        { nazev: "Pohřební služba Zvěřina (Děčín)", hlavni: "+420602349435", zalozni: "", poznamka: "Nepřetržitá pohotovostní služba" },
        { nazev: "Děčínská pohřební služba", hlavni: "+420606850998", zalozni: "", poznamka: "Nepřetržitá pohotovostní služba" }
      ]
    },
    {
      kategorie: "IZS a tísňové linky",
      polozky: [
        { nazev: "Zdravotnická záchranná služba", hlavni: "155", zalozni: "", poznamka: "Tísňová linka" },
        { nazev: "Policie ČR", hlavni: "158", zalozni: "", poznamka: "Asistence při agresivním pacientovi / DN / úmrtí" },
        { nazev: "Městská policie Děčín", hlavni: "156", zalozni: "+420412531214", poznamka: "Otevírání bytů, součinnost ve městě" },
        { nazev: "Hasičský záchranný sbor (HZS)", hlavni: "150", zalozni: "", poznamka: "Vyproštění, snos pacienta, nebezpečné látky" }
      ]
    }
  ]
};
