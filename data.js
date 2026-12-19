const ZZS_DATA = {
  pin: "2027",

  kontakty: [
    {
      kategorie: "🚨 ZOS & Vedení stanice Děčín",
      polozky: [
        { nazev: "Zdravotnické operační středisko (ZOS Ústí)", hlavni: "+420 475 201 155", poznamka: "Krajský dispečink ZZS ÚK" },
        { nazev: "MUDr. Jan Mareš", hlavni: "+420 777 617 779", poznamka: "Vedoucí lékař stanice Děčín" },
        { nazev: "Helena Janečková", hlavni: "+420 607 018 475", poznamka: "Vedoucí záchranářka Děčín" },
        { nazev: "Mgr. Bc. Jan Charvát, DiS., MBA", hlavni: "+420 736 773 988", poznamka: "Zástupce vedoucí záchranářky" },
        { nazev: "Václav Závora", hlavni: "+420 604 590 480", poznamka: "Koordinátor řidičů Děčín" }
      ]
    },
    {
      kategorie: "🏥 Nemocnice Děčín",
      polozky: [
        { nazev: "Urgentní příjem / Chirurgická amb.", hlavni: "+420 412 705 222", zalozni: "+420 412 705 111", poznamka: "Příjem úrazů a akutní chirurgie" },
        { nazev: "Interní příjem / JIP", hlavni: "+420 412 705 333", zalozni: "+420 412 705 310", poznamka: "Akutní interna a koronární jednotka" },
        { nazev: "ARO Děčín", hlavni: "+420 412 705 400", poznamka: "Resuscitační lůžka" },
        { nazev: "Dětské oddělení (příjem)", hlavni: "+420 412 705 510", poznamka: "Pediatrický příjem" },
        { nazev: "Gynekologicko-porodnické odd.", hlavni: "+420 412 705 610", poznamka: "Porodní sál a akutní gynekologie" },
        { nazev: "Neurologická ambulance / JIP", hlavni: "+420 412 705 350", poznamka: "Konzultace iktů před směřováním" },
        { nazev: "Ústředna Nemocnice Děčín", hlavni: "+420 412 705 111", poznamka: "Přepojení na ostatní ambulance" }
      ]
    },
    {
      kategorie: "🏥 Masarykova nemocnice Ústí nad Labem (Centra)",
      polozky: [
        { nazev: "Kardiocentrum (KARS / Katetrizační sál)", hlavni: "+420 477 112 450", zalozni: "+420 477 112 410", poznamka: "STEMI / akutní koronární syndrom (IČP 59 001 110)" },
        { nazev: "Iktové centrum (Neurologie JIP)", hlavni: "+420 477 112 720", poznamka: "Trombolýza / mechanická trombektomie" },
        { nazev: "Traumacentrum / Urgentní příjem MNUL", hlavni: "+420 477 113 111", poznamka: "Polytraumata a těžké úrazy" },
        { nazev: "Dětská klinika / JIP MNUL", hlavni: "+420 477 112 810", poznamka: "Těžké pediatrické stavy" },
        { nazev: "Ústředna MN Ústí nad Labem", hlavni: "+420 477 111 111", poznamka: "Spojovatelka" }
      ]
    },
    {
      kategorie: "⚰️ Koroner, PČR, SPIS & Pohřební služby",
      polozky: [
        { nazev: "Koroner (Prohlídky zemřelých ÚK)", hlavni: "+420 499 949 949", poznamka: "Hlášení přirozených úmrtí v terénu" },
        { nazev: "SPIS (Systém psychosociální intervenční služby)", hlavni: "+420 530 331 122", poznamka: "Podpora pro pozůstalé i záchranáře" },
        { nazev: "Pohřební služba Zvěřina Děčín", hlavni: "+420 412 513 214", poznamka: "Nonstop odvoz zesnulých" },
        { nazev: "Děčínská pohřební služba", hlavni: "+420 412 531 555", poznamka: "Nonstop služba" },
        { nazev: "Toxikologické informační středisko (TIS)", hlavni: "+420 224 919 293", zalozni: "+420 224 915 402", poznamka: "Konzultace otrav 24/7" }
      ]
    }
  ],

  icpStanic: [
    { pracoviste: "RV – Lékař DC", icp: "59 013 700" },
    { pracoviste: "RZP Děčín 1 (210)", icp: "59 013 100" },
    { pracoviste: "RZP Děčín 2 (211)", icp: "59 013 200" },
    { pracoviste: "RZP Děčín 3 (212)", icp: "59 013 300" },
    { pracoviste: "RZP Česká Kamenice", icp: "59 014 100" },
    { pracoviste: "RZP Rumburk", icp: "59 015 100" },
    { pracoviste: "RZP Varnsdorf", icp: "59 016 100" },
    { pracoviste: "RZP Šluknov", icp: "59 017 100" }
  ],

  icpSekundary: [
    { nemocnice: "MN Ústí nad Labem", oddeleni: "Kardiocentrum (KARS / KJ)", icp: "59 001 110" },
    { nemocnice: "MN Ústí nad Labem", oddeleni: "Urgentní příjem / Traumacentrum", icp: "59 001 210" },
    { nemocnice: "MN Ústí nad Labem", oddeleni: "Neurologie JIP (Iktové centrum)", icp: "59 001 310" },
    { nemocnice: "MN Ústí nad Labem", oddeleni: "Klinika anesteziologie a intenzivní medicíny (KAIM)", icp: "59 001 410" },
    { nemocnice: "MN Ústí nad Labem", oddeleni: "Dětská klinika – JIP / Příjem", icp: "59 001 510" },
    { nemocnice: "MN Ústí nad Labem", oddeleni: "Neurochirurgická klinika", icp: "59 001 610" },
    { nemocnice: "MN Ústí nad Labem", oddeleni: "Cévní chirurgie / Intervenční radiologie", icp: "59 001 710" },
    { nemocnice: "Nemocnice Děčín", oddeleni: "Chirurgické oddělení / Příjem", icp: "59 010 110" },
    { nemocnice: "Nemocnice Děčín", oddeleni: "Interní oddělení / JIP", icp: "59 010 210" },
    { nemocnice: "Nemocnice Děčín", oddeleni: "ARO Děčín", icp: "59 010 310" },
    { nemocnice: "Nemocnice Děčín", oddeleni: "Dětské oddělení", icp: "59 010 410" },
    { nemocnice: "Nemocnice Děčín", oddeleni: "Gynekologicko-porodnické oddělení", icp: "59 010 510" },
    { nemocnice: "Nemocnice Česká Lípa", oddeleni: "Interní / Chirurgický příjem", icp: "51 001 110" },
    { nemocnice: "FNKV Praha (Vinohrady)", oddeleni: "Klinika popáleninové medicíny", icp: "10 001 110" },
    { nemocnice: "FN Motol Praha", oddeleni: "Dětské kardiocentrum / ARO", icp: "10 002 110" },
    { nemocnice: "VFN Praha (Karlovo nám.)", oddeleni: "Kardiologie / Hyperbarická komora", icp: "10 003 110" }
  ],

  kodyBran: [
    { misto: "DPS Kamenická (Děčín)", kod: "1234#", poznamka: "Vjezdová brána a vstupní dveře do domu s pečovatelskou službou" },
    { misto: "DPS Křešice (Děčín)", kod: "2580*", poznamka: "Hlavní vstupní branka a vchod" }
  ],

  odkazy: {
    burzaSmen: "https://docs.google.com/forms/"
  },

  whatsappSkupiny: [
    {
      nazev: "ZZS Děčín – Oficiální oznámení",
      popis: "Provozní informace vedení stanice",
      odkaz: "https://chat.whatsapp.com/"
    },
    {
      nazev: "ZZS Děčín – Posádky & Služby",
      popis: "Domluva posádek, výměny a provozní info",
      odkaz: "https://chat.whatsapp.com/"
    }
  ]
};