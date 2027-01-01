/* ===== STATISTIQUE, CHAPITRE 2 ===== */
chapter({ id:"s2", course:"stat", n:"2", t:"Une variable : position, dispersion, forme",
  themes:{ pos:"Tendance centrale", dis:"Dispersion", lin:"Transformation linéaire", for:"Forme", dem:"Démonstrations" },
  prof:{ intro:"Le plus gros paquet de points de l’interro d’avril 2013 (8,5 points sur 20) et 6,5 points en janvier 2019. Beaucoup de calculs courts : la note se joue sur les conventions (n − 1, milieu de la marche, centres de classe).",
    base:"Base : l’examen de janvier 2019 et l’interro d’avril 2013, sans correctif dans ce que tu m’as envoyé.",
    absent:"Mesures de forme (dissymétrie, aplatissement), écart absolu moyen, démonstration de l’effet d’une transformation linéaire : dans ton cours, pas dans ces deux épreuves." } });

const F19 = esc("Fonction de répartition donnée", [0,1,2,3,4], [.21,.5,.77,.91,1]);

/* ---------- ANNALES ---------- */
calc("a19-31", SA19 + "Question 3.1, 3 points" + SNC, "pos", 8, `La fonction de répartition d’une certaine variable est la suivante. Déterminez, si possible :`,
 [["a) le mode de la variable", [["Mode", 1]], `Hauteurs des marches : 0,21 ; 0,29 ; 0,27 ; 0,14 ; 0,09. La plus haute est en <b>1</b>.`],
  ["b) la moyenne de la variable", [["Moyenne", 1.61]], `$0*0,21 + 1*0,29 + 2*0,27 + 3*0,14 + 4*0,09 = 1,61$.`],
  ["c) la médiane de la variable", [["Médiane", 1.5]], `L’ordonnée 0,5 tombe <b>exactement</b> sur la marche qui va de 1 à 2 : par convention, on prend le milieu, <b>1,5</b>.`]],
 "0,5 pile sur une marche : milieu de la marche. C’est le piège de cette question.", { qfig:[F19] });
calc("a19-32", SA19 + "Question 3.2, 2 points" + SNC, "pos", 4, `On donne les informations suivantes pour une variable quantitative X : $∑_(i=1)^n x_i = 216$ et $∑_(i=1)^n x_i^2 = 10800$. Déterminez, si possible :`,
 [["a) $∑_(i=1)^n 6 x_i$", [["Somme", 1296]], `On sort la constante : $6*216$.`],
  ["b) $∑_(i=1)^n bar(x)$", [["Somme", 216]], `$bar(x)$ est une constante, ajoutée $n$ fois : $n bar(x) = ∑ x_i = 216$. On ne connaît pas $n$, et on n’en a <b>pas besoin</b>.`]],
 "« Si possible » pousse à répondre « impossible » en b) : écris d’abord $n bar(x)$.");
qcm("a19-42", SA19 + "QCM 4.2, 1,5 point" + SNC, "pos dis lin", `Réduction des données. Laquelle des propositions suivantes est-elle correcte ?`,
 ["La moyenne d’un caractère, transformé en variable avec l’intervention d’un code, a un sens.","La classe modale d’une variable continue est toujours celle présentant la plus grande fréquence absolue.","Après une transformation linéaire, un écart-type pourrait être négatif.","Les valeurs du premier quartile et du deuxième quartile d’une variable discrète pourraient être égales."], 3,
 `Exemple : 1, 2, 2, 2, 2, 2, 3 : $F(2) ≈ 0,86$ dépasse à la fois 0,25 et 0,5, donc $x_(Q1) = x_(Q2) = 2$.`,
 ["Le code ne rend pas la variable quantitative : « moyenne des nationalités » n’a aucun sens.","Faux si les classes sont inégales : on prend la plus grande <b>densité</b>.","$s_Y = abs(a) s_X >= 0$.","Bonne réponse."],
 "Cherche un contre-exemple aux phrases avec « toujours ».");
