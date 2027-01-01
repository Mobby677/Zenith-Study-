/* ===== DROIT, PARTIE 4 ===== */
chapter({ id:"d4", course:"droit", n:"4", t:"Le droit des biens : classification, copropriété, possession",
  themes:{ not:"Biens et patrimoine", cla:"Classer un bien", imm:"Meubles et immeubles", esp:"Choses d’espèce et de genre", cop:"Copropriété", dro:"Droits réels", pos:"Possession et détention" },
  prof:{ intro:"Partie très « cas pratique » : chaque classification du syllabus se termine par un <b>intérêt pratique</b> (le vol, la perte de la chose, la publicité, la vente). C’est là que la question va te chercher.", ...PROFD,
    absent:"Attention au vocabulaire : ton syllabus parle parfois de « propriété commune » pour les choses communes, de « copropriété réservataire » pour la copropriété forcée et de « possession conjointe » pour la jonction des possessions. J’utilise les termes juridiques habituels. Il annonce aussi huit droits réels, mais n’en liste que sept : il manque le gage." } });

qcm("p1", "P|Chose sans maître", "cla", `Tu ramasses des champignons dans une forêt où la cueillette est permise. Comment en deviens-tu propriétaire ?`,
 ["Par un contrat avec la commune","Par occupation d’une chose sans maître","Par prescription, après 30 ans","Tu n’en deviens jamais propriétaire"], 1, `Une <i>res nullius</i> n’a pas de propriétaire. La prise de possession effective suffit.`,
 ["Aucun contrat n’est conclu.","Bonne réponse.","L’occupation joue tout de suite.","L’occupation crée la propriété."],
 "Chose sans maître + prise en main = propriété immédiate.");
qcm("p2", "P|Meubles sur le trottoir", "cla", `Pendant un incendie, une famille sort ses meubles sur le trottoir. Un passant emporte une chaise. Comment qualifier son acte ?`,
 ["Une occupation, la chaise est sans maître","Un vol, la chaise a toujours un propriétaire","Une invention, comme pour un trésor","Une acquisition de bonne foi"], 1, `La famille a déposé la chaise volontairement, mais pas <b>librement</b> : les circonstances l’y ont forcée. La chaise reste appropriée.`,
 ["Il faudrait un abandon volontaire <b>et</b> libre.","Bonne réponse.","Un trésor est caché et son propriétaire inconnu.","Le passant sait que la chaise n’est pas à lui."],
 "Abandon = volontaire <b>et</b> libre <b>et</b> par le propriétaire. S’il manque un mot, c’est un vol.");
qcm("p3", "P|Choses communes", "cla", `Quel énoncé sur les choses communes, comme l’eau d’une rivière, est exact ?`,
 ["Elles appartiennent à la commune","Elles appartiennent au premier occupant","On peut s’en approprier une certaine quantité","Leur usage ne peut pas être réglementé"], 2, `Un seau d’eau, oui ; la rivière entière, non (article 3.43).`,
 ["Elles n’appartiennent à <b>personne</b>. Les choses <b>publiques</b> appartiennent à l’autorité.","On ne peut pas les approprier dans leur intégralité.","Bonne réponse.","Des lois encadrent leur usage."],
 "Communes : à personne. Publiques : à l’autorité.");
qcm("p4", "P|Le patrimoine", "not", `Une personne n’a que des dettes. A-t-elle un patrimoine ?`,
 ["Non, il faut au moins un bien","Non, le patrimoine ne contient que l’actif","Oui, mais seulement si un juge le constate","Oui, toute personne a un patrimoine"], 3, `Le patrimoine contient l’actif <b>et</b> le passif. Une personne, un patrimoine.`,
 ["Le patrimoine existe même sans bien.","Il contient aussi les obligations.","Aucune décision n’est nécessaire.","Bonne réponse."],
 "Une personne = un seul patrimoine, dont le contenu varie.");
qcm("p5", "P|Garantie générale", "not", `Un débiteur ne paie pas. Son créancier n’a ni gage, ni hypothèque, ni caution. Que peut-il faire ?`,
 ["Rien, faute de sûreté","Faire saisir les biens du débiteur","Se servir lui-même chez le débiteur","Réclamer la dette à la famille du débiteur"], 1, `Le patrimoine du débiteur est la <b>sûreté générale</b> de ses créanciers, de plein droit.`,
 ["La garantie générale existe toujours.","Bonne réponse.","Personne ne se fait justice soi-même.","Elle n’est pas engagée."],
 "Toute dette engage tout le patrimoine.");
