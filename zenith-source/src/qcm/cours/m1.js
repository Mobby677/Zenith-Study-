/* ===== MICRO, CHAPITRE 1 ===== */
chapter({ id:"m1", course:"micro", n:"1", t:"Introduction à l’économie",
  themes:{ sci:"Démarche de l’économiste", rar:"Rareté et coût d’opportunité", mar:"Raisonnement à la marge", sys:"Systèmes économiques" },
  prof:{
    intro:"Un petit chapitre, un seul QCM en janvier 2026. Il se gagne vite : le tableau « forces et faiblesses » des systèmes économiques et la définition du coût d’opportunité suffisent à presque tout couvrir. Le raisonnement à la marge, lui, revient dans tous les chapitres suivants.",
    base:"Base : examens de janvier 2026 et août 2025. Ton syllabus de TP ne contient aucun exercice sur le chapitre 1 : une seule question datée, donc aucune fréquence fiable.",
    absent:"Coût d’opportunité, positif ou normatif, tacepa, raisonnement à la marge : au programme, jamais vus dans tes annales. Les questions Type Prof les couvrent." } });

qcm("a26-1", "A|Janvier 2026|QCM 1.1|Corrigé officiel", "sys",
 `Contrairement à l’étatisme, une situation de marché pure :`,
 ["Permet d’atteindre une efficience en toute situation de concurrence","N’a pas besoin de bureaucratie coûteuse","Fait attention aux objectifs environnementaux et sociaux","Permet d’atteindre une stabilité macroéconomique grâce à son contrôle des prix"], 1,
 `L’économie de marché s’équilibre toute seule par les prix. Elle se passe donc du recueil d’informations et de la lourdeur administrative que demande la planification.`,
 ["Faux à cause de « en toute situation de concurrence » : si la concurrence est limitée (pouvoir de marché), les prix sont élevés et la production inefficiente.","Bonne réponse : c’est la première force du marché citée au cours.","C’est une force de l’économie <b>dirigée</b>. Le marché est au contraire indifférent à ces objectifs.","Double erreur : le marché pur ne contrôle pas les prix, et l’instabilité macroéconomique est une de ses faiblesses."],
 "Pour chaque proposition, demande-toi : force du marché, faiblesse du marché, ou force de l’étatisme ? Et méfie-toi de « en toute situation ».");

qcm("p1", "P|Coût d’opportunité", "rar",
 `En une journée, un artisan peut fabriquer soit 6 chaises, soit 2 tables. Quel est le coût d’opportunité d’une table ?`,
 ["2 chaises","1/3 de chaise","3 chaises","6 chaises"], 2,
 `Coût d’opportunité = |sacrifice / gain| = 6 chaises / 2 tables = <b>3 chaises par table</b>.`,
 ["2 est le nombre de tables, pas ce qu’on sacrifie.","C’est le rapport inversé : le coût d’une chaise, en tables.","Bonne réponse : 6 / 2 = 3.","6 chaises est le sacrifice pour les 2 tables, pas pour une seule."],
 "Sacrifice en haut, gain en bas. La réponse s’exprime dans l’unité du bien sacrifié.");

qcm("p2", "P|Positif ou normatif", "sci",
 `Laquelle de ces phrases relève d’une approche positive ?`,
 ["Le chômage a augmenté cette année","L’État doit réduire les inégalités","Il faut baisser les salaires","Les loyers sont trop élevés"], 0,
 `Une approche <b>positive</b> décrit un fait, admissible par tous. Une approche <b>normative</b> dit ce qu’il faudrait faire ou porte un jugement.`,
 ["Bonne réponse : un constat vérifiable.","« Doit » : une recommandation, donc normatif.","« Il faut » : normatif. C’est l’exemple du cours.","« Trop » est un jugement de valeur, donc normatif."],
 "« Il faut », « doit », « trop », « injuste » : normatif. Un chiffre qu’on peut vérifier : positif.");