calc("a13-1", SA13 + "Question 1a à 1c, 6,5 points" + SNC, "pos dis", 22, E13,
 [["<b>1a) (3 points)</b> Calculez la moyenne et l’écart-type de la durée des absences.", [["Moyenne", 9.132, .02], ["Écart-type", 10.073, .03]], `<p>Distribution marginale : 1253, 732, 515, 210 ; centres 2,5 ; 7,5 ; 15 ; 40.</p><p>$bar(x) ≈ (1253*2,5 + 732*7,5 + 515*15 + 210*40)/2710 = 24747,5/2710 = 9,132$.</p><p>$∑ f_i x_i^2 = 7831,25 + 41175 + 115875 + 336000 = 500881,25$, donc $s^2 ≈ (500881,25 - 24747,5^2/2710)/2709 = 101,473$ et $s ≈ 10,073$ jours.</p>`],
  ["<b>1b) (2 points)</b> Calculez la médiane du nombre d’enfants des travailleurs absents sur une période d’au moins 10 jours.", [["Médiane", 1]], `Distribution <b>conditionnelle</b> : on additionne les deux dernières lignes : 221, 205, 140, 159 ; total 725. $F(0) = 0,305$ et $F(1) = 0,588 > 0,5$ : médiane = 1 enfant.`],
  ["<b>1c) (1,5 point)</b> Estimez par interpolation linéaire le premier quartile de la distribution de la durée des absences.", [["Q1", 2.704, .01]], `$F(5) = 1253/2710 = 0,462 > 0,25$ : le quartile est dans la première classe. $0 + 5 * 0,25/0,462 = 2,70$ jours.`]],
 "« Au moins 10 jours » change la population : refais les totaux avant de calculer.");
open("a13-4", SA13 + "Question 4, 2 points" + SNC, "dem dis", 8, `<p>Démontrez que les formules</p>$$s^2 = 1/(n-1) ∑_(i=1)^n (x_i - bar(x))^2$$<p>et</p>$$s^2 = 1/(n-1) (∑_(i=1)^n x_i^2 - 1/n (∑_(i=1)^n x_i)^2)$$<p>sont équivalentes.</p>`,
 ["Développer le carré : xᵢ² − 2x̄xᵢ + x̄²","Séparer en trois sommes et sortir la constante x̄","Σ x̄² = n x̄²","Remplacer x̄ par (Σxᵢ)/n","Conclure : − 2/n + 1/n = − 1/n"],
 `<p>On part de la somme et on développe le carré :</p>$$∑ (x_i - bar(x))^2 = ∑ x_i^2 - 2 bar(x) ∑ x_i + n bar(x)^2$$<p>On remplace $bar(x)$ par $1/n ∑ x_i$ :</p>$$= ∑ x_i^2 - 2/n (∑ x_i)^2 + n * 1/n^2 (∑ x_i)^2$$$$= ∑ x_i^2 - 2/n (∑ x_i)^2 + 1/n (∑ x_i)^2 = ∑ x_i^2 - 1/n (∑ x_i)^2$$<p>Il reste à multiplier les deux membres par $1/(n-1)$.</p>`,
 "$bar(x)$ est une constante : elle sort de la somme, et $∑ bar(x)^2 = n bar(x)^2$.");

/* ---------- EXERCICES DU COURS ---------- */
calc("s1", SC("p. 31 à 44"), "pos dis", 13, `Nombre d’enfants de 50 familles : effectifs 8, 12, 15, 7, 4, 3, 1 pour 0, 1, 2, 3, 4, 5, 6 enfants.`,
 [["Moyenne, médiane et mode ?", [["Moyenne", 2], ["Médiane", 2], ["Mode", 2]], `$100/50$. $F(1) = 0,40$ et $F(2) = 0,70$ : médiane 2. Effectif maximal : 15, pour 2 enfants.`],
  ["Étendue, premier et troisième quartiles ?", [["Étendue", 6], ["Q1", 1], ["Q3", 3]], `$F(0) = 0,16 < 0,25 <= F(1) = 0,40$ ; $F(2) = 0,70 < 0,75 <= F(3) = 0,84$. La moitié des familles ont entre 1 et 3 enfants.`],
  ["Variance et écart-type de l’échantillon ?", [["s²", 2.245, .006], ["s", 1.498, .003]], `$∑ f_i x_i^2 = 310$ : $s^2 = (310 - 100^2/50)/49 = 110/49$.`]],
 "Quartile d’une variable discrète : la première valeur où F atteint ou dépasse 0,25.");
