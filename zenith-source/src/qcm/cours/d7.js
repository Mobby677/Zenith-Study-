/* ===== DROIT, PARTIE 7 (1) ===== */
chapter({ id:"d7", course:"droit", n:"7", t:"Obligations et contrats : classer, former, annuler",
  themes:{ obl:"Obligations", cla:"Classer les contrats", pri:"Principes fondamentaux", val:"Conditions de validité", nul:"Nullités", for:"Avant le contrat" },
  prof:{ intro:"La plus longue partie du cours (89 pages), coupée ici en deux chapitres. Tout tourne autour de quatre questions : quel <b>type</b> de contrat, s’est-il <b>formé</b>, est-il <b>valable</b>, qui peut l’<b>attaquer</b> ?", ...PROFD,
    absent:"Ton syllabus annonce des chapitres sur l’acte unilatéral, les quasi-contrats et la responsabilité extracontractuelle, mais le fichier que tu m’as envoyé s’arrête avant : ils ne sont pas couverts ici. Il écrit aussi l’écrit obligatoire « à partir de 3.500 € », puis « au-dessus de 3.500 € » : l’article 8.9 dit <b>égale ou supérieure</b>." } });

qcm("p1", "P|Obligation de moyens", "obl", `Un patient n’est pas guéri après son traitement. Que doit-il prouver pour engager la responsabilité du médecin ?`,
 ["Rien, la faute est présumée","Un manque de diligence du médecin","L’intention de nuire du médecin","La gravité de sa maladie"], 1, `Le médecin a une obligation de <b>moyens</b> : c’est au créancier de prouver que tout n’a pas été mis en œuvre.`,
 ["Ce serait vrai pour une obligation de <b>résultat</b>.","Bonne réponse.","Une négligence suffit.","Cela ne dit rien du comportement du médecin."],
 "Résultat maîtrisable : faute présumée. Résultat incertain : le créancier prouve.");
qcm("p2", "P|Obligation de résultat", "obl", `Un fournisseur n’a pas livré à la date convenue. Comment peut-il échapper à sa responsabilité ?`,
 ["En prouvant qu’il a fait de son mieux","En prouvant sa bonne foi","En prouvant un cas de force majeure","Il ne peut pas y échapper"], 2, `L’absence de livraison fait <b>présumer</b> la faute. Il doit prouver une cause étrangère, irrésistible.`,
 ["C’est la défense d’un débiteur de moyens.","La bonne foi ne remplace pas le résultat promis.","Bonne réponse.","La présomption peut être renversée."],
 "Débiteur de résultat : une seule porte de sortie, la cause étrangère.");
const DFN = ["Donner","Faire","Ne pas faire"];
calc("p3", "P|Donner, faire, ne pas faire", "obl", 5, `Classe chaque obligation.`,
 [["Obligations", [["Vendeur : transférer la propriété", { opt:DFN, v:0 }], ["Vendeur : délivrer la chose", { opt:DFN, v:1 }], ["Acheteur : payer le prix", { opt:DFN, v:0 }], ["Ancien salarié : ne pas concurrencer", { opt:DFN, v:2 }], ["Avocat : rédiger un acte", { opt:DFN, v:1 }]],
  `<p><b>Donner</b> (<i>dare</i>) = transférer ou constituer un droit patrimonial, somme d’argent comprise. <b>Faire</b> (<i>facere</i>) = toute autre prestation active. <b>Ne pas faire</b> (<i>non facere</i>) = s’abstenir.</p><p>Piège classique : <b>transférer la propriété</b> est « donner », <b>délivrer</b> la chose est « faire ».</p>`]],
 "Propriété et argent : donner. Remettre la chose : faire.");
const FCR = ["Consensuel","Formel","Réel"];
calc("p4", "P|Comment se forme-t-il ?", "cla", 5, `Classe chaque contrat selon son mode de formation.`,
 [["Contrats", [["Vente d’un meuble", { opt:FCR, v:0 }], ["Donation", { opt:FCR, v:1 }], ["Prêt", { opt:FCR, v:2 }], ["Hypothèque", { opt:FCR, v:1 }], ["Dépôt", { opt:FCR, v:2 }], ["Échange", { opt:FCR, v:0 }], ["Mandat", { opt:FCR, v:0 }]],
  `Consensuel : l’accord suffit, c’est la règle. Formel : il faut une formalité de protection, souvent un acte notarié (donation, hypothèque, contrat de mariage). Réel : il faut la <b>remise</b> de la chose (prêt, dépôt).`]],
 "Accord, acte, remise : trois façons de naître.");