qcm("p3", "P|Tacepa", "sci",
 `Un modèle prévoit que la hausse du prix du pain réduit la quantité demandée, tacepa. On observe pourtant que cette quantité a augmenté. Que peut-on conclure ?`,
 ["Le modèle est forcément faux","Le pain est forcément un bien inférieur","L’offre de pain a forcément baissé","Une autre variable a pu changer"], 3,
 `<p>« Tacepa » (toutes autres choses étant égales par ailleurs, ceteris paribus) : la prévision ne vaut que si tout le reste est constant.</p><p>Si le revenu ou les goûts ont changé en même temps, l’observation ne contredit pas le modèle.</p>`,
 ["Trop rapide : le modèle ne parle que d’un monde où seul le prix change.","Rien dans l’énoncé ne le permet.","Une baisse de l’offre expliquerait la hausse du prix, pas celle de la quantité demandée.","Bonne réponse : la condition « tacepa » n’était peut-être pas remplie."],
 "Un modèle économique se lit toujours « si rien d’autre ne change ».");

qcm("p4", "P|Rareté", "rar",
 `Au sens économique, la rareté d’un bien dépend :`,
 ["du nombre de vendeurs présents","de l’écart entre désirs et production possible","du niveau de son prix de vente","de la seule quantité de ressources disponibles"], 1,
 `Désirs « illimités » face à des ressources limitées : la rareté est l’<b>écart</b> entre ce que veulent les gens et ce qui peut être produit. C’est le problème économique central, dont tous les autres découlent.`,
 ["Le nombre de vendeurs décrit la structure du marché, pas la rareté.","Bonne réponse : les deux côtés comptent.","Le prix est une conséquence, pas la définition.","Incomplet : une ressource peu abondante que personne ne désire n’est pas rare."],
 "Rareté = désirs face à ressources. Il faut les deux.");

qcm("p5", "P|Micro ou macro", "sci",
 `Quel sujet relève de la microéconomie ?`,
 ["L’inflation en Belgique","La hausse du taux de chômage","Le prix fixé par un opérateur mobile","La croissance de la production nationale"], 2,
 `La microéconomie étudie des composantes <b>prises individuellement</b> : une entreprise, un consommateur, un marché précis. La macroéconomie étudie des <b>agrégats</b> : croissance, inflation, chômage.`,
 ["Agrégat, donc macro.","Agrégat, donc macro.","Bonne réponse : une entreprise, un marché.","Agrégat, donc macro."],
 "Un agrégat du pays entier : macro. Un acteur ou un marché : micro.");

qcm("p6", "P|Décision à la marge", "mar",
 `Une salle de sport peut ouvrir une heure de plus par jour. Cette heure rapporterait 120 € et coûterait 90 € de personnel et d’énergie. Le loyer mensuel est de 3.000 €. Que décide un gérant rationnel ?`,
 ["Ouvrir, car Bm dépasse Cm","Ne pas ouvrir, car le loyer dépasse 120 €","Ouvrir, car le loyer est déjà remboursé","Ne pas ouvrir, car Cm est positif"], 0,
 `On compare ce que l’heure <b>supplémentaire</b> rapporte et ce qu’elle coûte : Bm = 120 € &gt; Cm = 90 €. On intensifie l’activité. Le loyer est dû dans tous les cas : il n’entre pas dans la décision.`,
 ["Bonne réponse : + 30 € net par heure.","Le loyer ne dépend pas de l’heure supplémentaire.","L’énoncé ne le dit pas, et cela n’aurait aucune importance.","Un coût positif n’empêche pas d’agir : il faut le comparer au bénéfice."],
 "Une décision se prend sur ce qui change. Ce qui est payé de toute façon ne compte pas.");

calc("p7", "P|Raisonnement à la marge", "mar", 5,
 `<p>Tu hésites sur le nombre d’heures de révision de ce soir. Voici le bénéfice marginal (Bm) et le coût marginal (Cm) de chaque heure, en points :</p>${tb("#Heure|1re|2e|3e|4e|5e","Bm|10|8|6|4|2","Cm|3|3|5|5|6")}`,
 [["Combien d’heures un étudiant rationnel révise-t-il, et quel est son bénéfice net total ?", [["Heures de révision",3],["Bénéfice net total (points)",13]],
   `<p>On ajoute une heure tant que Bm &gt; Cm : 10 &gt; 3, 8 &gt; 3, 6 &gt; 5, puis 4 &lt; 5 : on s’arrête à <b>3 heures</b>.</p><p>Net = (10 − 3) + (8 − 3) + (6 − 5) = 7 + 5 + 1 = <b>13</b>. La 4e heure ferait redescendre le total à 12.</p>`]],
 "On compare Bm et Cm unité par unité, et on s’arrête à la dernière unité où Bm ≥ Cm. C’est déjà la règle Rm = Cm du chapitre 4.");