qcm("p6", "P|Perte d’une chose d’espèce", "esp", `Tu empruntes un vase ancien, unique. La foudre incendie ta maison et le vase est détruit, sans faute de ta part. Que dois-tu au prêteur ?`,
 ["Rien, tu es libéré","Un vase équivalent","La valeur du vase en argent","La moitié de sa valeur"], 0, `Chose <b>d’espèce</b> perdue par cas fortuit : le débiteur est libéré, le <b>créancier</b> supporte le risque.`,
 ["Bonne réponse.","Un vase unique ne se remplace pas.","Ce serait vrai en cas de <b>faute</b>.","Le risque ne se partage pas."],
 "Espèce + cas fortuit → débiteur libéré.");
qcm("p7", "P|Perte d’une chose de genre", "esp", `Tu dois livrer 100 kg de sucre. Ton stock est détruit par une inondation. Es-tu libéré ?`,
 ["Oui, c’est un cas de force majeure","Oui, si le créancier est d’accord","Non, les genres ne périssent pas","Non, sauf si tu étais assuré"], 2, `Tu peux toujours te procurer du sucre équivalent : le <b>débiteur</b> supporte le risque.`,
 ["La force majeure libère pour une chose d’espèce.","La règle ne dépend pas de son accord.","Bonne réponse.","L’assurance ne change pas l’obligation."],
 "Genre → le débiteur doit toujours livrer.");
qcm("p8", "P|Moment du transfert", "esp", `Tu achètes 2 tonnes de blé à prendre dans un silo. Quand deviens-tu propriétaire ?`,
 ["À l’échange des consentements","Au paiement du prix","À la signature devant notaire","Lors de la pesée du blé"], 3, `Pour une chose de genre, la propriété passe à la <b>spécification</b> : pesée, mesure, étiquetage.`,
 ["Vrai pour une chose d’<b>espèce</b>.","Le paiement ne transfère pas la propriété.","Aucun acte notarié pour du blé.","Bonne réponse."],
 "Espèce : au consentement. Genre : à la spécification.");
qcm("p9", "P|Immeuble par destination", "imm", `Un agriculteur <b>locataire</b> de sa ferme utilise son propre tracteur pour l’exploiter. Le tracteur est-il un immeuble par destination ?`,
 ["Oui, il sert à l’exploitation","Oui, comme tout matériel agricole","Non, les deux propriétaires sont différents","Non, un tracteur n’est jamais immeuble"], 2, `Il faut que le meuble et l’immeuble appartiennent à la <b>même personne</b>.`,
 ["Cette condition est nécessaire, mais pas suffisante.","Il manque l’unité de propriétaire.","Bonne réponse.","Il le serait si l’agriculteur était propriétaire de la ferme."],
 "Destination : affecté à l’immeuble <b>et</b> même propriétaire.");
const NATB = ["Immeuble par nature","Immeuble par incorporation","Immeuble par destination","Immeuble par l’objet","Meuble par nature","Meuble par anticipation","Meuble par l’objet"];
calc("p10", "P|Classer sept biens", "imm", 5, `Quelle est la nature de chaque bien ?`,
 [["Biens", [["Un terrain", { opt:NATB, v:0 }], ["Une maison bâtie sur ce terrain", { opt:NATB, v:1 }], ["Le mobilier d’un hôtel, au propriétaire de l’hôtel", { opt:NATB, v:2 }], ["Un droit d’usufruit sur un appartement", { opt:NATB, v:3 }], ["Une voiture", { opt:NATB, v:4 }], ["Des arbres sur pied vendus pour être abattus", { opt:NATB, v:5 }], ["Un droit de gage sur une machine", { opt:NATB, v:6 }]],
  `Les <b>droits</b> prennent la nature de leur objet. L’anticipation tient compte d’un détachement futur, dans un délai raisonnable. Tout ce qui n’est pas immeuble est meuble : catégorie <b>résiduelle</b>.`]],
 "Un droit ? Regarde sur quoi il porte.");