qcm("p5", "P|Prêt sans remise", "cla", `Deux amis se mettent d’accord sur un prêt de 2.000 €. L’argent n’a pas encore été versé. Le contrat de prêt est-il formé ?`,
 ["Oui, l’accord suffit toujours","Oui, si l’accord est écrit","Non, la somme n’a pas été remise","Non, il fallait un notaire"], 2, `Le prêt est un contrat <b>réel</b> : il se forme par la remise de la chose.`,
 ["C’est vrai pour les contrats consensuels.","L’écrit sert à prouver, pas à former le prêt.","Bonne réponse.","Le notaire intervient pour les contrats formels."],
 "Réel = remise.");
qcm("p6", "P|Contrat unilatéral", "cla", `Lequel de ces contrats est unilatéral ?`,
 ["La vente","La donation","Le bail","L’échange"], 1, `Seul le donateur s’oblige.`,
 ["Livrer et payer : deux obligations.","Bonne réponse.","Mettre à disposition et payer un loyer.","Deux transferts croisés."],
 "Unilatéral : <b>contrat</b> à deux volontés, mais une seule partie obligée.");
qcm("p7", "P|Reconnaissance de dette", "cla", `Elisa écrit à l’ordinateur qu’elle doit 4.500 € à un ami, puis signe. Que manque-t-il pour que ce document fasse preuve ?`,
 ["La somme en lettres, de sa main","La signature de deux témoins","La mention du nombre d’originaux","Le cachet d’un notaire"], 0, `Article 8.21 : l’engagement unilatéral de payer exige la signature <b>et</b> la mention manuscrite de la somme en toutes lettres.`,
 ["Bonne réponse.","Aucun témoin n’est exigé.","Cette règle vaut pour les contrats <b>synallagmatiques</b>.","L’acte sous signature privée suffit."],
 "Synallagmatique : plusieurs originaux. Unilatéral : somme manuscrite en lettres.");
qcm("p8", "P|Durée d’un bail commercial", "pri", `Un bail commercial est signé pour cinq ans, d’un commun accord. Quelle est sa durée ?`,
 ["Cinq ans, les parties sont libres","Trois ans, renouvelables","Indéterminée, la clause est nulle","Neuf ans, la loi est impérative"], 3, `L’autonomie de la volonté s’arrête devant les lois <b>impératives</b>, qui protègent la partie faible.`,
 ["La durée minimale de neuf ans s’impose.","Ce chiffre ne correspond pas à la règle du syllabus.","La durée légale remplace la clause.","Bonne réponse."],
 "Trois limites à la liberté : ordre public, lois impératives, bonnes mœurs.");
qcm("p9", "P|Clause pénale", "pri", `Un contrat prévoit une pénalité de 60 % en cas de retard de paiement. Que peut faire le juge ?`,
 ["Rien, le contrat fait loi","La réduire, même d’office","La réduire, si le créancier accepte","Annuler tout le contrat"], 1, `Exception à la convention-loi : le juge peut réduire une clause <b>manifestement excessive</b>, même si personne ne le demande.`,
 ["C’est la règle générale, mais la clause pénale fait exception.","Bonne réponse.","Aucun accord n’est nécessaire.","Le contrat reste valable."],
 "Le juge ne touche pas au contrat, sauf clause pénale, délai de grâce et imprévision.");
qcm("p10", "P|Obliger un tiers", "pri", `Deux frères conviennent entre eux que leur sœur paiera les travaux de la maison familiale. La sœur est-elle tenue de payer ?`,
 ["Oui, elle est de la famille","Oui, si elle est au courant","Non, on ne peut pas obliger un tiers","Non, sauf si le contrat est écrit"], 2, `Relativité des contrats. Un frère peut seulement se <b>porter fort</b> : promettre qu’elle acceptera, et répondre lui-même d’un refus.`,
 ["Le lien familial ne crée pas l’obligation.","Savoir n’est pas consentir.","Bonne réponse.","L’écrit n’y change rien."],
 "On peut créer un <b>droit</b> pour un tiers, jamais une <b>dette</b>.");