calc("p8", "P|Coût d’opportunité", "rar", 4,
 `Il te reste quelques heures avant les examens. Une heure de stats te rapporte 2 points, une heure de droit 3 points.`,
 [["Quel est le coût d’opportunité d’une heure de stats, en points de droit ? Et celui d’un point de stats, en points de droit ?", [["Une heure de stats",3],["Un point de stats",1.5]],
   `<p>Une heure de stats = une heure de droit en moins = <b>3 points</b> de droit sacrifiés.</p><p>Par point gagné : |sacrifice / gain| = 3 / 2 = <b>1,5 point</b> de droit.</p>`]],
 "Lis bien « par quoi » on divise : par heure, par point, par unité produite.");

qcm("p9", "P|Main invisible", "sys",
 `Chez Adam Smith, la « main invisible » désigne :`,
 ["l’intervention discrète de l’État sur les prix","la solidarité spontanée entre les producteurs","la planification centrale de la production","le marché, qui oriente les intérêts individuels"], 3,
 `Dans <i>La Richesse des nations</i> (1776), chacun poursuit son intérêt, et la main invisible du marché oriente ces intérêts de façon à promouvoir le bien-être économique général.`,
 ["C’est l’inverse : l’État n’intervient pas.","Les acteurs sont motivés par leur intérêt individuel, pas par la solidarité.","C’est l’économie dirigée.","Bonne réponse, et cela mène au prix d’équilibre."],
 "Main invisible = intérêt individuel + marché → bien-être général, sans État.");

qcm("p10", "P|Économie dirigée", "sys",
 `Dans une économie dirigée, l’État surestime la demande de chaussures. Que va-t-on observer ?`,
 ["Une pénurie de chaussures","Un excédent de chaussures","Une hausse libre du prix","Un équilibre par les prix"], 1,
 `L’État planifie la production d’après la demande <b>perçue</b>. Si elle dépasse la demande <b>réelle</b>, on produit trop : excédent. Sans système de prix, rien ne corrige l’erreur.`,
 ["Ce serait le cas si la demande était sous-estimée.","Bonne réponse : surproduction.","Le prix n’est pas libre dans une économie dirigée.","C’est le mécanisme d’une économie de marché."],
 "Demande perçue &gt; demande réelle : excédent. Demande perçue &lt; demande réelle : pénurie.");

qcm("p11", "P|Forces et faiblesses", "sys",
 `Laquelle de ces caractéristiques n’est pas une faiblesse de l’économie de marché ?`,
 ["L’instabilité macroéconomique","Les inégalités de propriété","La lourdeur bureaucratique","L’indifférence à l’environnement"], 2,
 `La lourdeur bureaucratique vient du recueil d’informations nécessaire à la planification : c’est une faiblesse de l’économie <b>dirigée</b>.`,
 ["Faiblesse du marché, citée au cours.","Faiblesse du marché, citée au cours.","Bonne réponse : c’est l’économie dirigée.","Faiblesse du marché, citée au cours."],
 "Apprends les deux tableaux « forces / faiblesses » ensemble : les faiblesses de l’un sont souvent les forces de l’autre.");

qcm("p12", "P|Mécanisme des prix", "sys",
 `Sur un marché libre, les consommateurs veulent acheter plus que ce qui est offert. Comment le marché se rééquilibre-t-il ?`,
 ["Le prix monte","Le prix baisse","L’État rationne","La demande se déplace"], 0,
 `Qd &gt; Qo : pénurie. Le prix monte, ce qui réduit Qd et augmente Qo jusqu’à l’égalité. Le prix est l’<b>instrument</b> par lequel le marché se rééquilibre.`,
 ["Bonne réponse.","Une baisse du prix aggraverait la pénurie.","Sur un marché libre, l’État n’intervient pas.","Le prix fait bouger le long des courbes, il ne les déplace pas."],
 "Pénurie : prix ↑. Excédent : prix ↓.");

