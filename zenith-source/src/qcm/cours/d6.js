/* ===== DROIT, PARTIE 6 ===== */
chapter({ id:"d6", course:"droit", n:"6", t:"Droits réels d’usage et sûretés réelles",
  themes:{ usu:"Usufruit", ser:"Servitudes", sup:"Superficie", emp:"Emphytéose", con:"Concours des créanciers", gar:"Gage et hypothèque" },
  prof:{ intro:"Une seule idée : le droit de propriété se <b>découpe</b>. Pour chaque droit, sois capable de dire qui a l’usage, qui a les fruits, qui peut disposer, combien de temps cela dure et comment cela finit. Les durées (vie, 99 ans, 15 ans, 30 ans) sont faites pour les QCM.", ...PROFD,
    absent:"Traductions maladroites dans ton syllabus : « bénéficiaire effectif » veut dire usufruitier, « terrain de desserte » fonds servant, « remembrement » consolidation, « loi de la concurrence » concours des créanciers. Pour les servitudes apparentes, il indique une prescription de 30 ans, sans reprendre le délai de 10 ans de la partie 5." } });

qcm("p1", "P|Qui touche le loyer ?", "usu", `Une maison appartient à Léo en nue-propriété et à sa mère en usufruit. Elle est louée. Qui perçoit le loyer ?`,
 ["Léo, car il est propriétaire","Sa mère, usufruitière","Les deux, par moitié","Le locataire en est dispensé"], 1, `L’usufruitier a l’<i>usus</i> et le <i>fructus</i>. Le loyer est un fruit.`,
 ["Le nu-propriétaire n’a que l’<i>abusus</i>.","Bonne réponse.","Ils n’ont pas le même droit : pas d’indivision.","Le bail reste valable."],
 "Usufruitier : usage et fruits. Nu-propriétaire : disposer.");
qcm("p2", "P|Décès avant le terme", "usu", `Un usufruit est constitué pour 10 ans. L’usufruitière meurt après 6 ans. Que se passe-t-il ?`,
 ["L’usufruit passe à ses héritiers pour 4 ans","L’usufruit continue jusqu’aux 10 ans","L’usufruit s’éteint tout de suite","L’usufruit passe à l’État"], 2, `L’usufruit est <b>viager</b> : c’est une règle d’ordre public. Il finit à la première des deux dates.`,
 ["Il ne se transmet pas par décès.","Le décès l’emporte sur le terme.","Bonne réponse.","Le nu-propriétaire devient plein propriétaire."],
 "Terme fixé ou décès : le plus proche gagne.");
qcm("p3", "P|Usufruit sur de l’argent", "usu", `Un usufruit porte sur une somme de 10.000 €. Quelle particularité présente-t-il ?`,
 ["Il est nul, l’argent est consomptible","L’usufruitier peut dépenser la somme","L’usufruitier ne peut toucher que les intérêts","La somme reste chez le nu-propriétaire"], 1, `C’est un <b>quasi-usufruit</b> : l’usufruitier a aussi l’<i>abusus</i>. À la fin, il doit rendre la même quantité.`,
 ["Il est valable, avec un régime spécial.","Bonne réponse.","Ce serait un usufruit ordinaire.","Elle est remise à l’usufruitier."],
 "Chose consomptible : <b>quasi</b>-usufruit, donc dette de restitution.");
qcm("p4", "P|Âge et valeur", "usu", `Deux usufruits portent sur des maisons identiques. L’un appartient à une personne de 40 ans, l’autre à une personne de 80 ans. Que peut-on dire ?`,
 ["Celui de la personne de 80 ans vaut plus","Les deux ont la même valeur","Celui de la personne de 40 ans vaut plus","La valeur ne dépend que du loyer"], 2, `Sa durée probable est plus longue. En miroir, la <b>nue-propriété</b> vaut moins.`,
 ["Sa durée probable est plus courte.","L’espérance de vie compte.","Bonne réponse.","L’âge entre dans le calcul."],
 "Usufruitier jeune : usufruit cher, nue-propriété bon marché.");