qcm("p11", "P|Vente non transcrite", "imm", `Une vente d’immeuble n’a pas été transcrite. Quelle est sa valeur ?`,
 ["Nulle, même entre les parties","Valable et opposable à tous","Valable, mais inopposable aux tiers","Valable seulement si un juge la confirme"], 2, `La transcription est une condition d’<b>opposabilité</b>, pas de validité.`,
 ["Le contrat existe entre les parties.","Les tiers de bonne foi, titulaires d’un droit concurrent, peuvent l’ignorer.","Bonne réponse.","Aucun jugement n’est nécessaire."],
 "Validité : entre nous. Opposabilité : envers les autres.");
qcm("p12", "P|Registre des hypothèques", "imm", `Un vendeur demande en justice l’annulation d’une vente déjà transcrite. Quelle formalité avertit les tiers ?`,
 ["La transcription","L’inscription","La mention marginale","La spécification"], 2, `Elle signale qu’une action menace l’acte transcrit.`,
 ["Elle publie les actes de transfert.","Elle publie les hypothèques.","Bonne réponse.","Elle concerne les choses de genre."],
 "Transcription : vente. Inscription : hypothèque. Mention marginale : procès.");
calc("p13", "P|Lésion de plus de 7/12", "imm", 4, `Un immeuble vaut 240.000 €. Son propriétaire, pressé, le vend trop bon marché.`,
 [["Au-dessous de quel prix peut-il invoquer la lésion ?", [["Prix (€)", 100000]], `La lésion dépasse 7/12 si le prix est inférieur à 5/12 de la valeur : $240000*5/12 = 100000$.`],
  ["Il l’a vendu 110.000 €. Peut-il agir ?", [["Réponse", { opt:["Oui","Non"], v:1 }]], `110.000 € dépassent 100.000 €. La perte est de 130.000 €, moins que les 140.000 € exigés.`]],
 "Lésion de plus de 7/12 = vendu moins de 5/12 du prix normal.");
qcm("p14", "P|Accessoires", "cla", `Tu achètes une maison. Le compromis ne parle pas des clés. Le vendeur doit-il te les remettre ?`,
 ["Non, il fallait le prévoir par écrit","Non, sauf supplément de prix","Oui, si le notaire l’ordonne","Oui, l’accessoire suit le principal"], 3, `Sauf clause contraire, la vente d’un bien comprend ses accessoires. L’exécution de <b>bonne foi</b> l’impose aussi.`,
 ["C’est l’exclusion qui doit être prévue.","Les clés sont comprises.","La règle vient du Code civil.","Bonne réponse."],
 "Accessoire : même propriétaire, attaché au bien ou utile à son exploitation.");
qcm("p15", "P|Agir seul en indivision", "cop", `Deux sœurs possèdent une maison en indivision. Lequel de ces actes l’une peut-elle faire <b>seule</b> ?`,
 ["Louer la maison pour neuf ans","Hypothéquer la maison","Vendre la maison","Déclarer un sinistre à l’assureur"], 3, `C’est un acte purement <b>conservatoire</b>.`,
 ["Acte d’administration : accord de tous.","Acte de disposition : accord de tous.","Acte de disposition : accord de tous.","Bonne réponse."],
 "Seul : conserver, ou gérer l’urgence. Ensemble : louer, rénover, vendre.");
qcm("p16", "P|Sortir de l’indivision", "cop", `Trois héritiers sont en copropriété ordinaire. L’un veut partir, les autres refusent. Que peut-il faire ?`,
 ["Attendre l’accord unanime","Attendre 30 ans","Demander le partage à tout moment","Rien, l’indivision est définitive"], 2, `« Nul ne peut être contraint de rester en indivision. » La règle est d’ordre public.`,
 ["Aucun accord n’est requis.","Aucun délai n’est requis.","Bonne réponse.","Ce serait vrai en copropriété <b>forcée</b>."],
 "Exception : le pacte d’indivision, 5 ans maximum, renouvelable.");