qcm("p13", "P|Économie mixte", "sys",
 `Dans une économie mixte, quel instrument agit sur les revenus relatifs des individus ?`,
 ["Une taxe sur le tabac","L’interdiction d’un pesticide","Une subvention aux vélos","L’impôt progressif"], 3,
 tb("L’État régule…|Par exemple avec…","les prix relatifs|des taxes, des subventions","les revenus relatifs|l’impôt, le contrôle des salaires","les schémas de production et de consommation|des interdictions, une offre d’enseignement","la macroéconomie|la politique macroéconomique, le contrôle des prix"),
 ["Agit sur un prix relatif.","Agit sur un schéma de production.","Agit sur un prix relatif.","Bonne réponse."],
 "Quatre leviers : prix, revenus, production et consommation, macroéconomie.");

qcm("p14", "P|Facteurs de production", "rar",
 `Une région compte assez de travailleurs, mais peu possèdent les compétences demandées. Quelle limite est illustrée ?`,
 ["La limite quantitative du travail","La limite qualitative du travail","La limite quantitative du capital","La limite des ressources naturelles"], 1,
 `Les trois facteurs sont le travail, le capital et les ressources naturelles. Le travail est limité en <b>quantité</b> (nombre de personnes) et en <b>qualité</b> (compétences).`,
 ["Le nombre de personnes suffit, dit l’énoncé.","Bonne réponse : ce sont les compétences qui manquent.","Le capital, ce sont les machines et bâtiments.","Terre et matières premières : hors sujet ici."],
 "Pour chaque facteur, distingue la quantité et la qualité.");

qcm("p15", "P|Planification", "sys",
 `Un État planificateur fixe les prix et laisse les ménages dépenser leur salaire comme ils l’entendent. De quelle répartition s’agit-il ?`,
 ["Une répartition directe","Un rationnement","Une répartition indirecte","Un équilibre partiel"], 2,
 `La planification joue à trois niveaux : partage entre consommation et investissement, techniques de production, répartition entre consommateurs. Cette répartition est <b>directe</b> (rationnement) ou <b>indirecte</b> (revenus monétaires, l’État gardant une influence par les prix).`,
 ["Directe = on distribue les biens eux-mêmes.","Le rationnement est la répartition directe.","Bonne réponse : on distribue des revenus.","L’équilibre partiel est une méthode d’analyse d’un marché isolé."],
 "Distribuer des biens : directe. Distribuer des revenus : indirecte.");

open("p16", "P|Question de théorie", "sys", 12,
 `Comparez l’économie dirigée et l’économie de marché : principe, trois forces et trois faiblesses de chacune. Expliquez ensuite pourquoi la plupart des économies sont mixtes et donnez deux moyens d’action de l’État.`,
 ["Économie dirigée : l’État décide de tout et planifie à 3 niveaux","Économie de marché : ménages et entreprises décident, les prix équilibrent","Forces du dirigé : croissance et investissements planifiés, objectifs sociaux et environnementaux, chômage faible","Faiblesses du dirigé : bureaucratie, excédents ou pénuries, quantité privilégiée sur la qualité, liberté de choix réduite","Forces du marché : automatique et sans bureaucratie, incitations à être efficace, production selon les souhaits","Faiblesses du marché : inefficience si concurrence limitée, environnement ignoré, instabilité, inégalités","Économie mixte : corriger les défauts du marché par des taxes, subventions, impôts, lois ou politiques macro"],
 tb("|Économie dirigée|Économie de marché","Qui décide ?|L’État, par la planification|Ménages (demande) et entreprises (offre)","Forces|Croissance et investissements planifiés ; objectifs sociaux et environnementaux ; travail réparti selon les compétences, chômage faible|Fonctionnement automatique, sans bureaucratie coûteuse ; incitations à l’efficacité ; production conforme aux souhaits","Faiblesses|Recueil d’informations lourd ; excédents ou pénuries faute de prix ; quantité plutôt que qualité ; atteinte à la liberté de choix|Inefficience si pouvoir de marché ; indifférence à l’environnement ; instabilité ; inégalités ; problème d’éthique") + `<p>Les économies réelles se situent entre les deux extrêmes : le marché alloue, l’État corrige (taxes et subventions, impôts, lois, politique macroéconomique). Nuance du cours : l’État peut aussi « faire pire que mieux ».</p>`,
 "Une comparaison se présente en tableau : mêmes critères des deux côtés.");