const PAY = ["Usufruitier","Nu-propriétaire","Les deux, au prorata"];
calc("p5", "P|Qui paie quoi ?", "usu", 5, `Une maison est grevée d’un usufruit, qui vaut 40 % de la pleine propriété. Qui paie, selon le nouveau Code civil ?`,
 [["Dépenses", [["Entretien de la chaudière", { opt:PAY, v:0 }], ["Précompte immobilier", { opt:PAY, v:0 }], ["Réfection complète de la toiture", { opt:PAY, v:2 }]], `Entretien et charges ordinaires : usufruitier. <b>Grosses réparations</b> (structure, coût exceptionnel) : elles incombent au nu-propriétaire, mais l’usufruitier y contribue au prorata de la valeur de son droit.`],
  ["La toiture coûte 20.000 €. Part de chacun ?", [["Usufruitier (€)", 8000], ["Nu-propriétaire (€)", 12000]], `$0,4*20000$ et $0,6*20000$.`]],
 "Entretien : 100 % usufruitier. Gros travaux : partagés selon la valeur des droits.");
qcm("p6", "P|Vente par le nu-propriétaire", "usu", `Un nu-propriétaire vend son droit à un investisseur. Quel est l’effet pour l’usufruitier ?`,
 ["Il doit quitter les lieux","Son droit continue jusqu’à son terme","Il reçoit la moitié du prix","Il peut faire annuler la vente"], 1, `Un droit réel suit la chose : la vente ne concerne que la nue-propriété.`,
 ["Son droit est opposable à l’acheteur.","Bonne réponse.","Le partage du prix suppose une vente commune de la pleine propriété.","Le nu-propriétaire peut disposer de son droit."],
 "<i>Nemo plus iuris</i> : il ne vend que ce qu’il a.");
qcm("p7", "P|Usufruit d’une société", "usu", `Une société reçoit un usufruit. Quelle est sa durée maximale ?`,
 ["15 ans","30 ans","99 ans","La vie de son gérant","Aucune limite"], 2, `Une société pourrait exister sans fin : la loi fixe un maximum. La faillite ou la dissolution y met fin plus tôt.`,
 ["Durée minimale de l’emphytéose.","Délai de prescription.","Bonne réponse.","Seule la société est titulaire.","L’usufruit est toujours temporaire."],
 "Personne physique : sa vie. Personne morale : 99 ans.");
qcm("p8", "P|Consolidation", "usu", `Une veuve est usufruitière d’une maison. Son fils unique, nu-propriétaire, meurt sans enfant ni testament et elle hérite de lui. Que devient l’usufruit ?`,
 ["Il s’éteint par consolidation","Il passe à l’État","Il continue à côté de la propriété","Il s’éteint par déchéance"], 0, `Les qualités d’usufruitier et de nu-propriétaire se réunissent sur la même tête : elle est pleine propriétaire.`,
 ["Bonne réponse.","L’État n’hérite qu’en l’absence de successeur.","On ne peut pas avoir un usufruit sur sa propre chose.","La déchéance sanctionne un abus."],
 "Deux qualités, une seule tête : consolidation (usufruit) ou confusion (servitude).");
qcm("p9", "P|Usufruit conjoint", "usu", `Deux époux ont un usufruit <b>conjoint</b>. Le mari meurt. Que devient sa part ?`,
 ["Elle revient au nu-propriétaire","Elle passe à ses enfants","Elle profite à son épouse","Elle est vendue"], 2, `L’usufruit conjoint ne s’éteint qu’au décès du <b>dernier</b> usufruitier.`,
 ["Ce serait la règle pour deux usufruits séparés.","L’usufruit ne se transmet pas par héritage.","Bonne réponse.","Aucune vente n’est prévue."],
 "Conjoint : en même temps. Successif : l’un après l’autre. Dans les deux cas, le survivant profite.");
qcm("p10", "P|Conditions d’une servitude", "ser", `Paul possède deux terrains voisins et passe par l’un pour rejoindre l’autre. Existe-t-il une servitude de passage ?`,
 ["Oui, dès le premier passage","Oui, si le passage est visible","Oui, après 30 ans","Non, les deux fonds sont à lui"], 3, `Il faut deux fonds appartenant à des propriétaires <b>différents</b>. Si Paul en vend un, une servitude peut naître par <b>destination du propriétaire</b>.`,
 ["Il exerce simplement son droit de propriété.","L’apparence ne suffit pas.","On ne prescrit pas contre soi-même.","Bonne réponse."],
 "Nul n’a de servitude sur sa propre chose.");