calc("p17", "P|Droits et charges en indivision", "cop", 6, `Lou et Max achètent une maison. L’acte précise : 65 % pour Lou, 35 % pour Max. La toiture coûte 20.000 €. La maison pourrait être louée 1.000 € par mois.`,
 [["Part de chacun dans la toiture ?", [["Lou (€)", 13000], ["Max (€)", 7000]], `Les charges suivent les parts : $0,65*20000$ et $0,35*20000$.`],
  ["Lou occupe seule la maison. Quelle indemnité d’occupation mensuelle doit-elle à Max ?", [["€ par mois", 350]], `Max est privé de sa part de jouissance : $0,35*1000$.`],
  ["Si l’acte n’avait rien dit, quelle aurait été la part de Max ?", [["En %", 50]], `Les parts sont <b>présumées égales</b>, sauf preuve contraire.`]],
 "Droits et charges : au prorata des parts.");
qcm("p18", "P|Copropriété forcée", "cop", `Le propriétaire d’un appartement veut sortir de l’indivision qui porte sur l’ascenseur. Est-ce possible ?`,
 ["Oui, à tout moment","Oui, après 5 ans","Oui, avec l’accord du syndic","Non, elle est forcée"], 3, `Les parties communes sont l’accessoire de l’appartement : on ne peut pas en demander le partage. Elles se vendent <b>avec</b> l’appartement.`,
 ["Règle de la copropriété ordinaire.","C’est la durée du pacte d’indivision ordinaire.","Le syndic gère, il ne peut pas autoriser cela.","Bonne réponse."],
 "Ordinaire : précaire. Forcée : durable.");
qcm("p19", "P|Créer un droit réel", "dro", `Deux voisins veulent inventer par contrat un nouveau droit réel. Est-ce possible ?`,
 ["Non, seule la loi peut en créer","Oui, par liberté contractuelle","Oui, avec un acte notarié","Non, sauf accord de la commune"], 0, `Article 3.3 du Code civil : seul le <b>législateur</b> crée des droits réels. La liste est fermée. Pour les droits de <b>créance</b>, au contraire, la liberté contractuelle est entière.`,
 ["Bonne réponse.","Elle vaut pour les droits de créance.","La forme ne suffit pas.","La commune n’a pas ce pouvoir."],
 "Droits réels : liste fermée. Créances : liberté.");
qcm("p20", "P|Réel ou de créance", "dro", `Quel droit suit l’immeuble, même s’il change de propriétaire ?`,
 ["Une créance de loyer","Une servitude de passage","Une reconnaissance de dette","Une créance de salaire"], 1, `Un droit réel porte sur la <b>chose</b> : l’obligation pèse sur celui qui la possède à ce moment-là.`,
 ["Elle vise une personne : le locataire.","Bonne réponse.","Elle vise le débiteur.","Elle vise l’employeur."],
 "Réel : un droit sur une chose. Créance : un droit contre une personne.");
qcm("p21", "P|Possesseur ou détenteur", "pos", `Un locataire occupe un appartement depuis 40 ans. Quelle est sa situation ?`,
 ["Possesseur, car il a l’usage du bien","Détenteur, car il n’a pas l’<i>animus</i>","Propriétaire, par prescription","Possesseur de mauvaise foi"], 1, `Il a le <i>corpus</i>, mais son contrat reconnaît le droit d’un autre. Il est présumé rester détenteur.`,
 ["L’usage est le <i>corpus</i> : il manque l’intention.","Bonne réponse.","Un détenteur ne prescrit pas.","Il n’est pas possesseur du tout."],
 "Possession = <i>corpus</i> + <i>animus</i>. Un contrat de restitution exclut l’<i>animus</i>.");
const VIC = ["Discontinuité","Violence","Clandestinité","Équivoque"];
calc("p22", "P|Trouver le vice", "pos", 4, `Quel vice empêche ces possessions de produire leurs effets ?`,
 [["Situations", [["Il cache le tableau dans sa cave", { opt:VIC, v:2 }], ["Il a pris la moto par la force", { opt:VIC, v:1 }], ["Il utilise le champ une fois tous les dix ans", { opt:VIC, v:0 }], ["Il habite chez son ami et tond la pelouse : propriétaire ou invité ?", { opt:VIC, v:3 }]],
  `Possession <b>utile</b> : continue, paisible, publique et non équivoque (article 3.21). Ces qualités sont <b>présumées</b>. Une possession viciée ne produit ses effets que lorsque le vice a cessé.`]],
 "Quatre qualités : continue, paisible, publique, non équivoque.");
