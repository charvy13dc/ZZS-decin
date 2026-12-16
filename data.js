const ZZS_DATA = {
  // PIN stanice pro odemčení neveřejných kontaktů a kódů bran
  pin: "2027",

  // Odkazy na vaše formuláře a aplikace
  odkazy: {
    burzaSmen: "SEM_VLOZ_ODKAZ_NA_GOOGLE_FORMULAR_BURZA_SMEN",
    hlaseniZavad: "SEM_VLOZ_ODKAZ_NA_GOOGLE_FORMULAR_ZAVADY",
    whatsappKomunita: "https://chat.whatsapp.com/SEM_VLOZ_KOD_KOMUNITY",
    mediately: "https://mediately.co/cz/drugs"
  },

  // Kódy bran, závor a vjezdů (Děčín a okolí)
  kodyBran: [
    { misto: "Nemocnice Děčín – zadní vjezd / závora", kod: "DOPLNIT", poznamka: "Vjezd k urgentu / zásobování" },
    { misto: "Domov seniorů Děčín – brána", kod: "DOPLNIT", poznamka: "Klávesnice u vjezdu" },
    { misto: "Příklad: Sídliště / Průjezd", kod: "1234#", poznamka: "Závora se otevírá po zadání kódu s křížkem" }
  ],

  // Telefony (hlavní + volitelné záložní číslo)
  kontakty: [
    {
      kategorie: "Dispečink & IZS",
      polozky: [
        { nazev: "Dispečink ZZS ÚK (nahrávaná linka)", hlavni: "155", zalozni: "", poznamka: "Konzultace události a směřování" },
        { nazev: "Policie ČR – operační Děčín", hlavni: "158", zalozni: "", poznamka: "Asistence, úmrtí, DN" },
        { nazev: "Městská policie Děčín", hlavni: "156", zalozni: "412510156", poznamka: "Stálá služba Děčín" },
        { nazev: "HZS ÚK – operační Děčín", hlavni: "150", zalozni: "", poznamka: "Technická pomoc, vyproštění" }
      ]
    },
    {
      kategorie: "Konzultace & Specializovaná centra",
      polozky: [
        { nazev: "Iktový telefon – Nemocnice Děčín", hlavni: "DOPLNIT", zalozni: "", poznamka: "Avízo CMP / trombolýza" },
        { nazev: "Konzultační lékař ZZS ÚK", hlavni: "DOPLNIT", zalozni: "DOPLNIT", poznamka: "Konzultace terapie a směřování" },
        { nazev: "Toxikologie (TIS Praha)", hlavni: "224919293", zalozni: "224915402", poznamka: "Nepřetržitá linka otrav" },
        { nazev: "Popáleninové centrum FNKV Praha", hlavni: "267162441", zalozni: "267162221", poznamka: "Konzultace popálenin" },
        { nazev: "SPIS – Psychosociální intervence", hlavni: "DOPLNIT", zalozni: "", poznamka: "Podpora pro členy posádek" }
      ]
    },
    {
      kategorie: "Nemocnice Děčín (KZ a.s.)",
      polozky: [
        { nazev: "Urgentní příjem – Triáž", hlavni: "DOPLNIT", zalozni: "", poznamka: "Hlášení příjezdu pacienta" },
        { nazev: "Expektační lůžka", hlavni: "DOPLNIT", zalozni: "", poznamka: "Urgentní příjem Děčín" },
        { nazev: "Chirurgická ambulance", hlavni: "DOPLNIT", zalozni: "", poznamka: "Úrazy, NPB" },
        { nazev: "Interní ambulance", hlavni: "DOPLNIT", zalozni: "", poznamka: "Interní příjmy" },
        { nazev: "Neurologická ambulance", hlavni: "DOPLNIT", zalozni: "", poznamka: "Mimo iktový režim" },
        { nazev: "Spojovatelka / Vrátnice Nem. Děčín", hlavni: "412705111", zalozni: "", poznamka: "Přepojení na oddělení" }
      ]
    },
    {
      kategorie: "Vedení základny ZZS Děčín",
      polozky: [
        { nazev: "Vedoucí záchranářka Děčín", hlavni: "DOPLNIT", zalozni: "", poznamka: "Provoz a záchranáři Děčín" },
        { nazev: "Zástupce vedoucí záchranářky (Charvy)", hlavni: "DOPLNIT", zalozni: "", poznamka: "Směny, závady, provoz" },
        { nazev: "Koordinátor řidičů Děčín", hlavni: "DOPLNIT", zalozni: "", poznamka: "Řidiči a vozový park Děčín" },
        { nazev: "Vedoucí lékař Děčín", hlavni: "DOPLNIT", zalozni: "", poznamka: "Lékařské vedení stanice" }
      ]
    },
    {
      kategorie: "Úmrtí v terénu & Pohřební služby",
      polozky: [
        { nazev: "Koroner (prohlídky zemřelých)", hlavni: "DOPLNIT", zalozni: "DOPLNIT", poznamka: "Ústecký kraj / Děčín" },
        { nazev: "Pohřební služba Zvěřina (Děčín)", hlavni: "DOPLNIT", zalozni: "", poznamka: "Odvoz zesnulých" },
        { nazev: "Pohřební služba Janek (Děčín)", hlavni: "DOPLNIT", zalozni: "", poznamka: "Odvoz zesnulých" }
      ]
    }
  ]
};