qcm("p11", "P|Terrain enclavé", "ser", `Un terrain n’a aucun accès à la route. Que peut exiger son propriétaire ?`,
 ["Un passage gratuit chez le voisin","Rien sans l’accord du voisin","Un passage, contre indemnité","L’achat forcé du terrain voisin"], 2, `C’est une servitude <b>légale</b>. L’indemnité est proportionnelle au dommage causé.`,
 ["Le voisin a droit à une indemnité.","La loi l’impose au voisin.","Bonne réponse.","La loi n’organise pas de vente forcée entre voisins."],
 "Enclave : passage légal, mais pas gratuit.");
qcm("p12", "P|Acquérir par le temps", "ser", `Quelle servitude peut s’acquérir par prescription ?`,
 ["Une interdiction de construire","Un aqueduc visible","Une servitude cachée","Aucune servitude"], 1, `Seules les servitudes <b>apparentes</b> : la possession doit être publique.`,
 ["Elle ne se manifeste par aucun signe extérieur.","Bonne réponse.","La possession clandestine ne produit pas d’effet.","Les servitudes apparentes le peuvent."],
 "Apparente = publique = prescriptible.");
qcm("p13", "P|Fin d’une servitude", "ser", `Le propriétaire du fonds dominant achète le fonds servant. Quel est l’effet sur la servitude ?`,
 ["Elle s’éteint par confusion","Elle devient perpétuelle","Elle passe aux anciens propriétaires","Elle s’éteint après 30 ans"], 0, `Un seul propriétaire pour les deux fonds.`,
 ["Bonne réponse.","Il n’y a plus de servitude sur sa propre chose.","Elle est attachée aux fonds, pas aux personnes.","L’effet est immédiat ; 30 ans, c’est le non-usage."],
 "Confusion, non-usage de 30 ans, perte d’utilité, terme, renonciation, jugement.");
qcm("p14", "P|Droit de superficie", "sup", `Une société obtient un droit de superficie et bâtit un entrepôt sur un terrain communal. À qui appartient l’entrepôt pendant la durée du droit ?`,
 ["À la commune, par accession","À la commune, qui doit une indemnité","Aux deux, en copropriété","À la société, superficiaire"], 3, `Le droit de superficie <b>paralyse l’accession</b> : il donne la propriété des volumes bâtis.`,
 ["L’accession est différée jusqu’à la fin du droit.","L’indemnité se discute à la fin.","Il y a deux propriétés superposées, pas une copropriété.","Bonne réponse."],
 "Superficie = propriété du <b>dessus</b>. Le sol, ou tréfonds, reste à l’autre.");
qcm("p15", "P|Durée de l’emphytéose", "emp", `Un propriétaire veut accorder un droit d’emphytéose de 10 ans. Est-ce possible ?`,
 ["Oui, la durée est libre","Oui, le maximum est de 99 ans","Non, le minimum est de 15 ans","Non, le minimum est de 27 ans"], 2, `Entre <b>15</b> et <b>99</b> ans, règle impérative. La superficie n’a pas de minimum.`,
 ["La durée est encadrée.","Le maximum est exact, mais il existe aussi un minimum.","Bonne réponse.","Ce n’est pas le chiffre de ton syllabus."],
 "Emphytéose : 15 à 99. Superficie : 99 au plus, sauf immeuble complexe.");
qcm("p16", "P|Un super-usufruit", "emp usu", `Quel pouvoir l’emphytéote a-t-il, mais <b>pas</b> l’usufruitier ?`,
 ["Percevoir tous les fruits du bien","Modifier la destination du bien","Utiliser le bien","Céder son droit"], 1, `Sauf clause contraire, l’emphytéote peut changer la destination de l’immeuble. L’usufruitier doit la respecter.`,
 ["Les deux le peuvent.","Bonne réponse.","Les deux le peuvent.","Les deux le peuvent."],
 "L’emphytéote fait presque tout, sauf diminuer la valeur du bien. En échange, il paie <b>tout</b>.");