qcm("p23", "P|Vendre et rester", "pos", `Hugo vend son appartement et continue à l’occuper comme locataire. Que devient-il ?`,
 ["De possesseur, il devient détenteur","De détenteur, il devient possesseur","Il reste possesseur","Il n’a plus aucun lien avec le bien"], 0, `C’est le <b>constitut possessoire</b> : il garde le <i>corpus</i>, mais perd l’<i>animus</i>.`,
 ["Bonne réponse.","C’est l’opération inverse.","Il reconnaît désormais le droit de l’acheteur.","Il garde la maîtrise matérielle du bien."],
 "Constitut possessoire : possesseur → détenteur.");
qcm("p24", "P|Fruits de la possession", "pos", `Un possesseur croit légitimement être propriétaire d’un verger. Le vrai propriétaire le réclame. Que devient la récolte déjà cueillie ?`,
 ["Il doit la rendre en entier","Il la garde, car il était de bonne foi","Il doit en rendre la moitié","Il la garde s’il possédait depuis 30 ans"], 1, `Article 3.29 : le possesseur garde les fruits perçus de <b>bonne foi</b>.`,
 ["C’est le sort des produits perçus de mauvaise foi.","Bonne réponse.","Aucun partage n’est prévu.","La durée ne compte pas ici."],
 "Fruits : bonne foi exigée. Elle est présumée et doit durer.");
open("o1", "P|Cas pratique : trois trouvailles", "cla", 9, `Inès rentre chez elle avec : a) une lampe trouvée dans un sac-poubelle ; b) un portefeuille ramassé dans le bus ; c) un sac lâché par un voleur en fuite. Pour chaque objet, peut-elle le garder ?`,
 ["a) Res derelictae : abandon volontaire et libre par le propriétaire","a) Occupation : elle devient propriétaire","b) Objet perdu : abandon involontaire, il reste la propriété de son maître","b) Le garder frauduleusement serait un vol","c) Abandon par quelqu’un d’autre que le propriétaire : la propriété n’a pas changé","Intérêt pratique : seuls les biens appropriés peuvent être volés"],
 `<p>a) <b>Oui.</b> La lampe est une <i>res derelictae</i> : son propriétaire l’a abandonnée volontairement et librement. Inès en devient propriétaire par occupation.</p><p>b) <b>Non.</b> Le portefeuille est perdu : son propriétaire ne l’a pas abandonné volontairement.</p><p>c) <b>Non.</b> Le sac a été abandonné par le voleur, pas par son propriétaire.</p><p>Dans les cas b et c, le bien est toujours <b>approprié</b> : le garder frauduleusement est un vol.</p>`,
 "Trois questions : volontaire ? libre ? par le propriétaire ?");
open("o2", "P|Deux copropriétés", "cop", 8, `Compare la copropriété ordinaire et la copropriété forcée, puis explique le rôle du syndic et de l’assemblée générale.`,
 ["Ordinaire : précaire (achat à deux, héritage)","Forcée : destinée à durer (parties communes, caveau)","Parts : présumées égales / fixées selon les parties privatives","Sortie : partage à tout moment / pas de partage","Pacte d’indivision : 5 ans renouvelable","Acte de base et règlement de copropriété","Assemblée générale : décide. Syndic : exécute et gère","Syndicat : personnalité juridique limitée"],
 `${tb("#|Ordinaire|Forcée","Exemple|héritage, achat à deux|toiture, ascenseur, caveau familial","Parts|présumées égales|fixées par l’acte de base","Sortie|partage à tout moment, sauf pacte de 5 ans renouvelable|impossible","Vente de sa part|libre|avec le bien principal")}<p>Dans un immeuble : l’<b>assemblée générale</b> décide, le <b>syndic</b> exécute et gère au quotidien, le <b>conseil de copropriété</b> le contrôle. Le syndicat des copropriétaires a une personnalité juridique limitée : il peut agir en justice.</p>`,
 "Le critère : peut-on en sortir ?");