calc("s2", "S|Cours|Exercice 2, e) et f), p. 48|Pas de correctif : résolu par moi", "pos dis", 12, `50 familles, nombre de chambres : 1 (5 familles), 2 (11), 3 (25), 4 (9).`,
 [["Moyenne, médiane, mode ?", [["Moyenne", 2.76], ["Médiane", 3], ["Mode", 3]], `$138/50$. Cumul : 0,10 ; 0,32 ; 0,82 ; 1.`],
  ["Étendue, Q1, Q3 ?", [["Étendue", 3], ["Q1", 2], ["Q3", 3]], `$0,32 >= 0,25$ ; $0,82 >= 0,75$.`],
  ["Variance et écart-type ?", [["s²", .758, .003], ["s", .87, .003]], `$∑ f_i x_i^2 = 5 + 44 + 225 + 144 = 418$ : $s^2 = (418 - 138^2/50)/49 = 37,12/49$.`]],
 "Ici, la médiane et Q3 sont égales : c’est possible pour une variable discrète.");
calc("s3", "S|Cours|Exercice 3, c) et d), p. 48|Pas de correctif : résolu par moi", "pos dis", 18, `${tb("Trajets (km)|[10; 20[|[20; 30[|[30; 40[|[40; 50[|[50; 70[","Nombre de taxis|9|13|22|10|11")}`,
 [["Moyenne ? Médiane par interpolation ? Classe modale ?", [["Moyenne", 36], ["Médiane", 34.77, .05], ["Classe modale", { opt:["[20; 30[","[30; 40[","[40; 50[","[50; 70["], v:1 }]], `Centres 15, 25, 35, 45, 60 : $2340/65$. $F(30) = 0,338$, $F(40) = 0,677$ : $30 + 10 * (32,5 - 22)/22$.`],
  ["Q1 et Q3 par interpolation ?", [["Q1", 25.58, .06], ["Q3", 44.75, .06]], `$20 + 10 * (16,25 - 9)/13$ et $40 + 10 * (48,75 - 44)/10$.`],
  ["Variance et écart-type ?", [["s²", 198.59, .5], ["s", 14.09, .03]], `$∑ f_i x_i^2 = 96.950$ : $s^2 = (96.950 - 2340^2/65)/64 = 12.710/64$.`]],
 "Le centre de $[50 ; 70[$ est 60, pas 55 : la classe est plus large.");
calc("s4", SC("p. 32 à 45"), "pos dis", 15, `<p>Poids de 200 recrues (kg), classes de 8 kg.</p>${tb("Centre|50,5|58,5|66,5|74,5|82,5|90,5|98,5|106,5|114,5|122,5","$f_i$|6|15|42|58|45|15|10|6|2|1","Cumul|0,030|0,105|0,315|0,605|0,830|0,905|0,955|0,985|0,995|1")}`,
 [["Moyenne par les centres de classe ? Médiane par interpolation ?", [["Moyenne", 76.7], ["Médiane", 75.6, .05]], `$15.340/200$. Classe médiane $[70,5 ; 78,5]$ : $70,5 + 8 * (0,5 - 0,315)/(0,605 - 0,315)$. Avec les données brutes, ton cours trouve 76,14 et 75 kg.`],
  ["Quartiles par interpolation ?", [["Q1", 68.02, .06], ["Q3", 83.66, .06]], `$62,5 + 8 * 0,145/0,210$ et $78,5 + 8 * 0,145/0,225$.`],
  ["Variance et écart-type ?", [["s²", 166.55, .4], ["s", 12.91, .03]], `Formule rapide avec les centres de classe, diviseur 199.`]],
 "Centre de classe = approximation : les erreurs positives et négatives se compensent en partie.");
calc("s5", SC("p. 43 à 49"), "dis lin", 9, `Âge de 5 personnes d’une maison de retraite : 85, 70, 60, 89, 81.`,
 [["Moyenne, variance et écart-type ?", [["Moyenne", 77], ["s²", 140.5], ["s", 11.85, .02]], `Écarts : 8, − 7, − 17, 12, 4, de somme nulle. Carrés : 562. $562/4$.`],
  ["On pose $y_i = x_i - 75$. Moyenne et écart-type de Y ?", [["Moyenne", 2], ["s", 11.85, .02]], `La moyenne se décale de 75 ; l’écart-type ne bouge pas.`]],
 "Ajouter une constante déplace tout le nuage : la dispersion ne change pas.");