const DRU = ["Usufruit","Servitude","Superficie","Emphytéose"];
calc("p17", "P|Quel droit réel d’usage ?", "usu ser sup emp", 5, `Associe chaque caractéristique au bon droit.`,
 [["Caractéristiques", [["S’éteint au plus tard au décès du titulaire", { opt:DRU, v:0 }], ["Peut porter sur un meuble", { opt:DRU, v:0 }], ["Suppose deux fonds", { opt:DRU, v:1 }], ["En principe perpétuel", { opt:DRU, v:1 }], ["Donne la propriété de volumes chez autrui", { opt:DRU, v:2 }], ["Durée minimale de 15 ans", { opt:DRU, v:3 }], ["Le titulaire paie toutes les réparations et tous les impôts", { opt:DRU, v:3 }]],
  `L’usufruit est viager et peut porter sur un meuble. La servitude suit les fonds. La superficie donne une propriété. L’emphytéose donne une jouissance presque complète, avec toutes les charges.`]],
 "Durée, objet, étendue des pouvoirs, charges : les quatre critères de comparaison.");
calc("p18", "P|Concours sans garantie", "con", 5, `Un débiteur insolvable n’a que 30.000 €. Il doit 60.000 € à A et 40.000 € à B. Aucun n’a de garantie.`,
 [["Combien reçoit chacun ?", [["A (€)", 18000], ["B (€)", 12000]], `Créanciers <b>chirographaires</b> : même proportion, $30000/100000 = 30$ %.`]],
 "Actif divisé par passif : c’est la part que chacun récupère.");
calc("p19", "P|Concours avec un gage", "con gar", 7, `Même débiteur : 30.000 € d’actif, dont une machine qui vaut 20.000 €. Il doit 60.000 € à A et 40.000 € à B. A a un gage inscrit sur la machine.`,
 [["Combien reçoit chacun, en tout ?", [["A (€)", 25000], ["B (€)", 5000]], `<p>A est payé d’abord sur la machine : 20.000 €. Il lui reste dû 40.000 €, pour lesquels il est chirographaire.</p><p>Les autres biens, 10.000 €, se partagent entre A (40.000) et B (40.000) : 5.000 € chacun.</p>`]],
 "La préférence s’arrête à la valeur du bien gagé ; pour le reste, tout le monde est à égalité.");
qcm("p20", "P|Origine des privilèges", "con", `D’où peut naître un privilège ?`,
 ["D’un contrat","D’un testament","De la loi uniquement","D’un usage entre commerçants"], 2, `« Pas de privilège sans texte. »`,
 ["Un contrat peut créer un gage ou une hypothèque.","Un testament peut créer une hypothèque.","Bonne réponse.","L’usage ne suffit pas."],
 "Gage et hypothèque : contrat possible. Privilège : loi seule.");
qcm("p21", "P|Le gagiste imprudent", "gar", `Un créancier détient une voiture en gage et part en vacances avec. Que risque-t-il ?`,
 ["Rien, il en a la possession","La déchéance de son gage","La nullité du prêt","Une simple remarque du juge"], 1, `Le créancier gagiste doit <b>conserver</b> la chose, pas l’utiliser. L’abus de jouissance lui fait perdre son droit.`,
 ["Garder n’est pas utiliser.","Bonne réponse.","Le contrat principal reste valable.","La sanction est la déchéance."],
 "Gage avec dépossession : garder, ne pas user, restituer.");
qcm("p22", "P|Droit de suite", "gar", `Une maison hypothéquée est vendue à un tiers et le crédit n’est plus payé. Que peut faire la banque ?`,
 ["Rien, la maison a changé de main","Poursuivre seulement le premier propriétaire","Faire annuler la vente","Saisir la maison chez l’acheteur"], 3, `L’hypothèque est un droit <b>réel</b> : elle suit l’immeuble. C’est le droit de suite.`,
 ["Un droit réel suit la chose.","Elle le peut, mais elle a aussi un droit sur l’immeuble.","La vente reste valable.","Bonne réponse."],
 "Deux forces de l’hypothèque : <b>suite</b> et <b>préférence</b>.");