open("o3", "P|La possession en une page", "pos", 9, `Définis la possession, distingue-la de la détention, donne ses qualités et ses principaux effets.`,
 ["Situation de fait : exercer un droit réel comme si on en était titulaire","Corpus et animus","Détention : corpus seul","Continue, paisible, publique, non équivoque","Qualités et bonne foi présumées","Effets : occupation, prescription acquisitive, actions possessoires","Fruits si bonne foi, remboursement des frais"],
 `<p>La possession est l’exercice de <b>fait</b> d’un droit réel, comme si l’on en était titulaire, que ce soit vrai ou non.</p><ul><li>Éléments : <i>corpus</i> (maîtrise matérielle) et <i>animus</i> (volonté d’agir en maître). Le <b>détenteur</b> n’a que le <i>corpus</i> : locataire, emprunteur.</li><li>Qualités : continue, paisible, publique, non équivoque. Elles sont présumées, comme la <b>bonne foi</b>.</li><li>Effets sans condition de bonne foi : occupation, actions possessoires (juge de paix), remboursement des frais.</li><li>Effets liés à la bonne foi : acquisition des <b>fruits</b>, délai de <b>prescription</b> plus court.</li></ul>`,
 "Fait, deux éléments, quatre qualités, effets : dans cet ordre.");

syn("1. Biens et patrimoine", [
 ["Bien",1,`<p>Au sens large : toute valeur économique qui appartient, ou peut appartenir, à une personne. Au sens strict : une chose <b>corporelle appropriée</b>.</p><p>Hors patrimoine : choses communes (air, eau courante), choses publiques (routes, ports), droits extrapatrimoniaux (droits de l’homme, de la famille).</p>`],
 ["Patrimoine",1,`<p>Ensemble des biens <b>et</b> des obligations évaluables en argent d’une personne. Une personne, un patrimoine. Il est la <b>garantie générale</b> des créanciers.</p>`],
 ["Personnes, animaux, choses",0,`<p>Les animaux sont une catégorie à part, mais les règles des choses corporelles s’y appliquent, sauf lois de protection.</p>`] ]);
syn("2. Classer un bien", [
 ["Corporel ou incorporel",1,`<p>Corporel : on peut le toucher. Incorporel : un <b>droit</b>, réel ou de créance.</p>`],
 ["Approprié ou sans maître",1,`<ul><li><i>Res nullius</i> : jamais appropriée (gibier, champignons).</li><li><i>Res derelictae</i> : abandonnée volontairement et librement par son propriétaire.</li></ul><p><b>Restent appropriés</b> : biens abandonnés sous la contrainte, objets perdus, objets abandonnés par un voleur, animaux en fuite. Une succession en déshérence va à l’État.</p><p>Intérêt : le <b>vol</b> suppose un bien approprié.</p>`],
 ["Consomptible ou non",0,`<p>Disparaît au premier usage : nourriture (matériellement), argent (juridiquement).</p>`],
 ["Espèce ou genre",1,tb("#|Espèce|Genre","Définition|unique, déterminée|au nombre, au poids, à la mesure","Transfert|au consentement|à la spécification","Perte fortuite|créancier supporte le risque|débiteur supporte le risque","Choix de la chose|créancier|débiteur")],
 ["Principal ou accessoire",1,`<p>L’accessoire suit le principal. Conditions : même propriétaire, et lien durable ou affectation à l’exploitation ou à la sauvegarde.</p>`],
 ["Autres classements",0,`<ul><li><b>Universalité</b> (troupeau, succession) : une seule action suffit.</li><li><b>Divisible</b> (terrain, argent) ou <b>indivisible</b> (chaise).</li><li><b>Dans</b> ou <b>hors commerce</b>, aliénable ou inaliénable : un contrat qui transfère un bien hors commerce est nul.</li></ul>`] ]);