calc("s6", SC("p. 39"), "pos", 4, `Âges des personnes à une soirée : 16, 21, 19, 19, 75.`,
 [["Moyenne, médiane, mode ?", [["Moyenne", 30], ["Médiane", 19], ["Mode", 19]], `La personne de 75 ans tire la moyenne vers le haut ; la médiane et le mode ne bougent pas.`]],
 "Une valeur extrême ? Regarde la médiane avant de croire la moyenne.");
open("s7", SC("p. 42 et 49", "Démonstration annoncée dans le cours, rédigée par moi"), "dem lin", 10, `<p>Soit $y_i = a x_i + b$. Démontre que $bar(y) = a bar(x) + b$, que $s_Y^2 = a^2 s_X^2$ et que $s_Y = abs(a) s_X$.</p>`,
 ["ȳ = (1/n) Σ (a xᵢ + b)","Σ b = n b","yᵢ − ȳ = a (xᵢ − x̄) : b disparaît","Mise en évidence de a²","√(a²) = |a|"],
 `$$bar(y) = 1/n ∑ (a x_i + b) = a * 1/n ∑ x_i + 1/n * n b = a bar(x) + b$$$$y_i - bar(y) = a x_i + b - a bar(x) - b = a (x_i - bar(x))$$$$s_Y^2 = 1/(n-1) ∑ a^2 (x_i - bar(x))^2 = a^2 s_X^2$$<p>Et $s_Y = sqrt(a^2 s_X^2) = abs(a) s_X$, car un écart-type n’est jamais négatif.</p>`,
 "b s’en va dans la soustraction : c’est toute la démonstration.");
open("s8", SC("p. 42", "Affirmé dans le cours, démonstration rédigée par moi"), "dem dis", 5, `Démontre que la somme des écarts à la moyenne est toujours nulle. Qu’en conclut ton cours ?`,
 ["Σ (xᵢ − x̄) = Σ xᵢ − n x̄","n x̄ = Σ xᵢ","La moyenne des écarts ne mesure donc pas la dispersion","Solution : valeurs absolues, ou carrés"],
 `$$∑ (x_i - bar(x)) = ∑ x_i - n bar(x) = ∑ x_i - ∑ x_i = 0$$<p>La moyenne des écarts vaut donc toujours 0 et ne dit rien sur la dispersion. On prend les valeurs absolues (écart absolu moyen), ou plutôt les <b>carrés</b> : c’est la variance.</p>`,
 "C’est aussi un bon contrôle de calcul : la colonne des écarts doit faire 0.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Ajouter une constante", "lin", `Tous les salaires d’une entreprise augmentent de 100 €. Que devient l’écart-type ?`,
 ["Il augmente de 100 €","Il ne change pas","Il augmente de 10 €","Il est multiplié par 100","Il devient nul"], 1, `$y = x + 100$ : $a = 1$, donc $s_Y = s_X$.`,
 ["C’est la moyenne qui augmente de 100 €.","Bonne réponse.","Aucune racine à prendre ici.","$a = 1$.","Les salaires restent différents."],
 "Changement d’origine : la dispersion ne bouge pas.");
qcm("p2", "P|Multiplier par un négatif", "lin", `$y_i = -2 x_i + 5$ et $s_X = 3$. Que vaut $s_Y$ ?`,
 ["$-6$","$-1$","$11$","$6$","$12$"], 3, `$s_Y = abs(-2)*3 = 6$.`,
 ["Un écart-type n’est jamais négatif.","On n’ajoute pas b.","On n’ajoute pas b.","Bonne réponse.","$4*3$ : c’est la variance qui est multipliée par 4."],
 "Valeur absolue de a pour l’écart-type, a² pour la variance.");
qcm("p3", "P|Valeur extrême", "pos", `Le plus gros salaire d’un groupe de 20 personnes est multiplié par 10. Quelle statistique ne change pas ?`,
 ["La médiane","La moyenne","L’étendue","L’écart-type","La variance"], 0, `La médiane ne dépend que de la position des observations du milieu.`,
 ["Bonne réponse.","Elle utilise toutes les valeurs.","Elle utilise la valeur maximale.","Il utilise toutes les valeurs.","Elle utilise toutes les valeurs."],
 "Moyenne sensible, médiane robuste.");
qcm("p4", "P|Unité de la variance", "dis", `X est mesurée en euros. Dans quelle unité s’exprime la variance ?`,
 ["En euros","Sans unité","En euros carrés","En pour cent","En racine d’euros"], 2, `On fait la moyenne de carrés d’écarts en euros.`,
 ["C’est l’unité de l’écart-type.","Seul le coefficient de corrélation est sans unité.","Bonne réponse.","Aucun rapport.","C’est l’inverse."],
 "C’est pour cela qu’on revient à l’écart-type.");