qcm("p23", "P|Maison hypothéquée détruite", "gar", `Une maison hypothéquée brûle. L’assureur verse 200.000 €. Que devient la garantie de la banque ?`,
 ["Elle disparaît avec la maison","Elle passe sur l’indemnité d’assurance","Elle passe sur la voiture du débiteur","Elle est réduite de moitié"], 1, `C’est la <b>subrogation réelle</b> : le bien de remplacement suit le même régime.`,
 ["Ce serait vrai sans valeur de remplacement.","Bonne réponse.","Elle suit le bien de remplacement, pas n’importe quel bien.","Elle porte sur l’indemnité entière."],
 "Subrogation <b>réelle</b> : une chose en remplace une autre. <b>Personnelle</b> : une personne en remplace une autre.");
open("o1", "P|Cas pratique : la maison familiale", "usu", 10, `<p>Au décès de son mari, Rosa reçoit l’usufruit de la maison ; ses deux enfants, la nue-propriété. Réponds à chaque question :</p><ol><li>Rosa veut louer la maison et garder les loyers. Le peut-elle ?</li><li>La charpente menace de s’effondrer. Qui paie ?</li><li>Les enfants veulent vendre la maison en pleine propriété. Le peuvent-ils sans elle ?</li><li>Rosa laisse la maison se dégrader depuis des années. Que peuvent faire les enfants ?</li></ol>`,
 ["Usufruit légal du conjoint survivant","1 : oui, usus et fructus","2 : grosse réparation, nu-propriétaires, avec contribution de Rosa au prorata","2 : sauf si la dégradation vient d’un défaut d’entretien de Rosa","3 : non, ils ne peuvent vendre que la nue-propriété","3 : avec l’accord de Rosa, vente commune et partage du prix","4 : déchéance pour abus de jouissance, demandée au tribunal","4 : droit de visite annuel du nu-propriétaire"],
 `<ol><li><b>Oui.</b> Elle a l’usage et les fruits. Elle peut donner le bien en location, dans les limites de son droit.</li><li><b>Les enfants</b>, car c’est une grosse réparation ; Rosa contribue au prorata de la valeur de son usufruit. Si la charpente souffre d’un défaut d’entretien de Rosa, c’est elle qui répond.</li><li><b>Non.</b> <i>Nemo plus iuris</i> : seuls, ils vendent la nue-propriété. Avec Rosa, ils vendent la pleine propriété et partagent le prix selon la valeur de leurs droits.</li><li>Demander au tribunal la <b>déchéance</b> de l’usufruit. Ils peuvent visiter la maison une fois par an pour en constater l’état.</li></ol>`,
 "Commence toujours par écrire qui a l’usus, le fructus et l’abusus.");
open("o2", "P|Comparer trois droits", "usu sup emp", 9, `Compare l’usufruit, la superficie et l’emphytéose : objet, pouvoirs, durée, réparations.`,
 ["Usufruit : meuble ou immeuble ; superficie et emphytéose : immeubles","Usufruit : usus et fructus, destination à respecter","Superficie : propriété des volumes bâtis","Emphytéose : pleine jouissance, destination modifiable, sans diminuer la valeur","Durées : vie ou 99 ans ; 99 ans ; 15 à 99 ans","Réparations : entretien ; ses propres ouvrages ; toutes","Accession différée pour superficie et emphytéose"],
 `${tb("#|Usufruit|Superficie|Emphytéose","Objet|meuble ou immeuble|volumes sur, au-dessus ou sous le fonds d’autrui|immeuble","Le titulaire est|jouisseur|propriétaire des ouvrages|jouisseur presque sans limite","Destination|à respecter|libre|modifiable, sans diminuer la valeur","Durée|vie, ou 99 ans pour une personne morale|99 ans au plus|15 à 99 ans","Réparations|entretien, et une part des gros travaux|ses ouvrages seulement|toutes")}<p>Superficie et emphytéose <b>diffèrent l’accession</b> : à la fin, les constructions passent au propriétaire du sol, contre indemnité, avec un droit de rétention pour la garantir.</p>`,
 "Le superficiaire peut démolir ses ouvrages, l’emphytéote non.");
