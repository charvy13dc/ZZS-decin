const ZZS_DATA = {
  // PIN stanice pro odemčení neveřejných kontaktů a kódů bran
  pin: "2027",

  // Odkazy na vaše formuláře a aplikace (doplň skutečné https:// adresy)
  odkazy: {
    burzaSmen: "DOPLNIT",
    hlaseniZavad: "DOPLNIT",
    whatsappKomunita: "DOPLNIT"
  },

  // Kódy bran, závor a vjezdů (ostatní vjezdy jsou na ovladače)
  kodyBran: [
    { misto: "DPS Kamenická (Děčín)", kod: "DOPLNIT", poznamka: "Vstupní brána / klávesnice" }
  ],

  // Telefony (hlavní + volitelné záložní číslo)
  kontakty: [
    {
      kategorie: "Dispečink & IZS",
      polozky: [
        { nazev: "Dispečink ZZS ÚK (nahrávaná linka)", hlavni: "155", zalozni: "", poznamka: "Konzultace události a směřování" },
        { nazev: "Policie ČR – operační Děčín", hlavni: "158", zalozni: "", poznamka: "Asistence, úmrtí, DN" },
        { nazev: "Městská policie Děčín", hlavni: "156", zalozni: "", poznamka: "Stálá služba Děčín" },
        { nazev: "HZS ÚK – operační Děčín", hlavni: "150", zalozni: "", poznamka: "Technická pomoc, vyproštění" }
      ]
    },
    {
      kategorie: "Konzultace & Specializovaná centra",
      polozky: [
        { nazev: "Iktový telefon – Nemocnice Děčín", hlavni: "DOPLNIT", zalozni: "", poznamka: "Avízo CMP / trombolýza" },
        { nazev: "Konzultační lékař ZZS ÚK", hlavni: "DOPLNIT", zalozni: "DOPLNIT", poznamka: "Konzultace terapie a směřování" },
        { nazev: "Toxikologie (TIS Praha)", hlavni: "224919293", zalozni: "", poznamka: "Nepřetržitá linka otrav" },
        { nazev: "Popáleninové centrum FNKV Praha", hlavni: "267162441", zalozni: "", poznamka: "Konzultace popálenin" },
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