syn("1. L’économie comme science", [
 ["Modèle et tacepa",0,`<p><b>Modèle</b> : vision simplifiée d’un phénomène, verbale, graphique ou mathématique, construite sur des hypothèses tirées d’observations. Il sert à expliquer et à prévoir.</p><p><b>Tacepa</b> : toutes autres choses étant égales par ailleurs. La prévision ne vaut que si rien d’autre ne change.</p>`],
 ["Approche positive ou normative",1,`<p><b>Positive</b> : un fait, admissible par tous. « Le chômage augmente. »</p><p><b>Normative</b> : une recommandation. « Pour diminuer le chômage, il faut diminuer les salaires. »</p>`],
 ["Micro et macro",0,`<p><b>Microéconomie</b> : une entreprise, un consommateur, un marché.</p><p><b>Macroéconomie</b> : l’économie comme un tout, à travers des agrégats (croissance, inflation, chômage).</p>`] ]);
syn("2. La rareté et les choix", [
 ["Le problème de la rareté",1,`<p>Désirs « illimités » face à des ressources limitées. La rareté est l’écart entre ce que veulent les gens et ce qui peut être produit. C’est le problème central.</p>${tb("Facteur|Limité en quantité|Limité en qualité","Travail (capital humain)|nombre de personnes|compétences","Capital (physique)|nombre de machines|niveau technologique","Ressources naturelles|terre, matières premières|")}`],
 ["Coût d’opportunité",1,`<p>Le sacrifice de production ou de consommation d’un bien consenti pour favoriser un autre bien.</p><p><b>Coût d’opportunité = |sacrifice / gain|</b></p><p>Exemple : 6 chaises ou 2 tables par jour. Une table coûte 6 / 2 = 3 chaises.</p>`],
 ["Raisonnement à la marge et rationalité",1,`<p>Une variation marginale est un petit ajustement, en général d’une unité.</p><ul><li>Bm &gt; Cm : on intensifie l’activité.</li><li>Bm &lt; Cm : on réduit l’activité.</li></ul><p><b>Rationalité</b> : les décideurs font des choix cohérents face aux alternatives.</p>`] ]);
syn("3. Les systèmes économiques", [
 ["Économie dirigée",1,`<p>Le gouvernement décide de tout et planifie à trois niveaux :</p><ol><li>production pour la consommation actuelle ou pour l’investissement ;</li><li>techniques de production, des inputs aux outputs ;</li><li>répartition entre consommateurs, <b>directe</b> (rationnement) ou <b>indirecte</b> (revenus monétaires).</li></ol>${tb("Forces|Faiblesses","Croissance et investissements planifiés|Recueil d’informations complexe, lourdeur bureaucratique","Objectifs sociaux et environnementaux|Excédents ou pénuries si demande perçue ≠ réelle","Travail réparti selon les compétences, chômage faible|Quantité privilégiée sur la qualité","|Atteinte à la liberté de choisir sa consommation")}`],
 ["Économie de marché",1,`<p>Ménages et entreprises décident librement, le <b>prix</b> équilibre. Adam Smith, 1776 : la <b>main invisible</b>.</p>${tb("Forces|Faiblesses","Automatique, sans bureaucratie coûteuse|Inefficience si la concurrence est limitée","Incitations à être efficace|Indifférence à l’environnement et aux objectifs sociaux","Production conforme aux souhaits|Instabilité macroéconomique","|Inégalités de pouvoir et de propriété, problème d’éthique")}`],
 ["Le mécanisme des prix",1,`<ul><li>Qd &gt; Qo : pénurie, le prix monte.</li><li>Qd &lt; Qo : excédent, le prix baisse.</li><li>Qd = Qo : équilibre, prix stable.</li></ul><p>Les marchés sont interdépendants, mais on les étudie souvent un par un : <b>équilibre partiel</b>.</p>`],
 ["Économie mixte",0,`<p>L’État et les individus résolvent ensemble les problèmes. L’État agit sur :</p><ul><li>les prix relatifs (taxes, subventions) ;</li><li>les revenus relatifs (impôt, contrôle des salaires) ;</li><li>la production et la consommation (lois, interdictions, enseignement) ;</li><li>la macroéconomie (chômage, inflation).</li></ul><p>Il peut aussi, parfois, faire pire que mieux.</p>`] ]);