syn("3. Meubles et immeubles", [
 ["Immeubles",1,`<ul><li><b>Par nature</b> : sols, volumes en trois dimensions ; par <b>incorporation</b> : bâtiments, plantations.</li><li><b>Par destination</b> : meuble affecté à l’exploitation, la sauvegarde ou la décoration de l’immeuble, <b>même propriétaire</b>.</li><li><b>Par l’objet</b> : droits portant sur un immeuble.</li></ul>`],
 ["Meubles",1,`<p>Catégorie résiduelle. Par nature, par <b>anticipation</b> (arbres vendus sur pied) et par l’objet.</p>`],
 ["Publicité foncière",1,`<ul><li><b>Transcription</b> : actes qui transfèrent ou créent un droit réel immobilier.</li><li><b>Inscription</b> : hypothèques.</li><li><b>Mention marginale</b> : actions qui menacent un acte transcrit.</li></ul><p>Condition d’<b>opposabilité</b> aux tiers de bonne foi, pas de validité.</p>`],
 ["Autres intérêts",0,`<p>Lésion de plus de 7/12, actions possessoires, droits d’enregistrement, saisie, servitudes : règles propres aux immeubles.</p>`] ]);
syn("4. Usufruit et copropriété", [
 ["Usufruit",0,`<p>L’usufruitier a l’usage et les fruits ; le nu-propriétaire peut disposer. Ils ne sont <b>pas</b> copropriétaires : leurs droits sont différents. Détails en partie 6.</p>`],
 ["Copropriété ordinaire",1,`<ul><li>Parts présumées <b>égales</b>, sauf preuve contraire.</li><li>Droits et charges au <b>prorata</b>.</li><li>Seul : usage compatible, actes conservatoires, administration provisoire. À l’unanimité : baux, travaux, vente, hypothèque.</li><li>Sortie : <b>partage à tout moment</b>. Pacte d’indivision : 5 ans, renouvelable.</li></ul>`],
 ["Copropriété forcée",1,`<p>Parties communes, caveau. Pas de partage. Acte de base, règlement de copropriété, assemblée générale, syndic, conseil.</p>`] ]);
syn("5. Les droits réels", [
 ["Définition",1,`<p>Pouvoir direct sur une <b>chose</b>. L’obligation pèse sur le propriétaire du moment.</p>`],
 ["Liste fermée (article 3.3)",1,`<ul><li>Propriété et copropriété</li><li>Droits réels d’usage : servitudes, usufruit, emphytéose, superficie</li><li>Sûretés réelles : privilèges spéciaux, gage, hypothèque, droit de rétention</li></ul>`],
 ["Trois attributs",1,`<p><i>Usus</i> (user), <i>fructus</i> (percevoir les fruits), <i>abusus</i> (disposer). Seul le propriétaire a les trois.</p>`] ]);
syn("6. La possession", [
 ["Éléments",1,`<p><i>Corpus</i> + <i>animus</i>. Sans <i>animus</i> : <b>détention</b>.</p>`],
 ["Possession utile",1,`<p>Continue, paisible, publique, non équivoque. Vices : discontinuité, violence, clandestinité, équivoque.</p>`],
 ["Effets",1,tb("Effet|Bonne foi exigée ?","occupation|non","actions possessoires|non","remboursement des frais utiles et nécessaires|non","fruits|oui","prescription acquisitive|non, mais le délai change")],
 ["Présomptions",1,`<p>Toutes réfragables : le détenteur reste détenteur ; celui qui a le <i>corpus</i> est possesseur ; continuité ; bonne foi ; propriété.</p>`],
 ["Jonction des possessions",0,`<p>L’acquéreur <b>à titre particulier</b> (acheteur, donataire) peut ajouter la possession de son auteur. Le successeur <b>universel</b> (héritier) continue la même possession, avec ses vices.</p>`] ]);