qcm("p11", "P|Stipulation pour autrui", "pri", `Un père souscrit une assurance-vie au profit de sa fille. Quel est le rôle de la compagnie d’assurances ?`,
 ["Stipulant","Promettant","Tiers bénéficiaire","Porte-fort"], 1, `Elle <b>promet</b> de payer le tiers. Le père est le stipulant, la fille le tiers bénéficiaire.`,
 ["C’est le père.","Bonne réponse.","C’est la fille.","Le porte-fort promet le fait d’un tiers."],
 "Stipulant : demande. Promettant : s’engage. Bénéficiaire : reçoit.");
qcm("p12", "P|Action paulienne", "pri", `Un débiteur insolvable a donné sa maison à sa fille pour échapper à ses créanciers. L’un d’eux réussit une action paulienne. Qui peut saisir la maison ?`,
 ["Lui seul","Tous les créanciers","Les créanciers sans garantie","Personne, la donation est nulle"], 0, `La donation devient <b>inopposable</b> au créancier qui a agi. Pour les autres, elle existe toujours.`,
 ["Bonne réponse.","L’action ne profite qu’à celui qui l’intente.","Ils auraient dû agir aussi.","Elle n’est pas nulle, seulement inopposable."],
 "Inopposable n’est pas nul.");
qcm("p13", "P|Erreur excusable, mais secrète", "val", `Léa achète une lampe parce qu’elle croit qu’elle a appartenu à une actrice célèbre. Elle n’en dit rien au vendeur, qui ne pouvait pas le deviner. Sa croyance est fausse. Peut-elle faire annuler la vente pour erreur ?`,
 ["Oui, toute erreur suffit","Oui, car son erreur est excusable","Non, l’erreur n’est pas un vice","Non, le vendeur ne pouvait le savoir"], 3, `L’élément déterminant doit être entré dans le <b>champ contractuel</b> : connu de l’autre, ou qu’il aurait dû connaître.`,
 ["Il faut deux conditions.","C’est nécessaire, mais pas suffisant.","C’est un vice, sous conditions.","Bonne réponse."],
 "Erreur : déterminante, connue de l’autre, excusable.");
qcm("p14", "P|Dol incident", "val", `Un vendeur a trafiqué le compteur d’une voiture. L’acheteur l’aurait achetée de toute façon, mais moins cher. Que peut-il obtenir ?`,
 ["L’annulation de la vente","Rien, il a signé","Des dommages et intérêts","Un autre véhicule"], 2, `Le dol n’a joué que sur les conditions : il est <b>incident</b>.`,
 ["Il faudrait un dol <b>principal</b>, sans lequel il n’aurait pas acheté.","La signature ne couvre pas la fraude.","Bonne réponse.","Aucune règle ne le prévoit."],
 "Principal : nullité et dommages. Incident : dommages seulement.");
qcm("p15", "P|Menace d’agir en justice", "val", `Un créancier menace son débiteur d’un procès s’il ne signe pas un plan de remboursement. Le débiteur signe, puis invoque la violence. A-t-il raison ?`,
 ["Oui, toute menace est une violence","Oui, s’il a vraiment eu peur","Non, la violence doit être physique","Non, la menace est légitime"], 3, `Menacer d’exercer un <b>droit</b> n’est pas, en soi, illégitime.`,
 ["La menace doit être illégitime.","Il faut aussi de quoi impressionner une personne normale, et l’illégitimité.","Elle peut être morale.","Bonne réponse."],
 "Violence : déterminante, sérieuse, illégitime.");
calc("p16", "P|Lésion dans une vente d’immeuble", "val nul", 6, `Une maison vaut 240.000 €. Son propriétaire, pressé, la vend 96.000 €.`,
 [["En dessous de quel prix la rescision est-elle possible ?", [["€", 100000]], `$5/12*240000=100000$.`],
  ["Le vendeur peut-il demander la rescision ?", [["Réponse", { opt:["Oui","Non"], v:0 }]], `$96000 < 100000$ : il perd plus de sept douzièmes de la valeur.`],
  ["La vente date de trois ans. Peut-il encore agir ?", [["Réponse", { opt:["Oui","Non"], v:1 }]], `Cette action se prescrit par <b>deux ans</b> à compter de la vente.`]],
 "Prix inférieur à 5/12, ou perte de plus de 7/12 : c’est la même règle.");