open("o3", "P|Cas pratique : le jardin sans route", "ser", 8, `Le terrain d’Adam n’a pas d’accès à la route. Sa voisine Berthe refuse qu’il passe chez elle. Peut-il l’exiger ? Dix ans plus tard, Adam achète le terrain de Berthe, puis le revend. La servitude existe-t-elle encore ?`,
 ["Fonds dominant : Adam ; fonds servant : Berthe","Servitude légale de passage pour terrain enclavé","Indemnité proportionnelle au dommage","Berthe doit s’abstenir de gêner le passage","Achat : un seul propriétaire, confusion","Revente : destination du propriétaire possible si le passage est apparent, ou nouvelle demande légale"],
 `<p><b>Oui, il peut l’exiger.</b> Son fonds est enclavé : la loi lui accorde un passage, contre une indemnité proportionnelle au dommage. Berthe, propriétaire du fonds servant, doit le respecter.</p><p><b>Après l’achat</b>, les deux fonds appartiennent à Adam : la servitude s’éteint par <b>confusion</b>.</p><p><b>Après la revente</b>, une servitude peut naître par <b>destination du propriétaire</b> si le passage était apparent au moment de la division. Sinon, et si le terrain est de nouveau enclavé, son propriétaire demande un passage légal.</p>`,
 "Nomme le fonds dominant et le fonds servant avant tout raisonnement.");

syn("1. Le découpage de la propriété", [
 ["Vue d’ensemble",1,`${tb("Usage et fruits|Disposer","usufruit|nue-propriété","superficie|tréfonds","emphytéose|tréfonds")}<p>C’est le schéma « droits réels d’usage » que tu m’as envoyé.</p>`],
 ["Règles communes",1,`<p>Constitution : loi, contrat, testament, prescription acquisitive. Extinction : terme, non-usage pendant <b>30 ans</b>, confusion, déchéance pour abus, renonciation, disparition du bien.</p><p>Les définitions et les durées sont <b>impératives</b> ; presque tout le reste est supplétif.</p>`] ]);
syn("2. L’usufruit", [
 ["Définition",1,`<p>Droit réel <b>temporaire</b> d’utiliser le bien d’autrui et d’en percevoir les fruits, de manière prudente et raisonnable, en respectant sa destination, avec obligation de le restituer (article 3.138).</p>`],
 ["Durée",1,`<p>Au plus la vie de l’usufruitier (ordre public). Personne morale : 99 ans.</p>`],
 ["Usufruitier",1,`<ul><li>Peut : utiliser, louer, percevoir les fruits, céder ou hypothéquer son droit.</li><li>Doit : dresser un <b>inventaire</b>, conserver la substance, payer l’<b>entretien</b> et les charges ordinaires, contribuer aux gros travaux, restituer.</li></ul>`],
 ["Nu-propriétaire",1,`<ul><li>Peut : disposer de la nue-propriété, visiter le bien une fois par an, demander la déchéance.</li><li>Doit : ne pas gêner l’usufruitier, prendre en charge les <b>grosses réparations</b>.</li></ul>`],
 ["Conjoint et successif",0,`<p>Conjoint : plusieurs usufruitiers en même temps. Successif : l’un après l’autre, à condition de survivre au précédent. Extinction au décès du dernier.</p>`],
 ["Quasi-usufruit",1,`<p>Sur une chose consomptible : le titulaire a les trois attributs et doit restituer la même quantité et qualité.</p>`],
 ["Usages pratiques",0,`<p>Droits du conjoint ou du cohabitant légal survivant ; planification successorale : donner la nue-propriété et garder l’usufruit.</p>`] ]);