_c.PATTERNS = [ { t:"Un fait divers, une qualification", n:"Exemples du syllabus", d:"Porte-monnaie perdu, meubles sauvés d’un incendie, sac d’un voleur : le syllabus aligne des situations presque identiques, avec des réponses différentes.", ex:["d4-p1","d4-p2","d4-o1"] }, { t:"Espèce ou genre", n:"Cinq intérêts pratiques", d:"Perte de la chose et moment du transfert : deux règles opposées selon la nature de la chose.", ex:["d4-p6","d4-p7","d4-p8"] }, { t:"Validité et opposabilité", n:"Publicité immobilière", d:"La distinction revient pour la vente, le gage et l’hypothèque.", ex:["d4-p11","d4-p12"] }, { t:"Possession ou détention", n:"Long développement", d:"Toujours chercher le contrat qui oblige à rendre la chose.", ex:["d4-p21","d4-p23","d4-o3"] } ];
_c.TRAPS = [ ["Vocabulaire","« Chose de l’espèce » dans ton syllabus","Le mot « espèce » y désigne parfois une chose de <b>genre</b>. Fie-toi à la définition : unique, ou mesurable au poids et au nombre."],["Raisonnement","Croire qu’un objet perdu est sans maître","Il a toujours un propriétaire."],["Raisonnement","Immeuble par destination sans vérifier le propriétaire","Même propriétaire exigé."],["Raisonnement","Vente non transcrite, donc nulle","Valable entre parties."],["Raisonnement","Usufruitier et nu-propriétaire copropriétaires","Leurs droits sont de nature différente."],["Calcul","Lésion : 7/12 du prix","Elle existe si le prix est inférieur à <b>5/12</b> de la valeur."],["Raisonnement","Le locataire devient propriétaire après 30 ans","Il est détenteur : il ne prescrit pas."],["Vocabulaire","Choses communes et choses publiques","À personne, ou à l’autorité."] ];
_c.FORMULAS = [ ["Patrimoine","Biens et obligations évaluables en argent d’une personne","Une personne, un patrimoine"],["<i>Res nullius</i>","Chose qui n’a jamais eu de propriétaire","Occupation"],["<i>Res derelictae</i>","Chose abandonnée volontairement et librement par son propriétaire","Occupation"],["Chose d’espèce","Chose unique, déterminée","Transfert au consentement"],["Chose de genre","Déterminée par le nombre, le poids ou la mesure","Transfert à la spécification"],["Immeuble par destination","Meuble affecté à un immeuble du même propriétaire","Unité de propriétaire"],["Transcription","Publicité des transferts de droits réels immobiliers","Opposabilité aux tiers"],["Droit réel","Pouvoir direct sur une chose","Liste fermée, article 3.3"],["Possession","Exercice de fait d’un droit réel","<i>Corpus</i> et <i>animus</i>"],["Détention","Maîtrise matérielle, avec obligation de restituer","<i>Corpus</i> seul"],["Constitut possessoire","Le possesseur devient détenteur","Vendre et rester locataire"] ];
_c.COMPARE = [ { t:"Droit réel ou droit de créance", h:["","Droit réel","Créance"], r:[["Porte sur","une chose","une personne"],["Débiteur","celui qui possède la chose","une personne déterminée"],["Nombre","liste fermée","illimité"],["Exemple","servitude, usufruit","loyer, salaire"]] }, { t:"Possession ou détention", h:["","Possesseur","Détenteur"], r:[["<i>Corpus</i>","oui","oui"],["<i>Animus</i>","oui","non"],["Prescription","possible","impossible"],["Exemple","voleur, propriétaire","locataire, emprunteur"]] } ];
_c.REFLEXES = ["Abandon : volontaire, libre, par le propriétaire ?","Espèce ou genre ? Je sais qui supporte la perte.","Droit incorporel : je regarde son objet.","Un contrat oblige à rendre ? C’est un détenteur.","Ordinaire ou forcée ? Je sais si on peut sortir."];
_c.CARDS = [ ["Combien de patrimoines par personne ?","Un seul, toujours."],["Conditions d’un véritable abandon ?","Volontaire, libre, et fait par le propriétaire."],["Transfert de propriété d’une chose de genre ?","À la spécification : pesée, mesure, étiquetage."],["Qui supporte la perte fortuite d’une chose d’espèce ?","Le créancier : le débiteur est libéré."],["Condition propre à l’immeuble par destination ?","Meuble et immeuble appartiennent à la même personne."],["Arbres vendus sur pied ?","Meubles par anticipation."],["Transcription, inscription, mention marginale ?","Transferts, hypothèques, procès."],["Lésion dans la vente d’immeuble ?","Prix inférieur à 5/12 de la valeur."],["Durée maximale du pacte d’indivision ?","5 ans, renouvelable."],["Qui peut créer un droit réel ?","Le législateur seul."],["Deux éléments de la possession ?","<i>Corpus</i> et <i>animus</i>."],["Quatre qualités de la possession utile ?","Continue, paisible, publique, non équivoque."],["Constitut possessoire ?","Le possesseur devient détenteur."],["Droits réels d’usage ?","Servitudes, usufruit, emphytéose, superficie."] ];