_c.EXAMS = [
 { s:"Janvier 2026", on:"1 QCM sur 10", pts:"0,6", d:"si les 10 QCM (6 points) ont le même poids.", v:.6 },
 { s:"Août 2025", on:"aucune question", pts:"0", d:"rien sur ce chapitre ce jour-là.", v:0 } ];
_c.PATTERNS = [
 { t:"« Contrairement à… » : comparer deux systèmes", n:"Janvier 2026", d:"On te donne une force ou une faiblesse et tu dois savoir à quel système elle appartient. Les distracteurs sont les forces de l’autre système.", ex:["m1-a26-1","m1-p11"] },
 { t:"Le mot absolu qui rend la phrase fausse", n:"Janvier 2026", d:"« En toute situation de concurrence » suffit à rendre fausse une proposition par ailleurs correcte.", ex:["m1-a26-1"] } ];
_c.TRAPS = [
 ["Énoncé","« En toute situation », « toujours »","Cherche l’exception : pouvoir de marché, objectifs sociaux."],
 ["Vocabulaire","Étatisme, libéralisme","Étatisme = économie dirigée. Libéralisme = économie de marché."],
 ["Calcul","Coût d’opportunité à l’envers","Sacrifice divisé par gain. Vérifie avec l’unité de la réponse."],
 ["Raisonnement","Compter un coût déjà payé","À la marge, seul compte ce qui change."] ];
_c.FORMULAS = [
 ["Coût d’opportunité","|sacrifice / gain|","Dans l’unité du bien sacrifié"],
 ["Décision à la marge","Bm > Cm : augmenter ; Bm < Cm : réduire","On s’arrête à la dernière unité où Bm ≥ Cm"],
 ["Pénurie","Qd > Qo","Le prix monte"],["Excédent","Qo > Qd","Le prix baisse"] ];
_c.COMPARE = [
 { t:"Positif et normatif", h:["","Positif","Normatif"], r:[["Dit","ce qui est","ce qui devrait être"],["Mot-clé","augmente, vaut","il faut, doit"]] },
 { t:"Micro et macro", h:["","Micro","Macro"], r:[["Objet","un acteur, un marché","l’économie entière"],["Exemples","prix d’un bien","inflation, chômage"]] },
 { t:"Dirigée et de marché", h:["","Dirigée","De marché"], r:[["Décide","l’État","ménages et firmes"],["Équilibre par","le plan","les prix"],["Risque","excédents, pénuries","inégalités, instabilité"]] } ];
_c.REFLEXES = ["Coût d’opportunité : ce que je sacrifie divisé par ce que je gagne.","Décision : je compare ce qui change, pas ce qui est déjà payé.","« Il faut » = normatif.","Bureaucratie = économie dirigée. Indifférence à l’environnement = marché."];
_c.CARDS = [
 ["Que veut dire tacepa ?","Toutes autres choses étant égales par ailleurs (ceteris paribus)."],
 ["Quel est le problème économique central ?","La rareté : désirs illimités, ressources limitées."],
 ["Cite les 3 facteurs de production.","Travail, capital, ressources naturelles."],
 ["Formule du coût d’opportunité ?","|sacrifice / gain|"],
 ["Bm > Cm : que fait-on ?","On intensifie l’activité."],
 ["Que signifie « main invisible » ?","Le marché oriente les intérêts individuels vers le bien-être général (Adam Smith, 1776)."],
 ["Cite 3 faiblesses de l’économie de marché.","Inefficience si concurrence limitée, indifférence à l’environnement, instabilité (ou inégalités)."],
 ["Cite 3 faiblesses de l’économie dirigée.","Bureaucratie, excédents ou pénuries, quantité plutôt que qualité (ou liberté de choix réduite)."],
 ["Qu’est-ce qu’une analyse d’équilibre partiel ?","L’étude d’un marché indépendamment des autres."] ];