qcm("p17", "P|Objet du contrat", "val", `Un contrat prévoit la vente « d’une voiture », sans autre précision. Quel est le problème ?`,
 ["La cause est illicite","L’objet est indéterminé","Le consentement est vicié","L’objet est hors commerce"], 1, `L’objet doit être déterminé, ou <b>déterminable</b> sans nouvel accord des parties.`,
 ["Acheter une voiture est licite.","Bonne réponse.","Rien n’indique une erreur ou une fraude.","Une voiture peut se vendre."],
 "Objet : possible, licite, certain, dans le commerce.");
qcm("p18", "P|Cause illicite", "nul val", `Un propriétaire loue un hangar en sachant que le locataire y fabriquera de la drogue. Quelle est la sanction ?`,
 ["La nullité absolue","La nullité relative","La résiliation avec préavis","La résolution judiciaire"], 0, `La cause est contraire à l’<b>ordre public</b>.`,
 ["Bonne réponse.","Elle protège un intérêt privé : vice de consentement, incapacité.","Elle met fin à un contrat valable.","Elle sanctionne une inexécution."],
 "Ordre public ou bonnes mœurs : absolue. Le reste : relative.");
qcm("p19", "P|Qui peut invoquer la nullité ?", "nul", `Un mineur achète seul un scooter. Le vendeur, qui regrette le prix, veut faire annuler la vente. Le peut-il ?`,
 ["Oui, le contrat est nul pour tous","Oui, dans les cinq ans","Non, la vente est valable","Non, seul le mineur est protégé"], 3, `Nullité <b>relative</b> : seule la personne protégée par la règle peut l’invoquer.`,
 ["Ce serait une nullité absolue.","Le délai existe, mais pas pour lui.","Elle est annulable, à la demande du mineur.","Bonne réponse."],
 "Demande-toi qui la règle protège : c’est lui qui agit.");
calc("p20", "P|Délai pour agir en nullité", "nul", 6, `Un contrat est signé en mars 2010.`,
 [["La victime découvre le dol en mars 2015. Jusqu’en mars de quelle année peut-elle agir ?", [["Année", 2020]], `Cinq ans après la découverte.`],
  ["Et si elle ne le découvre qu’en mars 2027 ?", [["Année", 2030]], `Cinq ans mèneraient à 2032, mais tout est prescrit <b>20 ans</b> après la conclusion du contrat.`]],
 "5 ans après la découverte, jamais plus de 20 ans après la signature.");
qcm("p21", "P|Un prix en vitrine", "for", `Une boutique expose une veste avec l’étiquette « 80 € ». De quoi s’agit-il ?`,
 ["D’une offre faite au public","D’une promesse de vente","De pourparlers préliminaires","D’une simple publicité"], 0, `La chose et le prix sont précisés, avec l’intention de vendre : offre <b>non réceptice</b>.`,
 ["Bonne réponse.","Une promesse est un <b>contrat</b>, il faut une acceptation.","Rien n’est à négocier.","L’objet et le prix sont déterminés."],
 "Offre = précise + volonté de s’engager.");
qcm("p22", "P|Réponse avec un autre prix", "for", `« Je te vends mon vélo pour 300 €. » Tu réponds : « D’accord pour 250 €. » Où en êtes-vous ?`,
 ["La vente est conclue à 300 €","La vente est conclue à 250 €","Tu viens de faire une contre-offre","Ton silence vaudra acceptation"], 2, `L’acceptation doit être pure et simple. Toute modification est une nouvelle offre.`,
 ["Tu n’as pas accepté ce prix.","Le vendeur n’a pas encore accepté.","Bonne réponse.","En principe, le silence ne vaut pas acceptation."],
 "« Oui, mais… » = contre-offre.");
qcm("p23", "P|Retirer son offre", "for", `Une offre valable 10 jours arrive chez son destinataire le lundi. Le mercredi, l’offrant veut la retirer. Le peut-il ?`,
 ["Oui, tant qu’elle n’est pas acceptée","Oui, s’il prévient par écrit","Non, elle est irrévocable 10 jours","Non, une offre l’est pour toujours"], 2, `Une offre réceptice est irrévocable dès qu’elle est <b>parvenue</b> au destinataire, pendant le délai fixé.`,
 ["Elle lie déjà son auteur.","La forme n’y change rien.","Bonne réponse.","Elle dure le délai fixé, ou un délai raisonnable."],
 "Offre reçue = offre bloquée.");