syn("3. Les servitudes", [
 ["Définition",1,`<p>Charge qui grève un <b>fonds servant</b> pour l’utilité d’un <b>fonds dominant</b>. Deux fonds, deux propriétaires, un lien d’utilité.</p>`],
 ["Caractères",1,`<p>Droit réel, accessoire du fonds, indivisible, en principe <b>perpétuel</b>.</p>`],
 ["Constitution",1,`<ul><li><b>Loi</b> : passage en cas d’enclave, vues, écoulement des eaux.</li><li><b>Contrat</b> ou testament : nombre illimité.</li><li><b>Prescription</b> : servitudes <b>apparentes</b> seulement.</li><li><b>Destination du propriétaire</b> : fonds divisés, lien de service apparent au moment de la division.</li></ul>`],
 ["Extinction",1,`<p>Confusion, non-usage de 30 ans, perte d’utilité (jugement), terme, renonciation.</p>`],
 ["Actions",0,`<p><b>Confessoire</b> : faire reconnaître. <b>Négatoire</b> : nier. <b>Possessoires</b> : servitudes apparentes.</p>`] ]);
syn("4. Superficie et emphytéose", [
 ["Superficie",1,`<p>Propriété de <b>volumes</b>, bâtis ou non, sur, au-dessus ou sous le fonds d’autrui. Maximum 99 ans, sans minimum. Perpétuelle possible pour un immeuble complexe à usages variés.</p>`],
 ["Emphytéose",1,`<p>Plein usage et pleine jouissance d’un immeuble d’autrui, sans en diminuer la valeur. De <b>15 à 99 ans</b>. Redevance annuelle, le <b>canon</b>, possible mais plus obligatoire.</p>`],
 ["Point commun",1,`<p>L’accession est <b>différée</b> à la fin du droit. Indemnité : le plus petit montant entre coût et plus-value.</p>`] ]);
syn("5. Garantie générale et concours", [
 ["Deux règles",1,`<ol><li>Tout le patrimoine du débiteur garantit ses dettes.</li><li>En cas d’insolvabilité, les créanciers sont <b>égaux</b> : chacun reçoit la même proportion.</li></ol>`],
 ["Ordre de paiement",1,`<p>Créanciers privilégiés, puis hypothécaires, puis <b>chirographaires</b>, au prorata. Les sûretés spéciales font échapper au concours.</p>`],
 ["Privilège",0,`<p>Accordé par la loi seule. Général (frais de justice) ou spécial (vendeur impayé).</p>`] ]);
syn("6. Gage et hypothèque", [
 ["Gage",1,`<ul><li>Meuble. Contrat <b>consensuel</b>, synallagmatique, accessoire.</li><li>Opposable par dépossession ou inscription au registre.</li><li>Réalisation : vente, location, ou appropriation avec accord et expertise. Avertissement <b>10 jours</b> avant, 3 jours si le bien est périssable.</li><li>Le gagiste en possession a un <b>droit de rétention</b>.</li></ul>`],
 ["Hypothèque",1,`<ul><li>Immeuble, sans dépossession : le débiteur garde l’usage.</li><li>Origines : loi, contrat <b>formel</b>, testament.</li><li><b>Droit de suite</b> et droit de préférence. Pas de droit de rétention.</li><li>Rang : date d’inscription, <i>prior tempore potior iure</i>.</li></ul>`],
 ["Fin des sûretés",0,`<p>Elles sont <b>accessoires</b> : la dette payée, elles disparaissent. Aussi : renonciation, nullité, perte du bien sans subrogation réelle.</p>`] ]);