qcm("p5", "P|Écart-type nul", "dis", `L’écart-type d’une série vaut 0. Que peut-on affirmer ?`,
 ["La moyenne vaut 0","Toutes les valeurs valent 0","La médiane vaut 0","Il n’y a qu’une observation","Toutes les valeurs sont égales"], 4, `Une somme de carrés nulle : chaque $x_i - bar(x)$ vaut 0.`,
 ["Elle peut valoir n’importe quoi.","Elles sont égales entre elles, pas forcément nulles.","Elle est égale à la moyenne.","Avec une seule observation, on diviserait par 0.","Bonne réponse."],
 "s = 0 : aucune dispersion.");
qcm("p6", "P|Statistique permise", "pos", `Quelle mesure de tendance centrale peux-tu calculer pour une variable ordinale ?`,
 ["La moyenne seulement","Le mode et la médiane","Le mode seulement","Les trois mesures"], 1, `On peut ranger, donc trouver le milieu. On ne peut pas additionner.`,
 ["Elle demande une variable d’intervalle ou de rapport.","Bonne réponse.","C’est le cas d’une variable nominale.","La moyenne est exclue."],
 "Nominale : mode. Ordinale : + médiane. Intervalle et rapport : + moyenne.");
qcm("p7", "P|Forme d’une distribution", "for", `Les moments centrés d’ordre impair d’une distribution sont positifs. Où est la longue queue de la courbe ?`,
 ["À gauche","Des deux côtés","À droite","Nulle part","Au centre"], 2, `Le pic est à gauche et la queue s’étire vers la droite : ton cours parle de « dissymétrie à gauche ».`,
 ["Ce serait des moments négatifs.","Ce serait symétrique : moments nuls.","Bonne réponse.","La distribution est dissymétrique.","Aucun sens."],
 "Dans ton cours, le côté nommé est celui du <b>pic</b>, pas celui de la queue.");
qcm("p8", "P|Classe modale", "pos", `Trois classes : $[0 ; 10[$ avec 15 observations, $[10 ; 20[$ avec 40, $[20 ; 40[$ avec 45. Quelle est la classe modale ?`,
 ["$[10 ; 20[$","$[20 ; 40[$","$[0 ; 10[$","Il n’y en a pas"], 0, `Densités (par unité) : 1,5 ; 4 ; 2,25. La plus grande est celle de $[10 ; 20[$.`,
 ["Bonne réponse.","Plus grand effectif, mais classe deux fois plus large.","Densité la plus faible.","Il y en a toujours une."],
 "Classes inégales : densité maximale, pas effectif maximal.");
calc("p9", "P|Sommes données", "pos dis", 5, `Pour 25 observations, $∑ x_i = 200$ et $∑ x_i^2 = 1.696$.`,
 [["Moyenne, variance et écart-type de l’échantillon ?", [["Moyenne", 8], ["s²", 4], ["s", 2]], `$(1696 - 200^2/25)/24 = 96/24$.`]],
 "La formule rapide n’a besoin que de n et de deux sommes.");
calc("p10", "P|Échantillon ou population", "dis", 5, `Pour 10 observations, $∑ (x_i - bar(x))^2 = 360$.`,
 [["Variance si c’est un échantillon ? Si c’est toute la population ?", [["s²", 40], ["σ²", 36]], `$360/9$ et $360/10$.`]],
 "Échantillon : n − 1. Population : N.");
calc("p11", "P|Moyenne de deux groupes", "pos", 4, `30 étudiants ont 12 de moyenne, 20 autres ont 14,5.`,
 [["Moyenne des 50 étudiants ?", [["Moyenne", 13]], `$(30*12 + 20*14,5)/50 = 650/50$.`]],
 "On ne fait jamais la moyenne des moyennes : on pondère par les effectifs.");
calc("p12", "P|Changer de devise", "lin", 5, `Un prix a une moyenne de 40 € et un écart-type de 10 €. On le convertit : $y = 1,1x + 2$.`,
 [["Moyenne, écart-type et variance de Y ?", [["Moyenne", 46], ["Écart-type", 11], ["Variance", 121]], `$1,1*40 + 2$ ; $1,1*10$ ; $1,21*100$.`]],
 "b compte pour la moyenne seulement.");