qcm("p24", "P|Contrat à distance", "for", `L’offre part de Mons. L’acceptation est postée à Liège le lundi et lue à Mons le mercredi. Où et quand le contrat est-il formé ?`,
 ["Lundi, à Liège","Lundi, à Mons","Mercredi, à Liège","Mercredi, à Mons"], 3, `Le contrat se forme là et au moment où l’<b>offrant</b> prend connaissance de l’acceptation, ou aurait pu le faire.`,
 ["C’est le moment et le lieu de l’envoi.","Le lieu est exact, pas le moment.","Le moment est exact, pas le lieu.","Bonne réponse."],
 "Regarde l’offrant : son lieu, sa connaissance.");
qcm("p25", "P|Offre ou promesse", "for", `Florence a accepté une promesse de vente portant sur une voiture. Que peut-elle faire, contrairement au destinataire d’une simple offre ?`,
 ["Céder son option à un tiers","Acheter la voiture","Renoncer à acheter","Modifier seule le prix"], 0, `La promesse est un <b>contrat</b>, qui crée un droit cessible.`,
 ["Bonne réponse.","Le destinataire d’une offre le peut aussi.","Les deux le peuvent.","Aucun des deux ne le peut."],
 "Offre : acte unilatéral. Promesse : contrat, donc option cessible.");
open("o1", "P|Cas pratique : la voiture de Hugo", "val nul", 10, `<p>Hugo achète 9.000 € une voiture d’occasion. Le vendeur lui assure qu’elle n’a jamais eu d’accident. Six mois plus tard, un garagiste découvre une grave réparation, que le vendeur connaissait. Hugo avait précisé qu’il voulait une voiture jamais accidentée. Que peut-il faire, sur quelle base, et dans quel délai ?</p>`,
 ["Contrat de vente, consensuel et synallagmatique","Vice de consentement : dol, manœuvre intentionnelle","Dol principal : sans le mensonge, il n’aurait pas acheté","Erreur substantielle possible aussi : déterminante, connue, excusable","Sanction : nullité relative et dommages et intérêts","Seul Hugo peut agir : juge, accord, ou notification à ses risques","5 ans après la découverte, au plus 20 ans après le contrat","Perte du droit si Hugo confirme le contrat"],
 `<p><b>Qualification.</b> Le vendeur a menti volontairement sur un élément que Hugo avait présenté comme essentiel : c’est un <b>dol principal</b>. L’erreur substantielle est aussi défendable : l’élément est déterminant, connu du vendeur, et Hugo n’avait pas de raison de douter.</p><p><b>Sanction.</b> Nullité <b>relative</b> : seul Hugo peut l’invoquer. La vente est effacée rétroactivement, il rend la voiture et récupère le prix. Le dol lui donne aussi droit à des dommages et intérêts.</p><p><b>Comment et quand.</b> Par jugement, par accord, ou par notification à ses risques et périls ; dans les <b>5 ans</b> de la découverte, sans dépasser 20 ans après la vente. S’il confirme le contrat en connaissance de cause, il perd ce droit.</p>`,
 "Vice → conditions → sanction → qui agit → délai.");
open("o2", "P|Deux nullités", "nul", 7, `Compare la nullité absolue et la nullité relative. Donne un exemple de chacune.`,
 ["Absolue : ordre public, bonnes mœurs","Relative : vices de consentement, incapacité, autres causes","Absolue : invoquée par les parties, le juge d’office, un tiers intéressé","Relative : invoquée par la seule partie protégée","Relative : disparaît en cas de confirmation","Point commun : le contrat produit ses effets tant qu’il n’est pas annulé","Délai : 5 ans, maximum 20 ans","Un exemple correct de chaque type"],
 `${tb("#|Absolue|Relative","Protège|l’intérêt général|un intérêt privé","Causes|objet ou cause contraire à l’ordre public ou aux bonnes mœurs|vice de consentement, incapacité, autres causes","Qui l’invoque|chaque partie, le juge d’office, un tiers intéressé|la partie protégée","Confirmation|sans objet|fait disparaître la nullité","Exemple|engager un tueur à gages|vente conclue par dol")}<p>Dans les deux cas, le contrat produit ses effets tant qu’il n’est pas annulé, et l’annulation est rétroactive.</p>`,
 "Qui est protégé : tout le monde, ou une partie ?");