_c.PATTERNS = [ { t:"Une famille, une maison, un usufruit", n:"Exemple dominant du syllabus", d:"Conjoint survivant, enfants nus-propriétaires : loyer, toiture, vente, décès. Toutes les règles se posent sur la même histoire.", ex:["d6-p1","d6-p5","d6-p8","d6-o1"] }, { t:"Les durées", n:"Chiffres impératifs", d:"Vie ou 99 ans, 15 à 99 ans, 30 ans de non-usage : les seules valeurs que les parties ne peuvent pas changer.", ex:["d6-p2","d6-p7","d6-p15"] }, { t:"Répartir l’argent", n:"Exemple chiffré du syllabus", d:"Débiteur insolvable : proportion entre chirographaires, préférence pour le créancier garanti.", ex:["d6-p18","d6-p19"] } ];
_c.TRAPS = [ ["Raisonnement","Faire payer toute la toiture au nu-propriétaire","L’usufruitier contribue au prorata de son droit."],["Raisonnement","Un usufruit qui passe aux héritiers","Jamais : il est viager."],["Vocabulaire","Usufruitier et nu-propriétaire copropriétaires","Ils ont des droits différents : pas d’indivision, pas de partage à demander."],["Vocabulaire","Fonds dominant et fonds servant","Le dominant <b>profite</b>, le servant <b>supporte</b>."],["Raisonnement","Superficie et accession","Le superficiaire est propriétaire de ce qu’il bâtit, pendant la durée du droit."],["Calcul","Donner toute la créance au gagiste","Sa préférence s’arrête à la valeur du bien gagé."],["Vocabulaire","Privilège, gage, hypothèque","Loi seule ; meuble ; immeuble."],["Raisonnement","Prescrire une servitude non apparente","Impossible : la possession n’est pas publique."] ];
_c.FORMULAS = [ ["Usufruit","Droit temporaire d’utiliser le bien d’autrui et d’en percevoir les fruits","Viager, ou 99 ans"],["Quasi-usufruit","Usufruit sur une chose consomptible","Restituer la même quantité"],["Servitude","Charge sur un fonds pour l’utilité d’un autre","Deux propriétaires"],["Superficie","Propriété de volumes sur le fonds d’autrui","99 ans au plus"],["Emphytéose","Pleine jouissance d’un immeuble d’autrui","15 à 99 ans"],["Consolidation","Usufruit et nue-propriété réunis sur une même tête","Pleine propriété"],["Subrogation réelle","Un bien en remplace un autre et suit le même régime","Indemnité d’assurance"],["Concours","Part de chacun = actif / passif","Créanciers chirographaires"],["Droit de suite","Suivre le bien chez un nouvel acquéreur","Hypothèque"],["Droit de rétention","Garder la chose jusqu’au paiement","Gage avec dépossession"] ];
_c.COMPARE = [ { t:"Usufruit, superficie, emphytéose", h:["","Usufruit","Superficie","Emphytéose"], r:[["Durée minimale","aucune","aucune","15 ans"],["Durée maximale","vie, ou 99 ans","99 ans","99 ans"],["Propriétaire des constructions","nu-propriétaire","superficiaire","emphytéote, pour les siennes"],["Réparations","entretien","ses ouvrages","toutes"]] }, { t:"Gage ou hypothèque", h:["","Gage","Hypothèque"], r:[["Objet","meuble","immeuble"],["Contrat","consensuel","formel"],["Rétention","oui, avec dépossession","non"],["Déchéance pour abus","possible","sans objet"]] } ];
_c.REFLEXES = ["J’écris qui a l’usus, le fructus et l’abusus.","Entretien ou grosse réparation ?","Dominant profite, servant supporte.","Emphytéose : 15 à 99 ans.","Concours : le garanti d’abord, puis le prorata."];
_c.CARDS = [ ["Que reste-t-il au nu-propriétaire ?","L’<i>abusus</i>."],["Fin de l’usufruit d’une personne physique ?","Au plus tard à son décès."],["Usufruit d’une société : maximum ?","99 ans."],["Qui paie l’entretien ? Et les grosses réparations ?","L’usufruitier ; le nu-propriétaire, avec contribution de l’usufruitier."],["Quasi-usufruit ?","Usufruit d’une chose consomptible, à restituer en équivalent."],["Consolidation ?","Réunion de l’usufruit et de la nue-propriété."],["Trois conditions d’une servitude ?","Deux fonds, deux propriétaires, un lien d’utilité."],["Servitudes prescriptibles ?","Les servitudes apparentes."],["Durée de l’emphytéose ?","De 15 à 99 ans."],["Que donne la superficie ?","La propriété de volumes sur le fonds d’autrui."],["Créanciers chirographaires ?","Sans garantie : payés au prorata."],["Deux forces de l’hypothèque ?","Droit de suite et droit de préférence."],["Subrogation réelle ?","Le bien de remplacement suit le régime du bien disparu."] ];
