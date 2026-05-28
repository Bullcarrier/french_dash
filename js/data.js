// French Grammar Practice Database
// Source: curated from Académie française conjugation data
// Run scripts/prepare_data.py to replace with the full 6,358-verb dataset
//
// Verb structure:
//   tenses arrays follow order: [je, tu, il/elle, nous, vous, ils/elles]
//   passé composé: [aux+pp_m, aux+pp_m, aux+pp_m, aux+pp_m, aux+pp_m, aux+pp_m]
//   auxiliary: "avoir" | "être"
//   pp: past participle (masculine singular)

const DB = {

  // ─── VERB CONJUGATION DATA ────────────────────────────────────────────────

  verbs: {

    // ── ÊTRE ──
    "être": {
      group: "irrégulier", auxiliary: "avoir", pp: "été",
      meaning: "to be",
      tags: ["essentiel", "irrégulier"],
      tenses: {
        présent:     ["suis", "es", "est", "sommes", "êtes", "sont"],
        imparfait:   ["étais", "étais", "était", "étions", "étiez", "étaient"],
        passé_composé: ["ai été", "as été", "a été", "avons été", "avez été", "ont été"],
        futur:       ["serai", "seras", "sera", "serons", "serez", "seront"],
        conditionnel:["serais", "serais", "serait", "serions", "seriez", "seraient"],
        subjonctif:  ["sois", "sois", "soit", "soyons", "soyez", "soient"],
        impératif:   [null, "sois", null, "soyons", "soyez", null]
      }
    },

    // ── AVOIR ──
    "avoir": {
      group: "irrégulier", auxiliary: "avoir", pp: "eu",
      meaning: "to have",
      tags: ["essentiel", "irrégulier"],
      tenses: {
        présent:     ["ai", "as", "a", "avons", "avez", "ont"],
        imparfait:   ["avais", "avais", "avait", "avions", "aviez", "avaient"],
        passé_composé: ["ai eu", "as eu", "a eu", "avons eu", "avez eu", "ont eu"],
        futur:       ["aurai", "auras", "aura", "aurons", "aurez", "auront"],
        conditionnel:["aurais", "aurais", "aurait", "aurions", "auriez", "auraient"],
        subjonctif:  ["aie", "aies", "ait", "ayons", "ayez", "aient"],
        impératif:   [null, "aie", null, "ayons", "ayez", null]
      }
    },

    // ── ALLER ──
    "aller": {
      group: "irrégulier", auxiliary: "être", pp: "allé",
      meaning: "to go",
      tags: ["essentiel", "irrégulier", "être"],
      tenses: {
        présent:     ["vais", "vas", "va", "allons", "allez", "vont"],
        imparfait:   ["allais", "allais", "allait", "allions", "alliez", "allaient"],
        passé_composé: ["suis allé(e)", "es allé(e)", "est allé(e)", "sommes allé(e)s", "êtes allé(e)(s)", "sont allé(e)s"],
        futur:       ["irai", "iras", "ira", "irons", "irez", "iront"],
        conditionnel:["irais", "irais", "irait", "irions", "iriez", "iraient"],
        subjonctif:  ["aille", "ailles", "aille", "allions", "alliez", "aillent"],
        impératif:   [null, "va", null, "allons", "allez", null]
      }
    },

    // ── FAIRE ──
    "faire": {
      group: "irrégulier", auxiliary: "avoir", pp: "fait",
      meaning: "to do / to make",
      tags: ["essentiel", "irrégulier"],
      tenses: {
        présent:     ["fais", "fais", "fait", "faisons", "faites", "font"],
        imparfait:   ["faisais", "faisais", "faisait", "faisions", "faisiez", "faisaient"],
        passé_composé: ["ai fait", "as fait", "a fait", "avons fait", "avez fait", "ont fait"],
        futur:       ["ferai", "feras", "fera", "ferons", "ferez", "feront"],
        conditionnel:["ferais", "ferais", "ferait", "ferions", "feriez", "feraient"],
        subjonctif:  ["fasse", "fasses", "fasse", "fassions", "fassiez", "fassent"],
        impératif:   [null, "fais", null, "faisons", "faites", null]
      }
    },

    // ── VENIR ──
    "venir": {
      group: "irrégulier", auxiliary: "être", pp: "venu",
      meaning: "to come",
      tags: ["irrégulier", "être"],
      tenses: {
        présent:     ["viens", "viens", "vient", "venons", "venez", "viennent"],
        imparfait:   ["venais", "venais", "venait", "venions", "veniez", "venaient"],
        passé_composé: ["suis venu(e)", "es venu(e)", "est venu(e)", "sommes venu(e)s", "êtes venu(e)(s)", "sont venu(e)s"],
        futur:       ["viendrai", "viendras", "viendra", "viendrons", "viendrez", "viendront"],
        conditionnel:["viendrais", "viendrais", "viendrait", "viendrions", "viendriez", "viendraient"],
        subjonctif:  ["vienne", "viennes", "vienne", "venions", "veniez", "viennent"],
        impératif:   [null, "viens", null, "venons", "venez", null]
      }
    },

    // ── POUVOIR ──
    "pouvoir": {
      group: "irrégulier", auxiliary: "avoir", pp: "pu",
      meaning: "to be able to / can",
      tags: ["modal", "irrégulier"],
      tenses: {
        présent:     ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"],
        imparfait:   ["pouvais", "pouvais", "pouvait", "pouvions", "pouviez", "pouvaient"],
        passé_composé: ["ai pu", "as pu", "a pu", "avons pu", "avez pu", "ont pu"],
        futur:       ["pourrai", "pourras", "pourra", "pourrons", "pourrez", "pourront"],
        conditionnel:["pourrais", "pourrais", "pourrait", "pourrions", "pourriez", "pourraient"],
        subjonctif:  ["puisse", "puisses", "puisse", "puissions", "puissiez", "puissent"],
        impératif:   [null, null, null, null, null, null]
      }
    },

    // ── VOULOIR ──
    "vouloir": {
      group: "irrégulier", auxiliary: "avoir", pp: "voulu",
      meaning: "to want",
      tags: ["modal", "irrégulier"],
      tenses: {
        présent:     ["veux", "veux", "veut", "voulons", "voulez", "veulent"],
        imparfait:   ["voulais", "voulais", "voulait", "voulions", "vouliez", "voulaient"],
        passé_composé: ["ai voulu", "as voulu", "a voulu", "avons voulu", "avez voulu", "ont voulu"],
        futur:       ["voudrai", "voudras", "voudra", "voudrons", "voudrez", "voudront"],
        conditionnel:["voudrais", "voudrais", "voudrait", "voudrions", "voudriez", "voudraient"],
        subjonctif:  ["veuille", "veuilles", "veuille", "voulions", "vouliez", "veuillent"],
        impératif:   [null, "veuille", null, "veuillons", "veuillez", null]
      }
    },

    // ── DEVOIR ──
    "devoir": {
      group: "irrégulier", auxiliary: "avoir", pp: "dû",
      meaning: "to have to / must",
      tags: ["modal", "irrégulier"],
      tenses: {
        présent:     ["dois", "dois", "doit", "devons", "devez", "doivent"],
        imparfait:   ["devais", "devais", "devait", "devions", "deviez", "devaient"],
        passé_composé: ["ai dû", "as dû", "a dû", "avons dû", "avez dû", "ont dû"],
        futur:       ["devrai", "devras", "devra", "devrons", "devrez", "devront"],
        conditionnel:["devrais", "devrais", "devrait", "devrions", "devriez", "devraient"],
        subjonctif:  ["doive", "doives", "doive", "devions", "deviez", "doivent"],
        impératif:   [null, null, null, null, null, null]
      }
    },

    // ── SAVOIR ──
    "savoir": {
      group: "irrégulier", auxiliary: "avoir", pp: "su",
      meaning: "to know (a fact / how to)",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["sais", "sais", "sait", "savons", "savez", "savent"],
        imparfait:   ["savais", "savais", "savait", "savions", "saviez", "savaient"],
        passé_composé: ["ai su", "as su", "a su", "avons su", "avez su", "ont su"],
        futur:       ["saurai", "sauras", "saura", "saurons", "saurez", "sauront"],
        conditionnel:["saurais", "saurais", "saurait", "saurions", "sauriez", "sauraient"],
        subjonctif:  ["sache", "saches", "sache", "sachions", "sachiez", "sachent"],
        impératif:   [null, "sache", null, "sachons", "sachez", null]
      }
    },

    // ── CONNAÎTRE ──
    "connaître": {
      group: "irrégulier", auxiliary: "avoir", pp: "connu",
      meaning: "to know (a person / place)",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["connais", "connais", "connaît", "connaissons", "connaissez", "connaissent"],
        imparfait:   ["connaissais", "connaissais", "connaissait", "connaissions", "connaissiez", "connaissaient"],
        passé_composé: ["ai connu", "as connu", "a connu", "avons connu", "avez connu", "ont connu"],
        futur:       ["connaîtrai", "connaîtras", "connaîtra", "connaîtrons", "connaîtrez", "connaîtront"],
        conditionnel:["connaîtrais", "connaîtrais", "connaîtrait", "connaîtrions", "connaîtriez", "connaîtraient"],
        subjonctif:  ["connaisse", "connaisses", "connaisse", "connaissions", "connaissiez", "connaissent"],
        impératif:   [null, "connais", null, "connaissons", "connaissez", null]
      }
    },

    // ── VOIR ──
    "voir": {
      group: "irrégulier", auxiliary: "avoir", pp: "vu",
      meaning: "to see",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["vois", "vois", "voit", "voyons", "voyez", "voient"],
        imparfait:   ["voyais", "voyais", "voyait", "voyions", "voyiez", "voyaient"],
        passé_composé: ["ai vu", "as vu", "a vu", "avons vu", "avez vu", "ont vu"],
        futur:       ["verrai", "verras", "verra", "verrons", "verrez", "verront"],
        conditionnel:["verrais", "verrais", "verrait", "verrions", "verriez", "verraient"],
        subjonctif:  ["voie", "voies", "voie", "voyions", "voyiez", "voient"],
        impératif:   [null, "vois", null, "voyons", "voyez", null]
      }
    },

    // ── CROIRE ──
    "croire": {
      group: "irrégulier", auxiliary: "avoir", pp: "cru",
      meaning: "to believe",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["crois", "crois", "croit", "croyons", "croyez", "croient"],
        imparfait:   ["croyais", "croyais", "croyait", "croyions", "croyiez", "croyaient"],
        passé_composé: ["ai cru", "as cru", "a cru", "avons cru", "avez cru", "ont cru"],
        futur:       ["croirai", "croiras", "croira", "croirons", "croirez", "croiront"],
        conditionnel:["croirais", "croirais", "croirait", "croirions", "croiriez", "croiraient"],
        subjonctif:  ["croie", "croies", "croie", "croyions", "croyiez", "croient"],
        impératif:   [null, "crois", null, "croyons", "croyez", null]
      }
    },

    // ── PRENDRE ──
    "prendre": {
      group: "irrégulier", auxiliary: "avoir", pp: "pris",
      meaning: "to take",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["prends", "prends", "prend", "prenons", "prenez", "prennent"],
        imparfait:   ["prenais", "prenais", "prenait", "prenions", "preniez", "prenaient"],
        passé_composé: ["ai pris", "as pris", "a pris", "avons pris", "avez pris", "ont pris"],
        futur:       ["prendrai", "prendras", "prendra", "prendrons", "prendrez", "prendront"],
        conditionnel:["prendrais", "prendrais", "prendrait", "prendrions", "prendriez", "prendraient"],
        subjonctif:  ["prenne", "prennes", "prenne", "prenions", "preniez", "prennent"],
        impératif:   [null, "prends", null, "prenons", "prenez", null]
      }
    },

    // ── METTRE ──
    "mettre": {
      group: "irrégulier", auxiliary: "avoir", pp: "mis",
      meaning: "to put / to place",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["mets", "mets", "met", "mettons", "mettez", "mettent"],
        imparfait:   ["mettais", "mettais", "mettait", "mettions", "mettiez", "mettaient"],
        passé_composé: ["ai mis", "as mis", "a mis", "avons mis", "avez mis", "ont mis"],
        futur:       ["mettrai", "mettras", "mettra", "mettrons", "mettrez", "mettront"],
        conditionnel:["mettrais", "mettrais", "mettrait", "mettrions", "mettriez", "mettraient"],
        subjonctif:  ["mette", "mettes", "mette", "mettions", "mettiez", "mettent"],
        impératif:   [null, "mets", null, "mettons", "mettez", null]
      }
    },

    // ── PARTIR ──
    "partir": {
      group: "irrégulier", auxiliary: "être", pp: "parti",
      meaning: "to leave / to go away",
      tags: ["irrégulier", "être"],
      tenses: {
        présent:     ["pars", "pars", "part", "partons", "partez", "partent"],
        imparfait:   ["partais", "partais", "partait", "partions", "partiez", "partaient"],
        passé_composé: ["suis parti(e)", "es parti(e)", "est parti(e)", "sommes parti(e)s", "êtes parti(e)(s)", "sont parti(e)s"],
        futur:       ["partirai", "partiras", "partira", "partirons", "partirez", "partiront"],
        conditionnel:["partirais", "partirais", "partirait", "partirions", "partiriez", "partiraient"],
        subjonctif:  ["parte", "partes", "parte", "partions", "partiez", "partent"],
        impératif:   [null, "pars", null, "partons", "partez", null]
      }
    },

    // ── SORTIR ──
    "sortir": {
      group: "irrégulier", auxiliary: "être", pp: "sorti",
      meaning: "to go out / to exit",
      tags: ["irrégulier", "être"],
      tenses: {
        présent:     ["sors", "sors", "sort", "sortons", "sortez", "sortent"],
        imparfait:   ["sortais", "sortais", "sortait", "sortions", "sortiez", "sortaient"],
        passé_composé: ["suis sorti(e)", "es sorti(e)", "est sorti(e)", "sommes sorti(e)s", "êtes sorti(e)(s)", "sont sorti(e)s"],
        futur:       ["sortirai", "sortiras", "sortira", "sortirons", "sortirez", "sortiront"],
        conditionnel:["sortirais", "sortirais", "sortirait", "sortirions", "sortiriez", "sortiraient"],
        subjonctif:  ["sorte", "sortes", "sorte", "sortions", "sortiez", "sortent"],
        impératif:   [null, "sors", null, "sortons", "sortez", null]
      }
    },

    // ── DORMIR ──
    "dormir": {
      group: "irrégulier", auxiliary: "avoir", pp: "dormi",
      meaning: "to sleep",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["dors", "dors", "dort", "dormons", "dormez", "dorment"],
        imparfait:   ["dormais", "dormais", "dormait", "dormions", "dormiez", "dormaient"],
        passé_composé: ["ai dormi", "as dormi", "a dormi", "avons dormi", "avez dormi", "ont dormi"],
        futur:       ["dormirai", "dormiras", "dormira", "dormirons", "dormirez", "dormiront"],
        conditionnel:["dormirais", "dormirais", "dormirait", "dormirions", "dormiriez", "dormiraient"],
        subjonctif:  ["dorme", "dormes", "dorme", "dormions", "dormiez", "dorment"],
        impératif:   [null, "dors", null, "dormons", "dormez", null]
      }
    },

    // ── ÉCRIRE ──
    "écrire": {
      group: "irrégulier", auxiliary: "avoir", pp: "écrit",
      meaning: "to write",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["écris", "écris", "écrit", "écrivons", "écrivez", "écrivent"],
        imparfait:   ["écrivais", "écrivais", "écrivait", "écrivions", "écriviez", "écrivaient"],
        passé_composé: ["ai écrit", "as écrit", "a écrit", "avons écrit", "avez écrit", "ont écrit"],
        futur:       ["écrirai", "écriras", "écrira", "écrirons", "écrirez", "écriront"],
        conditionnel:["écrirais", "écrirais", "écrirait", "écririons", "écririez", "écriraient"],
        subjonctif:  ["écrive", "écrives", "écrive", "écrivions", "écriviez", "écrivent"],
        impératif:   [null, "écris", null, "écrivons", "écrivez", null]
      }
    },

    // ── LIRE ──
    "lire": {
      group: "irrégulier", auxiliary: "avoir", pp: "lu",
      meaning: "to read",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["lis", "lis", "lit", "lisons", "lisez", "lisent"],
        imparfait:   ["lisais", "lisais", "lisait", "lisions", "lisiez", "lisaient"],
        passé_composé: ["ai lu", "as lu", "a lu", "avons lu", "avez lu", "ont lu"],
        futur:       ["lirai", "liras", "lira", "lirons", "lirez", "liront"],
        conditionnel:["lirais", "lirais", "lirait", "lirions", "liriez", "liraient"],
        subjonctif:  ["lise", "lises", "lise", "lisions", "lisiez", "lisent"],
        impératif:   [null, "lis", null, "lisons", "lisez", null]
      }
    },

    // ── DIRE ──
    "dire": {
      group: "irrégulier", auxiliary: "avoir", pp: "dit",
      meaning: "to say / to tell",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["dis", "dis", "dit", "disons", "dites", "disent"],
        imparfait:   ["disais", "disais", "disait", "disions", "disiez", "disaient"],
        passé_composé: ["ai dit", "as dit", "a dit", "avons dit", "avez dit", "ont dit"],
        futur:       ["dirai", "diras", "dira", "dirons", "direz", "diront"],
        conditionnel:["dirais", "dirais", "dirait", "dirions", "diriez", "diraient"],
        subjonctif:  ["dise", "dises", "dise", "disions", "disiez", "disent"],
        impératif:   [null, "dis", null, "disons", "dites", null]
      }
    },

    // ── VIVRE ──
    "vivre": {
      group: "irrégulier", auxiliary: "avoir", pp: "vécu",
      meaning: "to live",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["vis", "vis", "vit", "vivons", "vivez", "vivent"],
        imparfait:   ["vivais", "vivais", "vivait", "vivions", "viviez", "vivaient"],
        passé_composé: ["ai vécu", "as vécu", "a vécu", "avons vécu", "avez vécu", "ont vécu"],
        futur:       ["vivrai", "vivras", "vivra", "vivrons", "vivrez", "vivront"],
        conditionnel:["vivrais", "vivrais", "vivrait", "vivrions", "vivriez", "vivraient"],
        subjonctif:  ["vive", "vives", "vive", "vivions", "viviez", "vivent"],
        impératif:   [null, "vis", null, "vivons", "vivez", null]
      }
    },

    // ── RECEVOIR ──
    "recevoir": {
      group: "irrégulier", auxiliary: "avoir", pp: "reçu",
      meaning: "to receive",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["reçois", "reçois", "reçoit", "recevons", "recevez", "reçoivent"],
        imparfait:   ["recevais", "recevais", "recevait", "recevions", "receviez", "recevaient"],
        passé_composé: ["ai reçu", "as reçu", "a reçu", "avons reçu", "avez reçu", "ont reçu"],
        futur:       ["recevrai", "recevras", "recevra", "recevrons", "recevrez", "recevront"],
        conditionnel:["recevrais", "recevrais", "recevrait", "recevrions", "recevriez", "recevraient"],
        subjonctif:  ["reçoive", "reçoives", "reçoive", "recevions", "receviez", "reçoivent"],
        impératif:   [null, "reçois", null, "recevons", "recevez", null]
      }
    },

    // ── OUVRIR ──
    "ouvrir": {
      group: "irrégulier", auxiliary: "avoir", pp: "ouvert",
      meaning: "to open",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["ouvre", "ouvres", "ouvre", "ouvrons", "ouvrez", "ouvrent"],
        imparfait:   ["ouvrais", "ouvrais", "ouvrait", "ouvrions", "ouvriez", "ouvraient"],
        passé_composé: ["ai ouvert", "as ouvert", "a ouvert", "avons ouvert", "avez ouvert", "ont ouvert"],
        futur:       ["ouvrirai", "ouvriras", "ouvrira", "ouvrirons", "ouvrirez", "ouvriront"],
        conditionnel:["ouvrirais", "ouvrirais", "ouvrirait", "ouvririons", "ouvririez", "ouvriraient"],
        subjonctif:  ["ouvre", "ouvres", "ouvre", "ouvrions", "ouvriez", "ouvrent"],
        impératif:   [null, "ouvre", null, "ouvrons", "ouvrez", null]
      }
    },

    // ── TENIR ──
    "tenir": {
      group: "irrégulier", auxiliary: "avoir", pp: "tenu",
      meaning: "to hold / to keep",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["tiens", "tiens", "tient", "tenons", "tenez", "tiennent"],
        imparfait:   ["tenais", "tenais", "tenait", "tenions", "teniez", "tenaient"],
        passé_composé: ["ai tenu", "as tenu", "a tenu", "avons tenu", "avez tenu", "ont tenu"],
        futur:       ["tiendrai", "tiendras", "tiendra", "tiendrons", "tiendrez", "tiendront"],
        conditionnel:["tiendrais", "tiendrais", "tiendrait", "tiendrions", "tiendriez", "tiendraient"],
        subjonctif:  ["tienne", "tiennes", "tienne", "tenions", "teniez", "tiennent"],
        impératif:   [null, "tiens", null, "tenons", "tenez", null]
      }
    },

    // ── CONDUIRE ──
    "conduire": {
      group: "irrégulier", auxiliary: "avoir", pp: "conduit",
      meaning: "to drive",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["conduis", "conduis", "conduit", "conduisons", "conduisez", "conduisent"],
        imparfait:   ["conduisais", "conduisais", "conduisait", "conduisions", "conduisiez", "conduisaient"],
        passé_composé: ["ai conduit", "as conduit", "a conduit", "avons conduit", "avez conduit", "ont conduit"],
        futur:       ["conduirai", "conduiras", "conduira", "conduirons", "conduirez", "conduiront"],
        conditionnel:["conduirais", "conduirais", "conduirait", "conduirions", "conduiriez", "conduiraient"],
        subjonctif:  ["conduise", "conduises", "conduise", "conduisions", "conduisiez", "conduisent"],
        impératif:   [null, "conduis", null, "conduisons", "conduisez", null]
      }
    },

    // ── NAÎTRE ──
    "naître": {
      group: "irrégulier", auxiliary: "être", pp: "né",
      meaning: "to be born",
      tags: ["irrégulier", "être"],
      tenses: {
        présent:     ["nais", "nais", "naît", "naissons", "naissez", "naissent"],
        imparfait:   ["naissais", "naissais", "naissait", "naissions", "naissiez", "naissaient"],
        passé_composé: ["suis né(e)", "es né(e)", "est né(e)", "sommes né(e)s", "êtes né(e)(s)", "sont né(e)s"],
        futur:       ["naîtrai", "naîtras", "naîtra", "naîtrons", "naîtrez", "naîtront"],
        conditionnel:["naîtrais", "naîtrais", "naîtrait", "naîtrions", "naîtriez", "naîtraient"],
        subjonctif:  ["naisse", "naisses", "naisse", "naissions", "naissiez", "naissent"],
        impératif:   [null, "nais", null, "naissons", "naissez", null]
      }
    },

    // ── MOURIR ──
    "mourir": {
      group: "irrégulier", auxiliary: "être", pp: "mort",
      meaning: "to die",
      tags: ["irrégulier", "être"],
      tenses: {
        présent:     ["meurs", "meurs", "meurt", "mourons", "mourez", "meurent"],
        imparfait:   ["mourais", "mourais", "mourait", "mourions", "mouriez", "mouraient"],
        passé_composé: ["suis mort(e)", "es mort(e)", "est mort(e)", "sommes mort(e)s", "êtes mort(e)(s)", "sont mort(e)s"],
        futur:       ["mourrai", "mourras", "mourra", "mourrons", "mourrez", "mourront"],
        conditionnel:["mourrais", "mourrais", "mourrait", "mourrions", "mourriez", "mourraient"],
        subjonctif:  ["meure", "meures", "meure", "mourions", "mouriez", "meurent"],
        impératif:   [null, "meurs", null, "mourons", "mourez", null]
      }
    },

    // ── CRAINDRE ──
    "craindre": {
      group: "irrégulier", auxiliary: "avoir", pp: "craint",
      meaning: "to fear",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["crains", "crains", "craint", "craignons", "craignez", "craignent"],
        imparfait:   ["craignais", "craignais", "craignait", "craignions", "craigniez", "craignaient"],
        passé_composé: ["ai craint", "as craint", "a craint", "avons craint", "avez craint", "ont craint"],
        futur:       ["craindrai", "craindras", "craindra", "craindrons", "craindrez", "craindront"],
        conditionnel:["craindrais", "craindrais", "craindrait", "craindrions", "craindriez", "craindraient"],
        subjonctif:  ["craigne", "craignes", "craigne", "craignions", "craigniez", "craignent"],
        impératif:   [null, "crains", null, "craignons", "craignez", null]
      }
    },

    // ── PEINDRE ──
    "peindre": {
      group: "irrégulier", auxiliary: "avoir", pp: "peint",
      meaning: "to paint",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["peins", "peins", "peint", "peignons", "peignez", "peignent"],
        imparfait:   ["peignais", "peignais", "peignait", "peignions", "peigniez", "peignaient"],
        passé_composé: ["ai peint", "as peint", "a peint", "avons peint", "avez peint", "ont peint"],
        futur:       ["peindrai", "peindras", "peindra", "peindrons", "peindrez", "peindront"],
        conditionnel:["peindrais", "peindrais", "peindrait", "peindrions", "peindriez", "peindraient"],
        subjonctif:  ["peigne", "peignes", "peigne", "peignions", "peigniez", "peignent"],
        impératif:   [null, "peins", null, "peignons", "peignez", null]
      }
    },

    // ── SUIVRE ──
    "suivre": {
      group: "irrégulier", auxiliary: "avoir", pp: "suivi",
      meaning: "to follow",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["suis", "suis", "suit", "suivons", "suivez", "suivent"],
        imparfait:   ["suivais", "suivais", "suivait", "suivions", "suiviez", "suivaient"],
        passé_composé: ["ai suivi", "as suivi", "a suivi", "avons suivi", "avez suivi", "ont suivi"],
        futur:       ["suivrai", "suivras", "suivra", "suivrons", "suivrez", "suivront"],
        conditionnel:["suivrais", "suivrais", "suivrait", "suivrions", "suivriez", "suivraient"],
        subjonctif:  ["suive", "suives", "suive", "suivions", "suiviez", "suivent"],
        impératif:   [null, "suis", null, "suivons", "suivez", null]
      }
    },

    // ── RIRE ──
    "rire": {
      group: "irrégulier", auxiliary: "avoir", pp: "ri",
      meaning: "to laugh",
      tags: ["irrégulier"],
      tenses: {
        présent:     ["ris", "ris", "rit", "rions", "riez", "rient"],
        imparfait:   ["riais", "riais", "riait", "riions", "riiez", "riaient"],
        passé_composé: ["ai ri", "as ri", "a ri", "avons ri", "avez ri", "ont ri"],
        futur:       ["rirai", "riras", "rira", "rirons", "rirez", "riront"],
        conditionnel:["rirais", "rirais", "rirait", "ririons", "ririez", "riraient"],
        subjonctif:  ["rie", "ries", "rie", "riions", "riiez", "rient"],
        impératif:   [null, "ris", null, "rions", "riez", null]
      }
    },

    // ── FALLOIR (impersonal) ──
    "falloir": {
      group: "irrégulier", auxiliary: "avoir", pp: "fallu",
      meaning: "to be necessary / must",
      tags: ["impersonnel", "irrégulier"],
      impersonal: true,
      tenses: {
        présent:     [null, null, "faut", null, null, null],
        imparfait:   [null, null, "fallait", null, null, null],
        passé_composé: [null, null, "a fallu", null, null, null],
        futur:       [null, null, "faudra", null, null, null],
        conditionnel:[null, null, "faudrait", null, null, null],
        subjonctif:  [null, null, "faille", null, null, null],
        impératif:   [null, null, null, null, null, null]
      }
    },

    // ── PLEUVOIR (impersonal) ──
    "pleuvoir": {
      group: "irrégulier", auxiliary: "avoir", pp: "plu",
      meaning: "to rain",
      tags: ["impersonnel", "irrégulier"],
      impersonal: true,
      tenses: {
        présent:     [null, null, "pleut", null, null, null],
        imparfait:   [null, null, "pleuvait", null, null, null],
        passé_composé: [null, null, "a plu", null, null, null],
        futur:       [null, null, "pleuvra", null, null, null],
        conditionnel:[null, null, "pleuvrait", null, null, null],
        subjonctif:  [null, null, "pleuve", null, null, null],
        impératif:   [null, null, null, null, null, null]
      }
    },

    // ── PARLER (model -er) ──
    "parler": {
      group: "1er groupe", auxiliary: "avoir", pp: "parlé",
      meaning: "to speak / to talk",
      tags: ["1er groupe", "modèle"],
      tenses: {
        présent:     ["parle", "parles", "parle", "parlons", "parlez", "parlent"],
        imparfait:   ["parlais", "parlais", "parlait", "parlions", "parliez", "parlaient"],
        passé_composé: ["ai parlé", "as parlé", "a parlé", "avons parlé", "avez parlé", "ont parlé"],
        futur:       ["parlerai", "parleras", "parlera", "parlerons", "parlerez", "parleront"],
        conditionnel:["parlerais", "parlerais", "parlerait", "parlerions", "parleriez", "parleraient"],
        subjonctif:  ["parle", "parles", "parle", "parlions", "parliez", "parlent"],
        impératif:   [null, "parle", null, "parlons", "parlez", null]
      }
    },

    // ── AIMER ──
    "aimer": {
      group: "1er groupe", auxiliary: "avoir", pp: "aimé",
      meaning: "to love / to like",
      tags: ["1er groupe"],
      tenses: {
        présent:     ["aime", "aimes", "aime", "aimons", "aimez", "aiment"],
        imparfait:   ["aimais", "aimais", "aimait", "aimions", "aimiez", "aimaient"],
        passé_composé: ["ai aimé", "as aimé", "a aimé", "avons aimé", "avez aimé", "ont aimé"],
        futur:       ["aimerai", "aimeras", "aimera", "aimerons", "aimerez", "aimeront"],
        conditionnel:["aimerais", "aimerais", "aimerait", "aimerions", "aimeriez", "aimeraient"],
        subjonctif:  ["aime", "aimes", "aime", "aimions", "aimiez", "aiment"],
        impératif:   [null, "aime", null, "aimons", "aimez", null]
      }
    },

    // ── TRAVAILLER ──
    "travailler": {
      group: "1er groupe", auxiliary: "avoir", pp: "travaillé",
      meaning: "to work",
      tags: ["1er groupe"],
      tenses: {
        présent:     ["travaille", "travailles", "travaille", "travaillons", "travaillez", "travaillent"],
        imparfait:   ["travaillais", "travaillais", "travaillait", "travaillions", "travailliez", "travaillaient"],
        passé_composé: ["ai travaillé", "as travaillé", "a travaillé", "avons travaillé", "avez travaillé", "ont travaillé"],
        futur:       ["travaillerai", "travailleras", "travaillera", "travaillerons", "travaillerez", "travailleront"],
        conditionnel:["travaillerais", "travaillerais", "travaillerait", "travaillerions", "travailleriez", "travailleraient"],
        subjonctif:  ["travaille", "travailles", "travaille", "travaillions", "travailliez", "travaillent"],
        impératif:   [null, "travaille", null, "travaillons", "travaillez", null]
      }
    },

    // ── MANGER (stem changes: -ge-) ──
    "manger": {
      group: "1er groupe", auxiliary: "avoir", pp: "mangé",
      meaning: "to eat",
      tags: ["1er groupe", "géminée"],
      note: "Garde le 'e' devant 'a/o' : mangeons, mangeait",
      tenses: {
        présent:     ["mange", "manges", "mange", "mangeons", "mangez", "mangent"],
        imparfait:   ["mangeais", "mangeais", "mangeait", "mangions", "mangiez", "mangeaient"],
        passé_composé: ["ai mangé", "as mangé", "a mangé", "avons mangé", "avez mangé", "ont mangé"],
        futur:       ["mangerai", "mangeras", "mangera", "mangerons", "mangerez", "mangeront"],
        conditionnel:["mangerais", "mangerais", "mangerait", "mangerions", "mangeriez", "mangeraient"],
        subjonctif:  ["mange", "manges", "mange", "mangions", "mangiez", "mangent"],
        impératif:   [null, "mange", null, "mangeons", "mangez", null]
      }
    },

    // ── APPELER (doubling -ll-) ──
    "appeler": {
      group: "1er groupe", auxiliary: "avoir", pp: "appelé",
      meaning: "to call",
      tags: ["1er groupe", "doublement"],
      note: "Double le 'l' devant e muet : j'appelle, tu appelles...",
      tenses: {
        présent:     ["appelle", "appelles", "appelle", "appelons", "appelez", "appellent"],
        imparfait:   ["appelais", "appelais", "appelait", "appelions", "appeliez", "appelaient"],
        passé_composé: ["ai appelé", "as appelé", "a appelé", "avons appelé", "avez appelé", "ont appelé"],
        futur:       ["appellerai", "appelleras", "appellera", "appellerons", "appellerez", "appelleront"],
        conditionnel:["appellerais", "appellerais", "appellerait", "appellerions", "appelleriez", "appelleraient"],
        subjonctif:  ["appelle", "appelles", "appelle", "appelions", "appeliez", "appellent"],
        impératif:   [null, "appelle", null, "appelons", "appelez", null]
      }
    },

    // ── ACHETER (accent grave) ──
    "acheter": {
      group: "1er groupe", auxiliary: "avoir", pp: "acheté",
      meaning: "to buy",
      tags: ["1er groupe", "accent-grave"],
      note: "Prend un accent grave devant e muet : j'achète",
      tenses: {
        présent:     ["achète", "achètes", "achète", "achetons", "achetez", "achètent"],
        imparfait:   ["achetais", "achetais", "achetait", "achetions", "achetiez", "achetaient"],
        passé_composé: ["ai acheté", "as acheté", "a acheté", "avons acheté", "avez acheté", "ont acheté"],
        futur:       ["achèterai", "achèteras", "achètera", "achèterons", "achèterez", "achèteront"],
        conditionnel:["achèterais", "achèterais", "achèterait", "achèterions", "achèteriez", "achèteraient"],
        subjonctif:  ["achète", "achètes", "achète", "achetions", "achetiez", "achètent"],
        impératif:   [null, "achète", null, "achetons", "achetez", null]
      }
    },

    // ── COMMENCER (cedilla -c-) ──
    "commencer": {
      group: "1er groupe", auxiliary: "avoir", pp: "commencé",
      meaning: "to begin / to start",
      tags: ["1er groupe", "cédille"],
      note: "Prend une cédille devant 'a/o' : commençons, commençait",
      tenses: {
        présent:     ["commence", "commences", "commence", "commençons", "commencez", "commencent"],
        imparfait:   ["commençais", "commençais", "commençait", "commencions", "commenciez", "commençaient"],
        passé_composé: ["ai commencé", "as commencé", "a commencé", "avons commencé", "avez commencé", "ont commencé"],
        futur:       ["commencerai", "commenceras", "commencera", "commencerons", "commencerez", "commenceront"],
        conditionnel:["commencerais", "commencerais", "commencerait", "commencerions", "commenceriez", "commenceraient"],
        subjonctif:  ["commence", "commences", "commence", "commencions", "commenciez", "commencent"],
        impératif:   [null, "commence", null, "commençons", "commencez", null]
      }
    },

    // ── ESSAYER (y→i) ──
    "essayer": {
      group: "1er groupe", auxiliary: "avoir", pp: "essayé",
      meaning: "to try",
      tags: ["1er groupe", "y→i"],
      note: "Le 'y' peut devenir 'i' devant e muet : j'essaie ou j'essaye",
      tenses: {
        présent:     ["essaie", "essaies", "essaie", "essayons", "essayez", "essaient"],
        imparfait:   ["essayais", "essayais", "essayait", "essayions", "essayiez", "essayaient"],
        passé_composé: ["ai essayé", "as essayé", "a essayé", "avons essayé", "avez essayé", "ont essayé"],
        futur:       ["essaierai", "essaieras", "essaiera", "essaierons", "essaierez", "essaieront"],
        conditionnel:["essaierais", "essaierais", "essaierait", "essaierions", "essaieriez", "essaieraient"],
        subjonctif:  ["essaie", "essaies", "essaie", "essayions", "essayiez", "essaient"],
        impératif:   [null, "essaie", null, "essayons", "essayez", null]
      }
    },

    // ── FINIR (model -ir) ──
    "finir": {
      group: "2e groupe", auxiliary: "avoir", pp: "fini",
      meaning: "to finish",
      tags: ["2e groupe", "modèle"],
      tenses: {
        présent:     ["finis", "finis", "finit", "finissons", "finissez", "finissent"],
        imparfait:   ["finissais", "finissais", "finissait", "finissions", "finissiez", "finissaient"],
        passé_composé: ["ai fini", "as fini", "a fini", "avons fini", "avez fini", "ont fini"],
        futur:       ["finirai", "finiras", "finira", "finirons", "finirez", "finiront"],
        conditionnel:["finirais", "finirais", "finirait", "finirions", "finiriez", "finiraient"],
        subjonctif:  ["finisse", "finisses", "finisse", "finissions", "finissiez", "finissent"],
        impératif:   [null, "finis", null, "finissons", "finissez", null]
      }
    },

    // ── CHOISIR ──
    "choisir": {
      group: "2e groupe", auxiliary: "avoir", pp: "choisi",
      meaning: "to choose",
      tags: ["2e groupe"],
      tenses: {
        présent:     ["choisis", "choisis", "choisit", "choisissons", "choisissez", "choisissent"],
        imparfait:   ["choisissais", "choisissais", "choisissait", "choisissions", "choisissiez", "choisissaient"],
        passé_composé: ["ai choisi", "as choisi", "a choisi", "avons choisi", "avez choisi", "ont choisi"],
        futur:       ["choisirai", "choisiras", "choisira", "choisirons", "choisirez", "choisiront"],
        conditionnel:["choisirais", "choisirais", "choisirait", "choisirions", "choisiriez", "choisiraient"],
        subjonctif:  ["choisisse", "choisisses", "choisisse", "choisissions", "choisissiez", "choisissent"],
        impératif:   [null, "choisis", null, "choisissons", "choisissez", null]
      }
    },

    // ── RÉUSSIR ──
    "réussir": {
      group: "2e groupe", auxiliary: "avoir", pp: "réussi",
      meaning: "to succeed",
      tags: ["2e groupe"],
      tenses: {
        présent:     ["réussis", "réussis", "réussit", "réussissons", "réussissez", "réussissent"],
        imparfait:   ["réussissais", "réussissais", "réussissait", "réussissions", "réussissiez", "réussissaient"],
        passé_composé: ["ai réussi", "as réussi", "a réussi", "avons réussi", "avez réussi", "ont réussi"],
        futur:       ["réussirai", "réussiras", "réussira", "réussirons", "réussirez", "réussiront"],
        conditionnel:["réussirais", "réussirais", "réussirait", "réussirions", "réussiriez", "réussiraient"],
        subjonctif:  ["réussisse", "réussisses", "réussisse", "réussissions", "réussissiez", "réussissent"],
        impératif:   [null, "réussis", null, "réussissons", "réussissez", null]
      }
    },

    // ── VENDRE (model -re) ──
    "vendre": {
      group: "3e groupe", auxiliary: "avoir", pp: "vendu",
      meaning: "to sell",
      tags: ["3e groupe", "modèle"],
      tenses: {
        présent:     ["vends", "vends", "vend", "vendons", "vendez", "vendent"],
        imparfait:   ["vendais", "vendais", "vendait", "vendions", "vendiez", "vendaient"],
        passé_composé: ["ai vendu", "as vendu", "a vendu", "avons vendu", "avez vendu", "ont vendu"],
        futur:       ["vendrai", "vendras", "vendra", "vendrons", "vendrez", "vendront"],
        conditionnel:["vendrais", "vendrais", "vendrait", "vendrions", "vendriez", "vendraient"],
        subjonctif:  ["vende", "vendes", "vende", "vendions", "vendiez", "vendent"],
        impératif:   [null, "vends", null, "vendons", "vendez", null]
      }
    },

    // ── ATTENDRE ──
    "attendre": {
      group: "3e groupe", auxiliary: "avoir", pp: "attendu",
      meaning: "to wait (for)",
      tags: ["3e groupe"],
      tenses: {
        présent:     ["attends", "attends", "attend", "attendons", "attendez", "attendent"],
        imparfait:   ["attendais", "attendais", "attendait", "attendions", "attendiez", "attendaient"],
        passé_composé: ["ai attendu", "as attendu", "a attendu", "avons attendu", "avez attendu", "ont attendu"],
        futur:       ["attendrai", "attendras", "attendra", "attendrons", "attendrez", "attendront"],
        conditionnel:["attendrais", "attendrais", "attendrait", "attendrions", "attendriez", "attendraient"],
        subjonctif:  ["attende", "attendes", "attende", "attendions", "attendiez", "attendent"],
        impératif:   [null, "attends", null, "attendons", "attendez", null]
      }
    },

    // ── RÉPONDRE ──
    "répondre": {
      group: "3e groupe", auxiliary: "avoir", pp: "répondu",
      meaning: "to answer / to reply",
      tags: ["3e groupe"],
      tenses: {
        présent:     ["réponds", "réponds", "répond", "répondons", "répondez", "répondent"],
        imparfait:   ["répondais", "répondais", "répondait", "répondions", "répondiez", "répondaient"],
        passé_composé: ["ai répondu", "as répondu", "a répondu", "avons répondu", "avez répondu", "ont répondu"],
        futur:       ["répondrai", "répondras", "répondra", "répondrons", "répondrez", "répondront"],
        conditionnel:["répondrais", "répondrais", "répondrait", "répondrions", "répondriez", "répondraient"],
        subjonctif:  ["réponde", "répondes", "réponde", "répondions", "répondiez", "répondent"],
        impératif:   [null, "réponds", null, "répondons", "répondez", null]
      }
    },

    // ── PERDRE ──
    "perdre": {
      group: "3e groupe", auxiliary: "avoir", pp: "perdu",
      meaning: "to lose",
      tags: ["3e groupe"],
      tenses: {
        présent:     ["perds", "perds", "perd", "perdons", "perdez", "perdent"],
        imparfait:   ["perdais", "perdais", "perdait", "perdions", "perdiez", "perdaient"],
        passé_composé: ["ai perdu", "as perdu", "a perdu", "avons perdu", "avez perdu", "ont perdu"],
        futur:       ["perdrai", "perdras", "perdra", "perdrons", "perdrez", "perdront"],
        conditionnel:["perdrais", "perdrais", "perdrait", "perdrions", "perdriez", "perdraient"],
        subjonctif:  ["perde", "perdes", "perde", "perdions", "perdiez", "perdent"],
        impératif:   [null, "perds", null, "perdons", "perdez", null]
      }
    },
  },

  // ─── PERSONS METADATA ─────────────────────────────────────────────────────

  persons: [
    { key: "je",   label: "je",   index: 0 },
    { key: "tu",   label: "tu",   index: 1 },
    { key: "il",   label: "il/elle", index: 2 },
    { key: "nous", label: "nous", index: 3 },
    { key: "vous", label: "vous", index: 4 },
    { key: "ils",  label: "ils/elles", index: 5 }
  ],

  tenseLabels: {
    présent:      { label: "Présent",              short: "présent",  color: "#0055A4" },
    imparfait:    { label: "Imparfait",             short: "imperf",   color: "#4A90D9" },
    passé_composé:{ label: "Passé Composé",         short: "p.c.",     color: "#EF4135" },
    futur:        { label: "Futur Simple",          short: "futur",    color: "#2E7D32" },
    conditionnel: { label: "Conditionnel Présent",  short: "cond.",    color: "#F57F17" },
    subjonctif:   { label: "Subjonctif Présent",    short: "subj.",    color: "#6A1B9A" },
    impératif:    { label: "Impératif",             short: "impér.",   color: "#BF360C" }
  },

  // ─── GRAMMAR RULES EXERCISES ──────────────────────────────────────────────
  // For B2-level rules beyond verb conjugation

  grammarExercises: [
    // ── Imparfait vs Passé Composé ──
    {
      id: "ipv1", category: "imparfait_vs_pc",
      type: "multiple_choice",
      question: "Quand j'___ petit, j'habitais à Lyon.",
      choices: ["étais", "ai été", "serai", "sois"],
      answer: 0,
      explanation: "L'imparfait exprime un état ou une habitude dans le passé. 'Quand j'étais petit' décrit un état continu."
    },
    {
      id: "ipv2", category: "imparfait_vs_pc",
      type: "multiple_choice",
      question: "Soudain, il ___ la porte et il entra.",
      choices: ["ouvrait", "a ouvert", "ouvre", "ouvrira"],
      answer: 1,
      explanation: "Le passé composé exprime une action soudaine et ponctuelle dans un récit au passé. 'Soudain' est un marqueur typique."
    },
    {
      id: "ipv3", category: "imparfait_vs_pc",
      type: "multiple_choice",
      question: "Pendant que tu ___ la télé, le téléphone a sonné.",
      choices: ["regardais", "as regardé", "regardes", "regarderas"],
      answer: 0,
      explanation: "L'imparfait décrit l'action de fond (regarder la télé) pendant laquelle une action ponctuelle (le téléphone a sonné) est survenue."
    },
    {
      id: "ipv4", category: "imparfait_vs_pc",
      type: "multiple_choice",
      question: "Elle ___ à Paris tous les étés quand elle était enfant.",
      choices: ["allait", "est allée", "ira", "soit allée"],
      answer: 0,
      explanation: "L'imparfait exprime une habitude répétée dans le passé (tous les étés)."
    },
    {
      id: "ipv5", category: "imparfait_vs_pc",
      type: "multiple_choice",
      question: "Hier matin, je ___ mon café quand j'ai entendu un bruit.",
      choices: ["buvais", "ai bu", "bois", "boirai"],
      answer: 0,
      explanation: "L'imparfait décrit l'action en cours (fond) ; le passé composé ('j'ai entendu') décrit l'action qui l'a interrompue."
    },
    {
      id: "ipv6", category: "imparfait_vs_pc",
      type: "multiple_choice",
      question: "L'an dernier, nous ___ au Maroc en vacances.",
      choices: ["sommes allés", "allions", "irons", "allons"],
      answer: 0,
      explanation: "Le passé composé exprime un événement unique et délimité dans le temps (l'an dernier = période précise)."
    },

    // ── Subjonctif vs Indicatif ──
    {
      id: "sub1", category: "subjonctif",
      type: "multiple_choice",
      question: "Il faut que tu ___ plus tôt demain.",
      choices: ["partes", "pars", "partiras", "partirais"],
      answer: 0,
      explanation: "Après 'il faut que', le subjonctif est obligatoire."
    },
    {
      id: "sub2", category: "subjonctif",
      type: "multiple_choice",
      question: "Je suis content que vous ___ pu venir.",
      choices: ["ayez", "avez", "aviez", "aurez"],
      answer: 0,
      explanation: "Après une expression de sentiment ('je suis content que'), on utilise le subjonctif."
    },
    {
      id: "sub3", category: "subjonctif",
      type: "multiple_choice",
      question: "Bien qu'il ___ très occupé, il a trouvé le temps d'appeler.",
      choices: ["soit", "est", "était", "a été"],
      answer: 0,
      explanation: "'Bien que' est une conjonction de concession qui exige le subjonctif."
    },
    {
      id: "sub4", category: "subjonctif",
      type: "multiple_choice",
      question: "Je pense qu'il ___ raison.",
      choices: ["a", "ait", "aura", "aurait"],
      answer: 0,
      explanation: "Après 'je pense que' (affirmation positive), on utilise l'indicatif, pas le subjonctif."
    },
    {
      id: "sub5", category: "subjonctif",
      type: "multiple_choice",
      question: "Je ne pense pas qu'il ___ raison.",
      choices: ["ait", "a", "aura", "aurait"],
      answer: 0,
      explanation: "Après 'je ne pense pas que' (négation d'une opinion), le subjonctif est nécessaire."
    },
    {
      id: "sub6", category: "subjonctif",
      type: "multiple_choice",
      question: "Pour que tu ___ réussir, il faut travailler.",
      choices: ["puisses", "peux", "pourras", "pouvais"],
      answer: 0,
      explanation: "'Pour que' exprime le but et exige le subjonctif."
    },

    // ── Conditionnel (hypothèses) ──
    {
      id: "cond1", category: "conditionnel",
      type: "multiple_choice",
      question: "Si j'avais plus de temps, je ___ du piano.",
      choices: ["ferais", "fais", "ferai", "fasse"],
      answer: 0,
      explanation: "Si + imparfait → conditionnel présent (hypothèse irréelle au présent)."
    },
    {
      id: "cond2", category: "conditionnel",
      type: "multiple_choice",
      question: "Si tu ___ à l'heure, tu n'aurais pas raté le train.",
      choices: ["étais parti", "pars", "partiras", "partes"],
      answer: 0,
      explanation: "Si + plus-que-parfait → conditionnel passé (hypothèse irréelle dans le passé)."
    },
    {
      id: "cond3", category: "conditionnel",
      type: "multiple_choice",
      question: "Si nous étudions davantage, nous ___ l'examen.",
      choices: ["réussirons", "réussirions", "réussissions", "réussissions"],
      answer: 0,
      explanation: "Si + présent → futur simple (condition réelle / probable)."
    },

    // ── Accord du participe passé ──
    {
      id: "acc1", category: "accord_participe",
      type: "multiple_choice",
      question: "La lettre qu'il a ___ était magnifique.",
      choices: ["écrite", "écrit", "écrits", "écrites"],
      answer: 0,
      explanation: "Le COD 'la lettre' est féminin singulier et placé avant le verbe → accord : écrite."
    },
    {
      id: "acc2", category: "accord_participe",
      type: "multiple_choice",
      question: "Les filles sont ___ hier soir.",
      choices: ["parties", "partis", "parti", "partie"],
      answer: 0,
      explanation: "Avec l'auxiliaire être, le participe passé s'accorde avec le sujet : 'les filles' = féminin pluriel → parties."
    },
    {
      id: "acc3", category: "accord_participe",
      type: "multiple_choice",
      question: "Nous avons ___ les documents.",
      choices: ["envoyé", "envoyés", "envoyée", "envoyées"],
      answer: 0,
      explanation: "Avec avoir, le participe passé s'accorde avec le COD seulement si celui-ci est placé AVANT le verbe. Ici 'les documents' est après → pas d'accord."
    },
    {
      id: "acc4", category: "accord_participe",
      type: "multiple_choice",
      question: "Ces livres, je les ai ___.",
      choices: ["lus", "lu", "lue", "lues"],
      answer: 0,
      explanation: "'Les' représente 'ces livres' (masculin pluriel) et est placé AVANT le verbe → accord : lus."
    },

    // ── Pronoms relatifs ──
    {
      id: "rel1", category: "pronoms_relatifs",
      type: "multiple_choice",
      question: "C'est l'homme ___ j'ai rencontré hier.",
      choices: ["que", "qui", "dont", "où"],
      answer: 0,
      explanation: "'Que' remplace un COD : j'ai rencontré l'homme → que."
    },
    {
      id: "rel2", category: "pronoms_relatifs",
      type: "multiple_choice",
      question: "C'est le professeur ___ m'a beaucoup appris.",
      choices: ["qui", "que", "dont", "lequel"],
      answer: 0,
      explanation: "'Qui' remplace un sujet : le professeur m'a appris → qui."
    },
    {
      id: "rel3", category: "pronoms_relatifs",
      type: "multiple_choice",
      question: "C'est le film ___ tu m'as parlé.",
      choices: ["dont", "que", "qui", "où"],
      answer: 0,
      explanation: "'Dont' remplace un COI introduit par 'de' : tu m'as parlé de ce film → dont."
    },
    {
      id: "rel4", category: "pronoms_relatifs",
      type: "multiple_choice",
      question: "La ville ___ je suis né est très belle.",
      choices: ["où", "que", "qui", "dont"],
      answer: 0,
      explanation: "'Où' indique un lieu ou un moment : je suis né dans cette ville → où."
    },

    // ── Passé composé vs Imparfait (avancé) ──
    {
      id: "ipv7", category: "imparfait_vs_pc",
      type: "multiple_choice",
      question: "Autrefois, les gens ___ moins vite.",
      choices: ["vivaient", "ont vécu", "vivront", "vivent"],
      answer: 0,
      explanation: "'Autrefois' indique une habitude dans le passé → imparfait."
    },
    {
      id: "ipv8", category: "imparfait_vs_pc",
      type: "multiple_choice",
      question: "Ce matin-là, il ___ beau temps.",
      choices: ["faisait", "a fait", "fera", "fait"],
      answer: 0,
      explanation: "La description d'un état ou d'une condition atmosphérique dans un récit au passé utilise l'imparfait."
    },
  ],

  // ─── SENTENCE COMPLETION EXERCISES ────────────────────────────────────────

  sentenceExercises: [
    {
      id: "sent1",
      sentence: "Quand j'___ enfant, j'adorais les bandes dessinées.",
      verb: "être",
      tense: "imparfait",
      person: 0,
      answer: "étais",
      explanation: "État dans le passé → imparfait de 'être' à la 1re personne."
    },
    {
      id: "sent2",
      sentence: "Hier, nous ___ au cinéma avec des amis.",
      verb: "aller",
      tense: "passé_composé",
      person: 3,
      answer: "sommes allés",
      explanation: "Action unique hier → passé composé. 'Aller' se conjugue avec 'être'."
    },
    {
      id: "sent3",
      sentence: "Si tu travaillais plus, tu ___ de meilleurs résultats.",
      verb: "avoir",
      tense: "conditionnel",
      person: 1,
      answer: "aurais",
      explanation: "Si + imparfait → conditionnel présent."
    },
    {
      id: "sent4",
      sentence: "Il est important que vous ___ à l'heure.",
      verb: "être",
      tense: "subjonctif",
      person: 4,
      answer: "soyez",
      explanation: "Après 'il est important que' → subjonctif."
    },
    {
      id: "sent5",
      sentence: "Demain, j'___ mon rapport pour 9 heures.",
      verb: "finir",
      tense: "futur",
      person: 0,
      answer: "finirai",
      explanation: "Action future avec 'demain' → futur simple."
    },
    {
      id: "sent6",
      sentence: "À cette époque, elle ___ dans une petite maison de campagne.",
      verb: "vivre",
      tense: "imparfait",
      person: 2,
      answer: "vivait",
      explanation: "Description d'une situation passée continue → imparfait."
    },
    {
      id: "sent7",
      sentence: "Je voudrais que tu me ___ la vérité.",
      verb: "dire",
      tense: "subjonctif",
      person: 1,
      answer: "dises",
      explanation: "Après 'je voudrais que' → subjonctif."
    },
    {
      id: "sent8",
      sentence: "Sans le GPS, nous nous ___ perdus.",
      verb: "être",
      tense: "conditionnel",
      person: 3,
      answer: "serions",
      explanation: "Hypothèse avec condition implicite → conditionnel présent."
    },
    {
      id: "sent9",
      sentence: "Ils ___ depuis deux heures quand le professeur est arrivé.",
      verb: "attendre",
      tense: "imparfait",
      person: 5,
      answer: "attendaient",
      explanation: "Action en cours (fond) interrompue par une action ponctuelle → imparfait."
    },
    {
      id: "sent10",
      sentence: "Bien qu'il ___ fatigué, il a continué à travailler.",
      verb: "être",
      tense: "subjonctif",
      person: 2,
      answer: "soit",
      explanation: "'Bien que' exige le subjonctif."
    },
  ],

  // ─── FLASHCARD DATA ────────────────────────────────────────────────────────

  flashcardSets: [
    {
      id: "frc1", title: "Déclencheurs du subjonctif",
      cards: [
        { front: "Il faut que...", back: "→ subjonctif\nEx: Il faut que tu viennes." },
        { front: "Bien que / quoique...", back: "→ subjonctif (concession)\nEx: Bien qu'il soit tard, continuons." },
        { front: "Pour que / afin que...", back: "→ subjonctif (but)\nEx: Pour qu'il comprenne, sois clair." },
        { front: "À moins que...", back: "→ subjonctif (exception)\nEx: À moins qu'il ne pleuve." },
        { front: "Avant que...", back: "→ subjonctif (antériorité)\nEx: Avant qu'il parte." },
        { front: "Je veux / voudrais que...", back: "→ subjonctif (volonté)\nEx: Je veux que tu saches." },
        { front: "Je suis content(e) que...", back: "→ subjonctif (sentiment)\nEx: Je suis content que tu sois là." },
        { front: "Je doute que...", back: "→ subjonctif (doute)\nEx: Je doute qu'il vienne." },
        { front: "Je pense que... (affirmatif)", back: "→ indicatif\nEx: Je pense qu'il a raison." },
        { front: "Je ne pense pas que...", back: "→ subjonctif\nEx: Je ne pense pas qu'il ait raison." },
      ]
    },
    {
      id: "frc2", title: "Imparfait vs Passé Composé",
      cards: [
        { front: "État, description, contexte (passé)", back: "→ IMPARFAIT\nEx: Il faisait beau. Elle était fatiguée." },
        { front: "Habitude / action répétée (passé)", back: "→ IMPARFAIT\nEx: Chaque matin, je courais. Autrefois, on vivait mieux." },
        { front: "Action en cours (fond du récit)", back: "→ IMPARFAIT\nEx: Pendant que je dormais..." },
        { front: "Action unique, terminée, délimitée", back: "→ PASSÉ COMPOSÉ\nEx: Hier, j'ai vu Marie." },
        { front: "Succession d'actions narratives", back: "→ PASSÉ COMPOSÉ\nEx: Il est entré, a souri et s'est assis." },
        { front: "Interruption d'une action de fond", back: "→ P.C. interrompt l'imparfait\nEx: Je lisais quand le téléphone a sonné." },
        { front: "Marqueurs de l'imparfait", back: "souvent, toujours, d'habitude, autrefois, chaque jour, quand j'étais jeune..." },
        { front: "Marqueurs du passé composé", back: "hier, soudain, tout à coup, ce matin-là, une fois, l'an dernier..." },
      ]
    },
    {
      id: "frc3", title: "Accord du participe passé",
      cards: [
        { front: "Avec AVOIR : accord avec quoi ?", back: "Avec le COD s'il est AVANT le verbe.\nEx: Les lettres que j'ai écrites." },
        { front: "Avec AVOIR : COD après le verbe ?", back: "Pas d'accord.\nEx: J'ai écrit des lettres." },
        { front: "Avec ÊTRE : accord avec quoi ?", back: "Avec le SUJET.\nEx: Elle est partie. Ils sont arrivés." },
        { front: "Verbes toujours avec ÊTRE", back: "aller, venir, partir, arriver, naître, mourir, rester, tomber, monter, descendre, entrer, sortir, passer, retourner + tous les pronominaux" },
        { front: "Verbes pronominaux : accord ?", back: "Accord avec le sujet en général.\nEx: Elles se sont levées tôt.\nSauf si COI précède : Elles se sont lavé les mains." },
      ]
    },
    {
      id: "frc4", title: "Pronoms relatifs",
      cards: [
        { front: "QUI", back: "Sujet du verbe relatif.\nEx: L'homme qui parle est mon frère." },
        { front: "QUE / QU'", back: "COD du verbe relatif.\nEx: Le livre que je lis est passionnant." },
        { front: "DONT", back: "Remplace 'de + nom' (COI, complément de nom).\nEx: Le film dont tu parles. La ville dont je suis originaire." },
        { front: "OÙ", back: "Lieu ou moment.\nEx: La ville où je vis. Le jour où tu es né." },
        { front: "LEQUEL / LAQUELLE / LESQUELS / LESQUELLES", back: "Après une préposition (autre que 'de').\nEx: La table sur laquelle tu poses tes affaires." },
        { front: "CE QUI / CE QUE / CE DONT", back: "Antécédent indéfini.\nEx: Je ne comprends pas ce qui se passe. Dis-moi ce que tu veux. Voilà ce dont j'ai besoin." },
      ]
    },
    {
      id: "frc5", title: "Expressions idiomatiques B2",
      cards: [
        { front: "avoir beau + infinitif", back: "= avoir essayé en vain\nEx: Il a beau chercher, il ne trouve rien." },
        { front: "ne... que", back: "= seulement\nEx: Je n'ai que vingt euros sur moi." },
        { front: "à peine... que", back: "= aussitôt que\nEx: À peine arrivé, il a voulu repartir." },
        { front: "c'est en -ant que", back: "= la façon de faire qqch\nEx: C'est en forgeant qu'on devient forgeron." },
        { front: "quitte à + infinitif", back: "= même si cela implique de\nEx: Je le ferai, quitte à travailler toute la nuit." },
        { front: "ne pas manquer de + infinitif", back: "= assurément faire qqch\nEx: Je ne manquerai pas de vous contacter." },
        { front: "avoir du mal à + infinitif", back: "= trouver difficile de\nEx: J'ai du mal à comprendre ce texte." },
        { front: "se rendre compte de/que", back: "= réaliser\nEx: Je me rends compte que c'était une erreur." },
      ]
    }
  ],

  // ─── CONJUGATION TIPS & TRICKS ────────────────────────────────────────────
  // Each tense entry has:
  //   title        – display name
  //   usage        – when to use this tense (1-2 sentences)
  //   trick        – quick mnemonic / shortcut
  //   formation    – step-by-step formation rule
  //   endings      – { group_label: [je, tu, il, nous, vous, ils] }
  //   irregulars   – notable irregular verbs to watch for
  //   examples     – short example sentences

  tenseTips: {

    présent: {
      title: "Présent de l'Indicatif",
      usage: "Actions qui se passent maintenant, vérités générales, habitudes actuelles.",
      trick: "🔑 « vous » se termine presque toujours par -ez (sauf êtes, faites, dites). « nous » se termine toujours par -ons (sauf sommes).",
      formation: [
        "Verbes en -ER (1er groupe) : radical + -e / -es / -e / -ons / -ez / -ent",
        "→ Radical = infinitif sans -er (parler → parl-)",
        "",
        "Verbes en -IR (2e groupe) : radical + -is / -is / -it / -issons / -issez / -issent",
        "→ Radical = infinitif sans -ir (finir → fin-), + -iss- pour pluriel",
        "",
        "Verbes en -RE (3e groupe) : radical + -ds / -ds / -d / -ons / -ez / -ent",
        "→ Radical = infinitif sans -re (vendre → vend-)",
        "",
        "⚠️ Verbes en -ger (manger) : mangEons (garder le E pour maintenir le son /ʒ/)",
        "⚠️ Verbes en -cer (commencer) : commençons (cédille pour maintenir le son /s/)",
        "⚠️ Verbes doublant la consonne (appeler) : j'appelle, tu appelles, il appelle",
      ],
      endings: {
        "-ER (parler)":  ["parle",   "parles",   "parle",   "parlons",   "parlez",   "parlent"],
        "-IR (finir)":   ["finis",   "finis",    "finit",   "finissons", "finissez", "finissent"],
        "-RE (vendre)":  ["vends",   "vends",    "vend",    "vendons",   "vendez",   "vendent"],
      },
      irregulars: [
        { verb: "être",    forms: ["suis", "es", "est", "sommes", "êtes", "sont"] },
        { verb: "avoir",   forms: ["ai",   "as", "a",   "avons",  "avez", "ont"] },
        { verb: "aller",   forms: ["vais", "vas", "va",  "allons", "allez","vont"] },
        { verb: "faire",   forms: ["fais", "fais","fait","faisons","faites","font"] },
        { verb: "pouvoir", forms: ["peux", "peux","peut","pouvons","pouvez","peuvent"] },
        { verb: "vouloir", forms: ["veux", "veux","veut","voulons","voulez","veulent"] },
        { verb: "venir",   forms: ["viens","viens","vient","venons","venez","viennent"] },
        { verb: "prendre", forms: ["prends","prends","prend","prenons","prenez","prennent"] },
      ],
      examples: [
        "Je parle français tous les jours.",
        "Il fait beau aujourd'hui.",
        "Nous allons au marché le samedi.",
      ],
    },

    imparfait: {
      title: "Imparfait",
      usage: "Description d'un état passé, habitude répétée dans le passé, action de fond interrompue par une autre.",
      trick: "🔑 Prenez la forme NOUS du présent → enlevez -ONS → ajoutez les terminaisons. Exception unique : être → ét-",
      formation: [
        "Étape 1 : Trouvez la forme NOUS du présent",
        "  parler → nous parlons → radical : parl-",
        "  finir  → nous finissons → radical : finiss-",
        "  faire  → nous faisons  → radical : fais-",
        "  être   → EXCEPTION : radical ét-",
        "",
        "Étape 2 : Ajoutez les terminaisons de l'imparfait :",
        "  -ais / -ais / -ait / -ions / -iez / -aient",
        "",
        "Astuce mémoire : les terminaisons contiennent toujours -ai-",
        "(sauf -ions et -iez pour nous/vous)",
      ],
      endings: {
        "Toutes conjugaisons": ["-ais", "-ais", "-ait", "-ions", "-iez", "-aient"],
        "parler":  ["parlais", "parlais", "parlait", "parlions", "parliez", "parlaient"],
        "finir":   ["finissais","finissais","finissait","finissions","finissiez","finissaient"],
        "être ⚠️": ["étais", "étais", "était", "étions", "étiez", "étaient"],
      },
      irregulars: [
        { verb: "être ⚠️ unique", forms: ["étais","étais","était","étions","étiez","étaient"] },
      ],
      examples: [
        "Quand j'étais enfant, j'habitais à Lyon.",
        "Il pleuvait et nous regardions la télé.",
        "Elle lisait pendant qu'il cuisinait.",
      ],
    },

    passé_composé: {
      title: "Passé Composé",
      usage: "Actions passées uniques, terminées, délimitées dans le temps. Séquence narrative d'événements.",
      trick: "🔑 avoir/être (présent) + participe passé. Les 17 verbes de déplacement/état + tous les pronominaux prennent ÊTRE.",
      formation: [
        "Formation : auxiliaire (présent) + participe passé",
        "",
        "Auxiliaire AVOIR (la majorité des verbes) :",
        "  j'ai / tu as / il a / nous avons / vous avez / ils ont + PP",
        "",
        "Auxiliaire ÊTRE (17 verbes + tous les pronominaux) :",
        "  je suis / tu es / il est / nous sommes / vous êtes / ils sont + PP",
        "  ⚠️ Le participe passé s'accorde avec le SUJET (genre + nombre)",
        "",
        "Formation du participe passé :",
        "  -ER → -É  (parler → parlé, aller → allé)",
        "  -IR (2e groupe) → -I  (finir → fini, choisir → choisi)",
        "  -RE → -U  (vendre → vendu, attendre → attendu)",
        "  Irréguliers : être → été / avoir → eu / faire → fait",
        "                 venir → venu / voir → vu / mettre → mis",
        "                 prendre → pris / dire → dit / écrire → écrit",
        "                 lire → lu / boire → bu / conduire → conduit",
      ],
      endings: {
        "avec AVOIR": ["ai + PP", "as + PP", "a + PP", "avons + PP", "avez + PP", "ont + PP"],
        "avec ÊTRE":  ["suis + PP(e)", "es + PP(e)", "est + PP(e)", "sommes + PP(e)s", "êtes + PP(e)(s)", "sont + PP(e)s"],
      },
      irregulars: [
        { verb: "Verbes avec ÊTRE", forms: ["aller","venir","partir","arriver","entrer","sortir","naître","mourir","rester","tomber","monter","descendre","retourner","passer","devenir","revenir","rentrer"] },
      ],
      mnemonic: {
        title: "Moyen mnémotechnique — La Maison d'ÊTRE",
        text: "Imaginez une maison : on Naît (naître), on Entre, on Monte, on Descend, on Reste, on Sort, on Revient, on Tombe, on Part, on Arrive, on Retourne, on Devient, on Va (aller), on Vient, on Meurt (mourir).",
      },
      examples: [
        "Hier, j'ai mangé une pizza.",
        "Elle est arrivée en retard ce matin.",
        "Ils se sont levés tôt pour partir.",
      ],
    },

    futur: {
      title: "Futur Simple",
      usage: "Actions futures certaines ou probables. Promesses, prédictions, instructions.",
      trick: "🔑 Infinitif + terminaisons d'AVOIR (ai/as/a/ons/ez/ont). Pour les -RE, enlevez le -e final avant d'ajouter.",
      formation: [
        "Règle générale :",
        "  Infinitif + -ai / -as / -a / -ons / -ez / -ont",
        "",
        "  parler + ai → parlerai, parleras, parlera...",
        "  finir  + ai → finirai, finiras, finira...",
        "  vendre → vendre → vendr- + ai → vendrai ⚠️ (enlever le -e)",
        "",
        "Radicaux irréguliers (à mémoriser absolument) :",
        "  être  → ser-   (je serai)    avoir → aur-   (j'aurai)",
        "  aller → ir-    (j'irai)      faire → fer-   (je ferai)",
        "  venir → viendr-(je viendrai) voir  → verr-  (je verrai)",
        "  pouvoir→pourr- (je pourrai)  vouloir→voudr- (je voudrai)",
        "  devoir → devr- (je devrai)   savoir → saur- (je saurai)",
        "  tenir → tiendr-(je tiendrai) courir→ courr- (je courrai)",
        "  mourir→ mourr- (je mourrai)",
      ],
      endings: {
        "Terminaisons": ["-ai", "-as", "-a", "-ons", "-ez", "-ont"],
        "parler": ["parlerai","parleras","parlera","parlerons","parlerez","parleront"],
        "être ⚠️": ["serai","seras","sera","serons","serez","seront"],
        "avoir ⚠️": ["aurai","auras","aura","aurons","aurez","auront"],
      },
      irregulars: [
        { verb: "être → ser-",   forms: ["serai","seras","sera","serons","serez","seront"] },
        { verb: "avoir → aur-",  forms: ["aurai","auras","aura","aurons","aurez","auront"] },
        { verb: "aller → ir-",   forms: ["irai","iras","ira","irons","irez","iront"] },
        { verb: "faire → fer-",  forms: ["ferai","feras","fera","ferons","ferez","feront"] },
        { verb: "venir → viendr-",forms: ["viendrai","viendras","viendra","viendrons","viendrez","viendront"] },
        { verb: "voir → verr-",  forms: ["verrai","verras","verra","verrons","verrez","verront"] },
        { verb: "pouvoir → pourr-",forms: ["pourrai","pourras","pourra","pourrons","pourrez","pourront"] },
      ],
      examples: [
        "Demain, je partirai tôt.",
        "L'année prochaine, nous irons en France.",
        "Il sera médecin un jour.",
      ],
    },

    conditionnel: {
      title: "Conditionnel Présent",
      usage: "Hypothèses (Si + imparfait → conditionnel). Demandes polies. Informations non confirmées.",
      trick: "🔑 RADICAL du futur + TERMINAISONS de l'imparfait. C'est littéralement « le futur du passé ».",
      formation: [
        "Règle :",
        "  Radical du FUTUR + -ais / -ais / -ait / -ions / -iez / -aient",
        "",
        "  parler → parler- (futur) + ais = parlerais",
        "  être   → ser-    (futur) + ais = serais",
        "  avoir  → aur-    (futur) + ais = aurais",
        "  aller  → ir-     (futur) + ais = irais",
        "  faire  → fer-    (futur) + ais = ferais",
        "",
        "Si + imparfait → conditionnel présent :",
        "  « Si j'avais plus de temps, je voyagerais. »",
        "  Si + plus-que-parfait → conditionnel passé :",
        "  « Si j'avais su, j'aurais agi différemment. »",
        "",
        "Emploi poli :",
        "  Je voudrais un café, s'il vous plaît.",
        "  Pourriez-vous m'aider ?",
        "  Il faudrait revoir ce point.",
      ],
      endings: {
        "Terminaisons": ["-ais","-ais","-ait","-ions","-iez","-aient"],
        "parler": ["parlerais","parlerais","parlerait","parlerions","parleriez","parleraient"],
        "être ⚠️": ["serais","serais","serait","serions","seriez","seraient"],
      },
      irregulars: [
        { verb: "être → ser-",   forms: ["serais","serais","serait","serions","seriez","seraient"] },
        { verb: "avoir → aur-",  forms: ["aurais","aurais","aurait","aurions","auriez","auraient"] },
        { verb: "aller → ir-",   forms: ["irais","irais","irait","irions","iriez","iraient"] },
        { verb: "faire → fer-",  forms: ["ferais","ferais","ferait","ferions","feriez","feraient"] },
        { verb: "pouvoir → pourr-",forms: ["pourrais","pourrais","pourrait","pourrions","pourriez","pourraient"] },
        { verb: "vouloir → voudr-",forms: ["voudrais","voudrais","voudrait","voudrions","voudriez","voudraient"] },
      ],
      examples: [
        "Si j'avais de l'argent, j'achèterais une maison.",
        "Vous devriez consulter un médecin.",
        "Selon les médias, il serait coupable.",
      ],
    },

    subjonctif: {
      title: "Subjonctif Présent",
      usage: "Obligation, doute, émotion, volonté, but, concession — après des déclencheurs spécifiques.",
      trick: "🔑 Prenez la forme ILS/ELLES du présent → enlevez -ENT → ajoutez -e/-es/-e. Pour NOUS/VOUS → utilisez l'imparfait.",
      formation: [
        "Méthode en 2 étapes :",
        "  1. Forme ILS du présent → enlever -ENT",
        "     parler : ils parlent → parl-",
        "     finir  : ils finissent → finiss-",
        "     vendre : ils vendent → vend-",
        "     prendre: ils prennent → prenn-",
        "     venir  : ils viennent → vienn-",
        "",
        "  2. Ajouter : -e / -es / -e / -ions / -iez / -ent",
        "     ⚠️ NOUS et VOUS = mêmes formes qu'à l'imparfait !",
        "",
        "Déclencheurs du subjonctif :",
        "  il faut que • bien que • pour que • avant que",
        "  à moins que • afin que • jusqu'à ce que",
        "  vouloir que • souhaiter que • craindre que",
        "  être content/triste/surpris que...",
        "  douter que • ne pas penser que",
        "",
        "Irréguliers absolus (à mémoriser) :",
        "  être   → sois / sois / soit / soyons / soyez / soient",
        "  avoir  → aie / aies / ait / ayons / ayez / aient",
        "  aller  → aille / ailles / aille / allions / alliez / aillent",
        "  faire  → fasse / fasses / fasse / fassions / fassiez / fassent",
        "  pouvoir→ puisse / puisses / puisse / puissions / puissiez / puissent",
        "  savoir → sache / saches / sache / sachions / sachiez / sachent",
        "  vouloir→ veuille / veuilles / veuille / voulions / vouliez / veuillent",
      ],
      endings: {
        "Terminaisons": ["-e","-es","-e","-ions","-iez","-ent"],
        "parler": ["parle","parles","parle","parlions","parliez","parlent"],
        "finir":  ["finisse","finisses","finisse","finissions","finissiez","finissent"],
        "être ⚠️":["sois","sois","soit","soyons","soyez","soient"],
        "avoir ⚠️":["aie","aies","ait","ayons","ayez","aient"],
      },
      irregulars: [
        { verb: "être ⚠️",   forms: ["sois","sois","soit","soyons","soyez","soient"] },
        { verb: "avoir ⚠️",  forms: ["aie","aies","ait","ayons","ayez","aient"] },
        { verb: "aller ⚠️",  forms: ["aille","ailles","aille","allions","alliez","aillent"] },
        { verb: "faire ⚠️",  forms: ["fasse","fasses","fasse","fassions","fassiez","fassent"] },
        { verb: "pouvoir ⚠️",forms: ["puisse","puisses","puisse","puissions","puissiez","puissent"] },
        { verb: "savoir ⚠️", forms: ["sache","saches","sache","sachions","sachiez","sachent"] },
        { verb: "vouloir ⚠️",forms: ["veuille","veuilles","veuille","voulions","vouliez","veuillent"] },
      ],
      examples: [
        "Il faut que tu viennes demain.",
        "Bien qu'il soit fatigué, il continue.",
        "Je veux que vous sachiez la vérité.",
      ],
    },

    impératif: {
      title: "Impératif",
      usage: "Ordres, conseils, instructions, demandes directes. Trois formes seulement : TU, NOUS, VOUS.",
      trick: "🔑 Utilisez le présent de l'indicatif sans sujet. Pour les -ER : enlevez le -S de la forme TU (parles → parle!).",
      formation: [
        "Règle générale :",
        "  Forme TU du présent (sans sujet) → pour les -ER : enlever le -s final",
        "  Forme NOUS du présent (sans sujet)",
        "  Forme VOUS du présent (sans sujet)",
        "",
        "  parler : (tu) parles → Parle ! / Parlons ! / Parlez !",
        "  finir  : (tu) finis  → Finis ! / Finissons ! / Finissez !",
        "  vendre : (tu) vends  → Vends ! / Vendons ! / Vendez !",
        "",
        "⚠️ Exception : garder le -s devant -y et -en",
        "  Va ! mais : Vas-y ! (liaison euphonique)",
        "  Mange ! mais : Manges-en !",
        "",
        "Irréguliers :",
        "  être   → sois / soyons / soyez",
        "  avoir  → aie / ayons / ayez",
        "  savoir → sache / sachons / sachez",
        "  vouloir→ veuille / veuillons / veuillez (très formel)",
        "",
        "Forme négative : Ne + verbe + pas",
        "  Ne parle pas ! Ne mangeons pas ça !",
      ],
      endings: {
        "-ER (parler)": ["—", "Parle !", "—", "Parlons !", "Parlez !", "—"],
        "-IR (finir)":  ["—", "Finis !","—", "Finissons !","Finissez !","—"],
        "-RE (vendre)": ["—", "Vends !","—", "Vendons !",  "Vendez !",  "—"],
        "être ⚠️":      ["—", "Sois !", "—", "Soyons !",  "Soyez !",  "—"],
      },
      irregulars: [
        { verb: "être ⚠️",   forms: [null,"sois",null,"soyons","soyez",null] },
        { verb: "avoir ⚠️",  forms: [null,"aie",null,"ayons","ayez",null] },
        { verb: "savoir ⚠️", forms: [null,"sache",null,"sachons","sachez",null] },
        { verb: "vouloir ⚠️",forms: [null,"veuille",null,"veuillons","veuillez",null] },
      ],
      examples: [
        "Parle plus lentement, s'il te plaît !",
        "Soyez à l'heure demain !",
        "Ne mangeons pas trop sucré.",
      ],
    },

  },

  // ─── METADATA ─────────────────────────────────────────────────────────────

  meta: {
    version: "1.0.0",
    source: "Curated from Académie française conjugation data + B2 grammar corpus",
    verbCount: 47,
    grammarExerciseCount: 27,
    sentenceExerciseCount: 10,
    flashcardSetCount: 5,
    lastUpdated: "2026-05"
  }
};

// Helper: get all verb names
DB.getVerbList = () => Object.keys(DB.verbs);

// Helper: get verb by name
DB.getVerb = (name) => DB.verbs[name] || null;

// Helper: get verbs by tag
DB.getVerbsByTag = (tag) => Object.entries(DB.verbs)
  .filter(([, v]) => v.tags && v.tags.includes(tag))
  .map(([name]) => name);

// Helper: get a random non-null conjugation for a verb/tense
DB.getConjugation = (verbName, tense, personIdx) => {
  const verb = DB.verbs[verbName];
  if (!verb) return null;
  const t = verb.tenses[tense];
  if (!t) return null;
  return t[personIdx];
};