open("o3", "P|Trois étapes avant le contrat", "for", 8, `Distingue les pourparlers préliminaires, l’offre et la promesse unilatérale de contrat : nature, effets, caractère obligatoire ou non de l’étape.`,
 ["Pourparlers : négociation facultative, sans effet juridique","Bonne foi, devoir d’information, faute possible : culpa in contrahendo","Offre : acte unilatéral, précis, avec volonté de s’engager","Offre : étape toujours présente, irrévocable, son acceptation forme le contrat","Promesse : contrat, facultatif, qui crée une option","Option cessible, contrat formé à la levée de l’option"],
 `${tb("#|Pourparlers|Offre|Promesse","Nature|discussions|acte juridique unilatéral|contrat, en principe unilatéral","Étape|facultative|nécessaire|facultative","Effet|aucun, mais bonne foi exigée|irrévocable pendant son délai|le bénéficiaire a une option","Pour former le contrat|il faut encore une offre|acceptation pure et simple|levée de l’option","Cession à un tiers|sans objet|impossible|possible")}<p>Rompre des pourparlers est permis, sauf de mauvaise foi : c’est la <i>culpa in contrahendo</i>.</p>`,
 "On discute, on propose, on promet : l’engagement augmente à chaque étape.");

syn("1. L’obligation", [
 ["Définition",1,`<p>Lien de droit par lequel un <b>débiteur</b> doit une prestation à un <b>créancier</b> : donner, faire ou ne pas faire.</p>`],
 ["Sources",0,`<p>Loi, contrat, acte unilatéral, quasi-contrat, responsabilité extracontractuelle.</p>`],
 ["Donner, faire, ne pas faire",1,`<p><b>Donner</b> : transférer un droit, en principe automatique dès l’accord. <b>Faire</b> : autre prestation. <b>Ne pas faire</b> : s’abstenir ; la violation est toujours définitive.</p>`],
 ["Moyens ou résultat",1,`<ul><li><b>Résultat</b> (livrer, payer, restituer) : l’échec fait présumer la faute.</li><li><b>Moyens</b> (guérir, conseiller, réparer une panne) : le créancier prouve la faute.</li></ul>`],
 ["Juridique, naturelle, morale",0,`<p>Juridique : action et exception de paiement dû. Naturelle : seulement l’exception. Morale : rien.</p>`] ]);
syn("2. Classer un contrat", [
 ["Formation",1,`<p><b>Consensuel</b> (vente, échange, mandat), <b>formel</b> (donation, hypothèque, contrat de mariage), <b>réel</b> (prêt, dépôt). Sans formalité ni remise, un contrat formel ou réel est nul.</p>`],
 ["Trois formalités",1,`<p>Protection (condition de formation), <b>preuve</b> (écrit), <b>publicité</b> (opposabilité aux tiers). Seule la première rend un contrat formel.</p>`],
 ["Synallagmatique ou unilatéral",1,`<p>Deux débiteurs, ou un seul. Conséquences du premier : exception d’inexécution, résolution, théorie des risques, et autant d’<b>originaux</b> que de parties.</p>`],
 ["Onéreux ou gratuit",0,`<p>Avantage pour chacun, ou pour un seul. La <b>libéralité</b> suppose l’intention de gratifier. Le prêt à usage est essentiellement gratuit, le mandat naturellement gratuit.</p>`],
 ["Instantané ou successif",1,`<p>Vente, même payée en plusieurs fois : instantané. Bail : successif, donc pas de vraie rétroactivité.</p>`],
 ["<i>Intuitu personae</i>",0,`<p>Conclu en raison de la personne : l’erreur sur la personne est un vice, son décès met fin au contrat.</p>`],
 ["Civil, commercial, mixte",0,`<p>Selon la qualité des parties ou l’objet. Intérêt : preuve libre entre entreprises ou contre elles.</p>`],
 ["Principal ou accessoire",0,`<p>L’accessoire (gage, caution, hypothèque) disparaît avec le principal.</p>`],
 ["Cadre, consommateur, adhésion",0,`<p>Contrat-cadre : règles des contrats futurs. Consommateur : personne physique hors de son activité professionnelle, face à une entreprise. Adhésion : clauses imposées, non négociables.</p>`] ]);