calc("p13", "P|Médiane par interpolation", "pos", 5, `Trois classes : $[0 ; 10[$ avec 15 observations, $[10 ; 20[$ avec 40, $[20 ; 40[$ avec 45.`,
 [["Médiane et moyenne ?", [["Médiane", 18.75], ["Moyenne", 20.25]], `$10 + 10 * (50 - 15)/40$. Centres 5, 15 et 30 : $(75 + 600 + 1350)/100$.`]],
 "Repère d’abord la classe où le cumul passe 50 %.");
calc("p14", "P|Une petite série", "pos dis", 6, `Observations : 4, 8, 6, 10, 12.`,
 [["Médiane, étendue, variance et écart-type de l’échantillon ?", [["Médiane", 8], ["Étendue", 8], ["s²", 10], ["s", 3.162, .003]], `Rangées : 4, 6, 8, 10, 12. Moyenne 8. Carrés des écarts : 16, 4, 0, 4, 16 : somme 40.`]],
 "Range toujours les observations avant de chercher la médiane.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Tendance centrale", [
 ["Moyenne",1,`$$bar(x) = 1/n ∑_(i=1)^n x_i = 1/n ∑_(i=1)^p f_i x_i$$<p>Classes : remplace $x_i$ par le centre de classe (approximation). La seule qui utilise toutes les observations, mais sensible aux valeurs extrêmes.</p>`],
 ["Médiane",1,`<p>Partage les observations <b>rangées</b> en deux moitiés. $n$ impair : celle du milieu. $n$ pair : milieu des deux du centre. Avec F : abscisse où $F = 0,5$ ; si 0,5 tombe sur une marche, prends son milieu.</p>`],
 ["Médiane par interpolation",1,`$$x_"MED" ≈ a + Δx * (0,5 - F(a))/(F(b) - F(a))$$<p>$[a ; b]$ est la classe médiane. Même formule avec 0,25 et 0,75 pour les quartiles.</p>`],
 ["Mode",1,`<p>Valeur la plus fréquente ; il peut y en avoir plusieurs. Classes : classe de fréquence maximale, ou de <b>densité</b> maximale si les largeurs diffèrent.</p>`],
 ["Laquelle est permise ?",0,`${tb("|nominale|ordinale|intervalle, rapport","Mode|oui|oui|oui","Médiane|non|oui|oui","Moyenne|non|non|oui")}<p>Distribution unimodale symétrique : les trois coïncident.</p>`] ]);
syn("2. Dispersion", [
 ["Étendue et quartiles",1,`<p>Étendue = max − min : simple, mais sensible aux extrêmes. Entre Q1 et Q3 : 50 % des observations. On utilise aussi déciles et centiles.</p>`],
 ["Variance",1,`$$s^2 = 1/(n-1) ∑ (x_i - bar(x))^2 = 1/(n-1) (∑ x_i^2 - 1/n (∑ x_i)^2)$$<p>Pour une population : $σ^2$, on divise par $N$ et on écrit μ.</p>`],
 ["Écart-type",1,`<p>$s = sqrt(s^2)$, dans la même unité que les données. $s = 0$ si et seulement si toutes les valeurs sont égales.</p>`],
 ["Pourquoi les carrés ?",0,`<p>La somme des écarts à la moyenne est toujours nulle. L’écart absolu moyen règle le problème, mais les valeurs absolues se manipulent mal.</p>`] ]);
syn("3. Transformation linéaire $y = a x + b$", [
 ["Effet",1,`${tb("Statistique|Devient","moyenne|$a bar(x) + b$","variance|$a^2 s_X^2$","écart-type|$abs(a) s_X$")}<p>$b$ : changement d’origine, sans effet sur la dispersion. $a$ : changement d’unité.</p>`] ]);
syn("4. Forme", [
 ["Dissymétrie",0,`<p>Moments centrés d’ordre impair : nuls si la distribution est symétrique, positifs si le pic est à gauche (longue queue à droite), négatifs si le pic est à droite.</p>`],
 ["Aplatissement",0,`<p>Coefficient de Fisher : 0 comme la loi normale, négatif si la distribution est plus étalée, positif si elle l’est moins.</p>`] ]);