syn("3. Les grands principes", [
 ["Liberté et autonomie",1,`<p>Libre de contracter, de choisir son partenaire et le contenu. Limites : ordre public, lois impératives, bonnes mœurs.</p>`],
 ["Consensualisme",1,`<p>L’accord des volontés suffit : <i>solo consensu</i>.</p>`],
 ["Convention-loi",1,`<p><i>Pacta sunt servanda</i> : ni une partie seule ni le juge ne modifient le contrat. Exceptions : résiliation permise par la loi ou le contrat ; clause pénale excessive ; délai de grâce ; imprévision.</p>`],
 ["Relativité",1,`<p>Le contrat ne crée de droits et de dettes qu’entre les parties. Exceptions : <b>stipulation pour autrui</b> et <b>action directe</b> (bailleur et sous-locataire, sous-traitant, victime et assureur).</p>`],
 ["Porte-fort",0,`<p>Je promets qu’un tiers fera quelque chose. Lui n’est pas tenu ; moi, je le suis.</p>`],
 ["Opposabilité",1,`<p>L’existence du contrat s’impose à tous. Deux actions pour l’écarter : <b>simulation</b> (contrat fictif) et <b>paulienne</b> (appauvrissement frauduleux). Elles ne profitent qu’à celui qui agit.</p>`],
 ["Conditions de l’action paulienne",1,`<ol><li>acte d’appauvrissement volontaire et frauduleux ;</li><li>créance antérieure ;</li><li>insolvabilité ;</li><li>complicité du tiers, si l’acte est à titre <b>onéreux</b>.</li></ol>`],
 ["Bonne foi",0,`<p>Avant et pendant le contrat : informer, collaborer, ne pas nuire (article 5.71).</p>`] ]);
syn("4. Les conditions de validité", [
 ["Quatre conditions",1,`<p>Consentement, capacité, objet, cause.</p>`],
 ["Erreur",1,`<p>Déterminante, connue de l’autre partie (ou qu’il devait connaître), <b>excusable</b>. L’erreur-obstacle porte sur la nature du contrat ou sur la chose : les volontés ne se sont pas rencontrées.</p>`],
 ["Dol",1,`<p>Tromperie intentionnelle, y compris un <b>silence</b>. Principal : nullité et dommages. Incident : dommages.</p>`],
 ["Violence",1,`<p>Menace déterminante, sérieuse et illégitime. Mêmes effets que le dol.</p>`],
 ["Lésion et abus de circonstances",1,`<p><b>Lésion</b> : en principe sans effet, sauf vente d’immeuble à moins de 5/12 de la valeur. <b>Abus de circonstances</b> : disproportion manifeste, faiblesse de l’autre, abus de cette faiblesse. Le juge réduit ou annule.</p>`],
 ["Objet",1,`<p>Possible, licite, certain, et dans le commerce pour la chose elle-même. S’apprécie à la conclusion.</p>`],
 ["Cause",1,`<p>Le mobile déterminant : licite, réel, exact. Une seule cause illicite suffit.</p>`],
 ["Clause accessoire illicite",0,`<p>La clause tombe, le contrat reste.</p>`] ]);
syn("5. Nullités et formation", [
 ["Absolue ou relative",1,`<p>Ordre public et bonnes mœurs : absolue, invoquée par tous. Autres causes : relative, invoquée par la partie protégée, qui peut confirmer.</p>`],
 ["Trois voies",1,`<p>Jugement, accord des parties, notification unilatérale à ses risques et périls.</p>`],
 ["Délais",1,`<p><b>5 ans</b> après la découverte, <b>20 ans</b> au plus après le contrat. Lésion : 2 ans. L’exception de nullité ne se prescrit pas.</p>`],
 ["Offre et acceptation",1,`<p>Offre précise et ferme. Réceptice : irrévocable dès réception. Au public : dès qu’elle est exprimée. Sans délai : un temps raisonnable. Acceptation avec réserve = contre-offre. Silence ≠ acceptation.</p>`],
 ["Entre absents",1,`<p>Au lieu et au moment où l’offrant connaît, ou aurait pu connaître, l’acceptation. Par voie électronique : domicile de l’offrant.</p>`],
 ["Promesse",1,`<p>Contrat qui donne une option, cessible, sur un contrat déjà défini.</p>`] ]);