_c.EXAMS = [ { s:"Janvier 2019", on:"Lire F, sommes, QCM", pts:"6,5", d:"Mode, moyenne, médiane sur un escalier ; deux sommes ; un QCM.", v:6.5 }, { s:"Avril 2013", on:"Moyenne, écart-type, médiane, quartile, démonstration", pts:"8,5", d:"Un tableau à deux entrées, puis la formule de la variance.", v:8.5 } ];
_c.PATTERNS = [ { t:"Médiane et quartiles", n:"2 épreuves sur 2", d:"Une fois sur un escalier (convention du milieu), une fois par interpolation dans une classe.", ex:["s2-a19-31","s2-a13-1"] }, { t:"Un tableau à deux entrées dont on n’utilise qu’une partie", n:"Avril 2013", d:"Totaux de lignes pour la durée, deux lignes additionnées pour « au moins 10 jours ».", ex:["s2-a13-1"] }, { t:"Manipuler le symbole Σ", n:"2 épreuves sur 2", d:"Sortir une constante, reconnaître $n bar(x)$ : c’est aussi le cœur de la démonstration.", ex:["s2-a19-32","s2-a13-4"] } ];
_c.TRAPS = [ ["Hypothèses","Diviser par n au lieu de n − 1","Échantillon : n − 1. Population : N."],["Lecture","F = 0,5 exactement sur une marche","Milieu de la marche."],["Énoncé","« Si possible »","Vérifie avant d’écrire « impossible » : parfois l’information manquante est inutile."],["Énoncé","« Au moins 10 jours »","Distribution conditionnelle : nouveaux totaux."],["Calcul","Centre d’une classe large mal calculé","(20 + 60)/2 = 40."],["Signe","Écart-type négatif","Impossible : prends |a|."],["Calcul","Oublier les effectifs dans la moyenne","$∑ f_i x_i$, pas $∑ x_i$."],["Unités","Donner la variance quand on demande l’écart-type","Relis, puis prends la racine."] ];
_c.FORMULAS = [ ["Moyenne","$bar(x) = 1/n ∑ f_i x_i$","Centres de classe si groupée"],["Médiane, quartiles","$a + Δx * (p - F(a))/(F(b) - F(a))$","$p$ = 0,5 ; 0,25 ; 0,75"],["Variance d’un échantillon","$s^2 = 1/(n-1) (∑ f_i x_i^2 - 1/n (∑ f_i x_i)^2)$","Diviseur $n - 1$"],["Variance d’une population","$σ^2 = 1/N ∑ (x_i - μ)^2$","Diviseur $N$"],["Écart-type","$s = sqrt(s^2)$","Unité des données"],["Moyenne transformée","$bar(y) = a bar(x) + b$","$y = a x + b$"],["Écart-type transformé","$s_Y = abs(a) s_X$","$y = a x + b$"],["Somme d’une constante","$∑_(i=1)^n bar(x) = n bar(x) = ∑ x_i$",""] ];
_c.COMPARE = [ { t:"Trois mesures de position", h:["","Moyenne","Médiane","Mode"], r:[["Utilise toutes les valeurs","oui","non","non"],["Sensible aux extrêmes","oui","non","non"],["Toujours unique","oui","oui","non"]] }, { t:"Échantillon ou population", h:["","Échantillon","Population"], r:[["Moyenne","$bar(x)$","μ"],["Variance","$s^2$, diviseur $n - 1$","$σ^2$, diviseur $N$"]] } ];
_c.REFLEXES = ["Je range avant de chercher la médiane.","Échantillon : n − 1.","0,5 pile sur une marche : milieu.","b disparaît dans la dispersion.","Je prends la racine à la toute fin."];
_c.CARDS = [ ["Formule rapide de la variance d’un échantillon ?","$1/(n-1) (∑ x_i^2 - 1/n (∑ x_i)^2)$"],["Que vaut $∑ (x_i - bar(x))$ ?","0, toujours."],["$y = a x + b$ : écart-type de Y ?","$abs(a) s_X$"],["$y = a x + b$ : moyenne de Y ?","$a bar(x) + b$"],["Variable discrète, F = 0,5 tombe sur une marche : quelle médiane ?","Le milieu de la marche."],["Quelle part des observations entre Q1 et Q3 ?","50 %"],["Classe modale quand les classes sont inégales ?","Celle de densité maximale."],["Quand l’écart-type s vaut-il 0 ?","Quand toutes les valeurs sont égales."],["Pourquoi préférer l’écart-type à la variance pour interpréter ?","Il a la même unité que les données."] ];