_c.PATTERNS = [ { t:"Classer un contrat", n:"Huit classifications dans le syllabus", d:"Chaque classification se termine par « Intérêt de la classification » : c’est ce qu’il faut savoir justifier.", ex:["d7-p4","d7-p5","d7-p6","d7-p7"] }, { t:"Vice de consentement dans un récit", n:"Voiture, tableau, terrain", d:"Une histoire courte, un vice à nommer, ses conditions, puis la sanction.", ex:["d7-p13","d7-p14","d7-p15","d7-o1"] }, { t:"Offre, acceptation, promesse", n:"Exemples de Florence et du vélo", d:"Dire si le contrat est formé, quand et où.", ex:["d7-p22","d7-p23","d7-p24","d7-p25"] } ];
_c.TRAPS = [ ["Vocabulaire","Contrat unilatéral et acte unilatéral","Contrat : deux volontés, un seul obligé. Acte : une seule volonté."],["Raisonnement","Transférer la propriété = faire","C’est « donner ». Délivrer, c’est « faire »."],["Raisonnement","Croire qu’un écrit est toujours nécessaire","Il sert à <b>prouver</b>. La plupart des contrats se forment sans lui."],["Énoncé","Dol principal ou incident","Cherche la phrase « il aurait acheté quand même »."],["Raisonnement","Nullité et inopposabilité","L’action paulienne ne supprime pas la donation."],["Calcul","Compter 5 ans sans vérifier les 20 ans","Prends la date la plus proche."],["Raisonnement","Accepter « à 250 € » forme le contrat","C’est une contre-offre."],["Raisonnement","Toute lésion annule un contrat","Seulement les cas prévus par la loi, ou l’abus de circonstances."] ];
_c.FORMULAS = [ ["Obligation","Lien de droit : le débiteur doit une prestation au créancier","Donner, faire, ne pas faire"],["Obligation de résultat","L’échec fait présumer la faute","Cause étrangère pour se libérer"],["Obligation de moyens","Tout mettre en œuvre, sans garantir","Le créancier prouve"],["Contrat consensuel, formel, réel","Accord ; accord et formalité ; accord et remise","Consensuel = règle"],["Convention-loi","Le contrat tient lieu de loi entre les parties","<i>Pacta sunt servanda</i>"],["Relativité","Ni droit ni dette pour un tiers","Exceptions : stipulation pour autrui, action directe"],["Action paulienne","Rendre inopposable un appauvrissement frauduleux","Créance antérieure"],["Dol","Tromperie intentionnelle qui provoque une erreur","Principal ou incident"],["Lésion énorme","$\"prix\" < 5/12 × \"valeur\"$","Vente d’immeuble, 2 ans"],["Nullité relative","Invoquée par la partie protégée","Peut être confirmée"],["Nullité absolue","Invoquée par tous, même d’office","Ordre public"],["Offre","Proposition précise et ferme","Irrévocable"],["Promesse","Contrat qui crée une option","Cessible"] ];
_c.COMPARE = [ { t:"Erreur, dol, violence", h:["","Erreur","Dol","Violence"], r:[["Origine","la victime se trompe seule","l’autre la trompe","elle est menacée"],["Condition propre","excusable et connue de l’autre","intentionnel","illégitime et sérieuse"],["Sanction","nullité relative","nullité et dommages, ou dommages seuls","comme le dol"]] }, { t:"Offre ou promesse", h:["","Offre","Promesse"], r:[["Nature","acte unilatéral","contrat"],["Le contrat naît à","l’acceptation","la levée de l’option"],["Cessible","non","oui"]] } ];
_c.REFLEXES = ["Combien d’obligés ? Un : unilatéral. Deux : synallagmatique.","Accord, acte ou remise ?","Nullité : qui la règle protège-t-elle ?","« Oui, mais » = contre-offre.","5 ans après la découverte, 20 ans maximum."];
_c.CARDS = [ ["Trois objets possibles d’une obligation ?","Donner, faire, ne pas faire."],["Obligation de résultat : qui prouve ?","Le débiteur, une cause étrangère."],["Deux contrats réels ?","Le prêt et le dépôt."],["Trois contrats formels ?","Donation, hypothèque, contrat de mariage."],["Preuve d’un contrat synallagmatique ?","Autant d’originaux que de parties."],["Trois limites à l’autonomie de la volonté ?","Ordre public, lois impératives, bonnes mœurs."],["Deux exceptions à la relativité du contrat ?","Stipulation pour autrui et action directe."],["Quatre conditions de validité d’un contrat ?","Consentement, capacité, objet, cause."],["Dol incident ?","Dommages et intérêts, sans nullité."],["Seuil de la lésion pour un immeuble ?","Moins de 5/12 de la valeur."],["Délai de l’action en nullité ?","5 ans après la découverte, 20 ans au plus."],["Où se forme un contrat entre absents ?","Là où l’offrant connaît l’acceptation."],["Offre ou promesse : laquelle est un contrat ?","La promesse."] ];
