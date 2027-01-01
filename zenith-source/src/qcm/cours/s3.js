/* ===== STATISTIQUE, CHAPITRE 3 ===== */
chapter({ id:"s3", course:"stat", n:"3", t:"Deux variables : tableaux, régression linéaire et corrélation",
  themes:{ tab:"Tableaux à deux entrées", reg:"Droite des moindres carrés", cor:"Corrélation et r²", res:"Résidus et variances", dem:"Démonstrations" },
  prof:{ intro:"Le chapitre le plus rentable : 11,5 points en janvier 2019, 7 points en avril 2013. À chaque fois un ajustement linéaire sur <b>4 observations</b>, puis la variance des résidus et le pourcentage de variance (expliquée ou non).",
    base:"Base : l’examen de janvier 2019 et l’interro d’avril 2013, sans correctif dans ce que tu m’as envoyé.",
    absent:"Droite de régression de X par rapport à Y, distributions conditionnelles, démonstration des équations normales et de la décomposition de la variance : dans ton cours, pas dans ces deux épreuves. Ton syllabus insiste sur les démonstrations vues au cours." } });

const REG = "$$b = (∑ x_i y_i - 1/n (∑ x_i)(∑ y_i))/(∑ x_i^2 - 1/n (∑ x_i)^2) \" et \" a = bar(y) - b bar(x)$$";
const TEC = tb("#Enfants \\ Chambres|1|2|3|4|Total","0|2|4|2|0|8","1|2|2|6|2|12","2|1|3|8|3|15","3|0|2|4|1|7","4|0|0|2|2|4","5|0|0|2|1|3","6|0|0|1|0|1","Total|5|11|25|9|50");

/* ---------- ANNALES ---------- */
calc("a19-1", SA19 + "Question 1, 6,5 points" + SNC, "reg res cor", 20, `<p>On dispose des 4 couples d’observation suivants relatifs à deux variables quantitatives X et Y :</p>${tb("#X|1|2|3|5","Y|1,8|2,3|3,7|5,8")}`,
 [["<b>1a) (2,5 points)</b> Ajustez un modèle linéaire à ces données.", [["b", 1.04], ["a", .54]], `<p>$∑ x_i = 11$, $∑ y_i = 13,6$, $∑ x_i^2 = 39$, $∑ x_i y_i = 46,5$, $n = 4$.</p><p>$b = (46,5 - 11*13,6/4)/(39 - 11^2/4) = 9,1/8,75 = 1,04$ ; $a = 3,4 - 1,04*2,75 = 0,54$.</p><p>$hat(y) = 0,54 + 1,04x$.</p>`, [nuage("ŷ = 0,54 + 1,04x", [1,2,3,5], [1.8,2.3,3.7,5.8], .54, 1.04, { g:[1,1] })]],
  ["<b>1b) (2 points)</b> Calculez la variance des résidus pour le modèle obtenu.", [["Variance des résidus", .052, .001]], `<p>Valeurs ajustées : 1,58 ; 2,62 ; 3,66 ; 5,74. Résidus : 0,22 ; − 0,32 ; 0,04 ; 0,06, de somme 0.</p><p>$1/3 (0,22^2 + 0,32^2 + 0,04^2 + 0,06^2) = 0,156/3 = 0,052$.</p>`],
  ["<b>1c) (2 points)</b> Quel est le pourcentage de variance totale de Y qui n’est pas expliquée par le modèle ajusté ?", [["En %", 1.62, .03]], `$s_Y^2 = (55,86 - 13,6^2/4)/3 = 9,62/3 = 3,207$. Part non expliquée : $0,052/3,207 = 1,62$ %. Autrement dit $1 - r^2$, avec $r^2 = 0,984$.`]],
 "« Qui <b>n’est pas</b> expliquée » : 1 − r². Lis la négation.");
calc("a19-33", SA19 + "Question 3.3, 2 points" + SNC, "res cor", 6, `<p>Dans le cadre d’une régression linéaire $hat(y) = a + b x$, on dispose de 12 couples d’observations relatifs à deux variables quantitatives X et Y.</p><p>La pente de la droite de régression obtenue vaut − 0,7881 ; la variance de Y vaut 8,867 et la variance des résidus vaut 0,792. Déterminez, si possible :</p>`,
 [["a) la moyenne des résidus", [["Moyenne", 0]], `La méthode des moindres carrés impose $∑ (y_i - hat(y)_i) = 0$ : la moyenne est toujours nulle.`],
  ["b) le coefficient de corrélation linéaire", [["r", -.954, .002]], `$r^2 = 1 - 0,792/8,867 = 0,9107$, donc $abs(r) = 0,954$. La pente est négative : $r = -0,954$.`]],
 "$r = +-sqrt(r^2)$ : le signe est celui de la pente b. C’est là que se perd le point.");
qcm("a19-41", SA19 + "QCM 4.1, 1,5 point" + SNC, "res cor", `Dans le cadre de la régression linéaire $hat(y) = a + b x$, laquelle des propositions suivantes est-elle toujours correcte :`,
 ["Les valeurs ajustées de la variable expliquée Y fournies par la droite de régression ont la même moyenne que les valeurs observées de cette variable.","Les valeurs ajustées de la variable expliquée Y fournies par la droite de régression ont la même variance que les valeurs observées de cette variable.","Le rapport entre variance expliquée de Y et variance inexpliquée de Y correspond au carré du coefficient de corrélation.","Le rapport entre variance expliquée de Y et variance inexpliquée de Y est inférieur à 1."], 0,
 `$∑ (y_i - hat(y)_i) = 0$, donc $bar(y)$ est aussi la moyenne des $hat(y)_i$.`,
 ["Bonne réponse.","La variance des valeurs ajustées est plus petite : il manque la variance des résidus. Égalité seulement si $r = +-1$.","$r^2$ est le rapport entre variance expliquée et variance <b>totale</b>.","Il dépasse 1 dès que $r^2 > 0,5$."],
 "r² = expliquée / <b>totale</b>. Lis bien le dénominateur.");
qcm("a19-43", SA19 + "QCM 4.3, 1,5 point" + SNC, "reg", `<p>Lors d’une régression linéaire entre les variables quantitatives Y et X, on obtient l’ajustement $hat(y) = 6 + 2x$. On effectue ensuite la transformation linéaire suivante : $w = X/10$ et on s’intéresse à l’ajustement linéaire entre Y et W ($hat(y) = e + f w$).</p><p>Parmi les propositions suivantes, laquelle exprime le nouvel ajustement linéaire entre Y et W ?</p>`,
 ["$hat(y) = 0,6 + 0,2w$","$hat(y) = 6 + 20w$","$hat(y) = 6 + 0,2w$","$hat(y) = 60 + 20w$"], 1,
 `$x = 10w$, donc $hat(y) = 6 + 2*10w = 6 + 20w$. L’ordonnée à l’origine ne change pas : $x = 0$ correspond à $w = 0$.`,
 ["Tout a été divisé par 10.","Bonne réponse.","La pente a été divisée au lieu d’être multipliée.","L’ordonnée à l’origine n’a pas à changer."],
 "Remplace x par son expression en w. X plus petit : pente plus grande.");
calc("a13-2", SA13 + "Question 2, 7 points" + SNC, "reg cor res", 20, `<p>Un secrétariat social s’intéresse aux déterminants des salaires en Belgique. Il recense les données suivantes relatives à l’expérience (nombre d’années de travail depuis la fin des études universitaires) et au salaire annuel brut (en milliers d’euros) de 4 cadres :</p>${tb("#X (expérience)|20|12|8|32","Y (salaire)|59|44|39|68")}`,
 [["<b>2a) (2,5 points)</b> Ajustez un modèle linéaire à ces données.", [["b", 1.238, .004], ["a", 30.214, .08]], `<p>$∑ x_i = 72$, $∑ y_i = 210$, $∑ x_i^2 = 1632$, $∑ x_i y_i = 4196$.</p><p>$b = (4196 - 72*210/4)/(1632 - 72^2/4) = 416/336 = 1,238$ ; $a = 52,5 - 1,238*18 = 30,21$.</p>`, [nuage("Salaire selon l’expérience", [20,12,8,32], [59,44,39,68], 30.214, 1.238, { xl:"années", yl:"milliers €", g:[10,20] })]],
  ["<b>2b) (2 points)</b> Quel pourcentage de la variance du salaire est expliqué par l’expérience ?", [["En %", 95.9, .2]], `$∑ y_i^2 = 11562$ : $r = 416/(sqrt(336)*sqrt(537)) = 0,979$ et $r^2 = 0,959$.`],
  ["<b>2c) (2 points)</b> Calculez la variance des résidus.", [["Variance des résidus", 7.317, .06]], `$s_Y^2 (1 - r^2) = 179*0,0409 = 7,32$. Ou directement : résidus 4,02 ; − 1,07 ; − 1,12 ; − 1,83, puis $21,95/3$.`],
  ["<b>2d) (0,5 point)</b> Selon votre estimation, quel salaire annuel brut peut espérer obtenir un travailleur sans expérience professionnelle ?", [["Milliers d’euros", 30.214, .08]], `$x = 0$ : $hat(y) = a = 30,214$, soit environ 30.214 € par an.`]],
 "Variance des résidus = $s_Y^2 (1 - r^2)$ : deux secondes si tu as déjà r².");

/* ---------- EXERCICES DU COURS ---------- */
calc("s1", SC("p. 60 à 64"), "reg", 13, `<p>Dépenses de publicité et chiffre des ventes pour 10 mois (en milliers d’euros) :</p>${tb("#x|0|10|10|20|25|30|35|35|40|45","y|510|560|620|750|750|800|840|880|880|980")}<p>$∑ x_i = 250$, $∑ y_i = 7570$, $∑ x_i^2 = 8200$, $∑ x_i y_i = 209.050$ (ton cours arrondit à 209.500 dans le tableau, mais utilise la bonne valeur pour b).</p>`,
 [["Droite de régression des ventes par rapport à la publicité ?", [["b", 10.15, .01], ["a (milliers)", 503.2, .15]], `$b = (209.050 - 250*7570/10)/(8200 - 250^2/10) = 19.800/1950$ ; $a = 757 - 10,15*25$.`, [nuage("Ventes selon la publicité", [0,10,10,20,25,30,35,35,40,45], [510,560,620,750,750,800,840,880,880,980], 503.15, 10.154, { x:[0,50], y:[400,1050], xl:"publicité", yl:"ventes", g:[10,100] })]],
  ["Ventes prévues pour un budget de 15.000 € ? (en milliers)", [["ŷ", 655.4, .4]], `$503,2 + 10,15*15$.`]],
 "La droite passe toujours par $(bar(x) ; bar(y))$ : ici (25 ; 757).");
calc("s4", "S|Cours|Exercice 4, p. 67|Pas de correctif : résolu par moi", "reg", 16, `<p>Royaume-Uni, 1947 à 1957 : véhicules immatriculés $x$ (10⁴) et accidents de la route $y$ (10³).</p>${tb("#x|352|373|411|441|462|490|529|577|641|692|743","y|166|153|177|201|216|208|227|238|268|268|274")}`,
 [["Ajuste le modèle $hat(y) = a + b x$.", [["b", .312, .001], ["a", 55.85, .5]], `$∑ x_i = 5711$, $∑ y_i = 2396$, $∑ x_i^2 = 3.134.543$, $∑ x_i y_i = 1.296.836$, $n = 11$ : $b = 52.876,4/169.495,6$.`, [nuage("Accidents selon les véhicules", [352,373,411,441,462,490,529,577,641,692,743], [166,153,177,201,216,208,227,238,268,268,274], 55.85, .312, { x:[300,800], y:[100,320], g:[100,50] })]]],
 "Garde au moins 4 décimales pour b avant de calculer a.");
calc("s2", SC("p. 75 et 76"), "cor reg", 16, `<p>Résultats de 10 étudiants en math ($x$) et en stat ($y$) :</p>${tb("#x|57|60|30|51|49|55|30|42|63|38","y|60|55|40|55|50|50|35|45|60|35")}<p>$∑ x_i = 475$, $∑ y_i = 485$, $∑ x_i^2 = 23.853$, $∑ y_i^2 = 24.325$, $∑ x_i y_i = 23.975$.</p>`,
 [["Coefficient de corrélation et pourcentage de variance expliquée ?", [["r", .921, .003], ["r² (%)", 84.9, .5]], `$937,5/(sqrt(1290,5)*sqrt(802,5)) = 0,921$.`],
  ["Droite de Y par rapport à X ?", [["b", .726, .006], ["a", 13.99, .3]], `$937,5/1290,5$ ; $48,5 - 0,726*47,5$.`],
  ["Droite de X par rapport à Y, $hat(x) = c + d y$ ?", [["d", 1.168, .006], ["c", -9.16, .3]], `$937,5/802,5$ ; $47,5 - 1,168*48,5$. Les deux droites se croisent en $(bar(x) ; bar(y))$ et leurs pentes vérifient $b d = r^2$.`, [nuage("Les deux droites de régression", [57,60,30,51,49,55,30,42,63,38], [60,55,40,55,50,50,35,45,60,35], 13.99, .7265, { x:[20,70], y:[20,75], xl:"math", yl:"stat", lab:"ŷ", g:[10,10], items:[["l","R","x̂",[[20,24.96],[70,67.76]]]] })]]],
 "Régression de X par rapport à Y : on échange les rôles, donc seul le dénominateur change.");
calc("s3", SC("p. 53 à 56"), "tab", 10, `<p>50 familles, nombre d’enfants (X) et de chambres (Y) :</p>${TEC}`,
 [["Fréquence conjointe de $(2 ; 3)$, absolue puis relative ?", [["f(2, 3)", 8], ["Relative", .16]], `Ligne 2, colonne 3 ; $8/50$.`],
  ["Moyennes marginales de X et de Y ?", [["x̄", 2], ["ȳ", 2.76]], `Totaux de lignes, puis totaux de colonnes.`],
  ["Familles de 3 chambres : fréquence conditionnelle relative de 2 enfants, et moyenne conditionnelle de X ?", [["Fréquence", .32], ["Moyenne", 2.32]], `On divise par <b>25</b>, pas par 50 : $8/25$. $(0*2 + 1*6 + 2*8 + 3*4 + 4*2 + 5*2 + 6*1)/25 = 58/25$.`],
  ["Combien de distributions conditionnelles en tout ?", [["Nombre", 11]], `$p + q = 7 + 4$.`]],
 "Conditionnelle : change de dénominateur, prends le total de la ligne ou de la colonne.");
calc("s5", "S|Cours|Exercice 5, p. 79|Pas de correctif : résolu par moi", "tab cor", 15, `<p>100 familles, nombre de chiens (X) et de chats (Y) :</p>${tb("#Chiens \\ Chats|0|1|2|3","0|40|20|7|3","1|15|4|3|1","2|5|1|1|0")}`,
 [["a) Moyenne marginale de Y ?", [["ȳ", .59]], `Colonnes : 60, 25, 11, 4 : $(25 + 22 + 12)/100$.`],
  ["b) Coefficient de corrélation linéaire ?", [["r", -.055, .002]], `<p>Lignes : 70, 23, 7 : $∑ f x = 37$, $∑ f x^2 = 51$ ; $∑ f y = 59$, $∑ f y^2 = 105$ ; $∑ f x y = 4 + 6 + 3 + 2 + 4 = 19$.</p><p>$r = (19 - 37*59/100)/(sqrt(51 - 37^2/100)*sqrt(105 - 59^2/100)) = -2,83/(sqrt(37,31)*sqrt(70,19))$.</p>`],
  ["c) Pourcentage de la variation de Y expliqué par la droite de régression ?", [["En %", .31, .03]], `$r^2 = 0,003$ : pratiquement aucune liaison <b>linéaire</b>.`]],
 "Tableau à deux entrées : chaque produit $x_i y_j$ se multiplie par sa fréquence.");
calc("s8", "S|Cours|Exercice 8, p. 87|Pas de correctif : résolu par moi", "reg cor res", 18, `<p>Taux de chômage au Luxembourg (en %), $x$ = année (75 pour 1975) :</p>${tb("#x|75|76|77|78|79|80|81|82|83|84|85|86|87","y|4,0|4,4|5,0|5,2|5,9|6,3|7,4|8,1|8,3|9,7|10,2|10,4|10,5")}<p>$∑ x_i = 1053$, $∑ y_i = 95,4$, $∑ x_i^2 = 85.475$, $∑ y_i^2 = 767,7$, $∑ x_i y_i = 7837,3$.</p>`,
 [["a) et b) Le nuage est à peu près une droite. Équation et coefficient de corrélation ?", [["b", .604, .002], ["a", -41.57, .2], ["r", .991, .002]], `$109,9/182$ ; $7,338 - 0,604*81$ ; $109,9/(sqrt(182)*sqrt(67,61))$.`, [nuage("Taux de chômage", [75,76,77,78,79,80,81,82,83,84,85,86,87], [4,4.4,5,5.2,5.9,6.3,7.4,8.1,8.3,9.7,10.2,10.4,10.5], -41.573, .60385, { x:[73,89], y:[2,12], xl:"année", yl:"%", g:[2,2] })]],
  ["c) Résidus pour 1981, 1986 et 1987 ?", [["1981", .06, .03], ["1986", .04, .03], ["1987", -.46, .03]], `$7,4 - 7,34$ ; $10,4 - 10,36$ ; $10,5 - 10,96$. En 1987, la hausse se casse : la droite surestime.`],
  ["Taux estimés pour 1965 et pour 2150 ?", [["1965 (%)", -2.32, .2], ["2150 (%)", 109.4, .8]], `$x = 65$ et $x = 250$. Un taux négatif et un taux supérieur à 100 % : absurdes. On ne prolonge pas la droite loin des données.`]],
 "Extrapoler loin des observations donne n’importe quoi : dis-le à l’examen.");
open("s6", SC("p. 62", "Annoncée « développement au cours », rédigée par moi"), "dem reg", 14, `Établis les formules de $a$ et $b$ de la droite des moindres carrés.`,
 ["Fonction à minimiser : f(a, b) = Σ (yᵢ − a − b xᵢ)²","Deux dérivées partielles nulles","Équation 1 : Σ (yᵢ − a − b xᵢ) = 0, donc a = ȳ − b x̄","Équation 2 : Σ (yᵢ − a − b xᵢ) xᵢ = 0","Substitution de a dans l’équation 2","Formule finale de b"],
 `<p>On minimise $f(a ; b) = ∑ (y_i - a - b x_i)^2$.</p>$$(∂f)/(∂a) = -2 ∑ (y_i - a - b x_i) = 0 \" et \" (∂f)/(∂b) = -2 ∑ (y_i - a - b x_i) x_i = 0$$<p>La première donne $∑ y_i = n a + b ∑ x_i$, donc $a = bar(y) - b bar(x)$.</p><p>La deuxième donne $∑ x_i y_i = a ∑ x_i + b ∑ x_i^2$. On remplace $a$ par $1/n ∑ y_i - b/n ∑ x_i$ :</p>$$∑ x_i y_i - 1/n (∑ x_i)(∑ y_i) = b (∑ x_i^2 - 1/n (∑ x_i)^2)$$<p>et on isole $b$.</p>`.replace(/\\"/g, '"'),
 "Équation 1 : la somme des résidus est nulle, et la droite passe par le point moyen. Deux résultats gratuits.");
open("s7", SC("p. 72 et 73", "Annoncée « Démonstration… », rédigée par moi"), "dem res cor", 14, `Démontre que la variance de Y est la somme de la variance des résidus et de la variance expliquée, puis que $r^2$ est la proportion de variance expliquée.`,
 ["yᵢ − ȳ = (yᵢ − ŷᵢ) + (ŷᵢ − ȳ)","Carré, puis somme : trois termes","Le double produit est nul, grâce aux deux équations normales","ŷᵢ − ȳ = b (xᵢ − x̄)","Variance expliquée = b² s²_X","b = r s_Y / s_X, donc rapport = r²"],
 `<p>$y_i - bar(y) = (y_i - hat(y)_i) + (hat(y)_i - bar(y))$. En élevant au carré et en sommant :</p>$$∑ (y_i - bar(y))^2 = ∑ (y_i - hat(y)_i)^2 + ∑ (hat(y)_i - bar(y))^2 + 2 ∑ (y_i - hat(y)_i)(hat(y)_i - bar(y))$$<p>Or $hat(y)_i - bar(y) = b (x_i - bar(x))$. Le double produit vaut donc $2b ∑ (y_i - hat(y)_i) x_i - 2b bar(x) ∑ (y_i - hat(y)_i) = 0$ : ce sont les deux équations normales. On divise par $n - 1$ :</p>$$s_Y^2 = s_"résidus"^2 + s_"expliquée"^2$$<p>Enfin, $s_"expliquée"^2 = b^2 s_X^2$ et $b = r s_Y/s_X$, donc $(s_"expliquée"^2)/(s_Y^2) = r^2$.</p>`,
 "Toute la difficulté est le double produit : cite les deux équations normales.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Point moyen", "reg", `Par quel point la droite des moindres carrés passe-t-elle toujours ?`,
 ["L’origine $(0 ; 0)$","Le premier point observé","Le point $(bar(x) ; bar(y))$","Le point médian des données","Aucun point en particulier"], 2, `$a = bar(y) - b bar(x)$ équivaut à $bar(y) = a + b bar(x)$.`,
 ["Seulement si $a = 0$.","Aucune raison.","Bonne réponse.","Elle passe par le point des moyennes.","Il y en a toujours un."],
 "Vérifie ton a et ton b avec ce point.");
qcm("p2", "P|Lire r", "cor", `$r_"XY" = -0,9$. Quelle part de la variance de Y la droite explique-t-elle ?`,
 ["$81$ %","$-81$ %","$90$ %","$10$ %","$19$ %"], 0, `$r^2 = 0,81$.`,
 ["Bonne réponse.","Un pourcentage de variance n’est jamais négatif.","C’est $abs(r)$, pas $r^2$.","$1 - 0,9$ ne veut rien dire ici.","C’est la part non expliquée."],
 "Part expliquée : r². Part non expliquée : 1 − r².");
qcm("p3", "P|Corrélation nulle", "cor", `$r_"XY" = 0$. Que peut-on conclure ?`,
 ["Aucune liaison d’aucune sorte entre X et Y","La variable Y est forcément constante","La droite de régression est verticale","Aucune liaison linéaire entre X et Y"], 3, `Un nuage en forme de U donne $r = 0$ alors que la liaison est forte.`,
 ["Une liaison non linéaire reste possible.","Y peut varier beaucoup.","Elle est horizontale : $hat(y) = bar(y)$.","Bonne réponse."],
 "r mesure seulement la liaison <b>linéaire</b>.");
qcm("p4", "P|Changer d’unité", "cor reg", `X passe des mètres aux centimètres. Que deviennent $b$ et $r$ ?`,
 ["$b$ inchangé, $r$ divisé par 100","$b$ divisé par 100, $r$ inchangé","$b$ multiplié par 100, $r$ inchangé","$b$ et $r$ divisés par 100","$b$ et $r$ inchangés"], 1, `$x_"cm" = 100 x_"m"$ : la pente est divisée par 100. $r$ n’a pas d’unité.`,
 ["C’est l’inverse.","Bonne réponse.","Des X plus grands donnent une pente plus petite.","r est indépendant des unités.","b dépend des unités."],
 "b a une unité (celle de Y par unité de X), r n’en a pas.");
qcm("p5", "P|Deux droites de régression", "cor reg", `Quand la droite de Y par rapport à X et celle de X par rapport à Y sont-elles confondues ?`,
 ["Quand le coefficient $r$ vaut 0","Toujours, par construction des formules","Quand tous les points sont alignés","Quand les deux moyennes sont égales"], 2, `$b d = r^2$ : elles coïncident si et seulement si $r = +-1$.`,
 ["Elles sont alors perpendiculaires.","En général, elles sont distinctes.","Bonne réponse.","Aucun rapport."],
 "Elles se croisent toujours au point moyen.");
qcm("p6", "P|Cause ou corrélation", "cor", `Chez 10 enfants d’âges différents, réussite intellectuelle et réussite sportive ont une corrélation de 0,93. Quelle conclusion est correcte ?`,
 ["Faire du sport rend les enfants intelligents","Être intelligent rend les enfants sportifs","Une corrélation aussi forte est impossible","Une troisième variable peut expliquer les deux"], 3, `Ici l’<b>âge</b> influence X et Y. C’est l’exemple de ton cours.`,
 ["r ne dit rien sur la cause.","r ne dit rien sur la cause.","0,93 est une valeur possible.","Bonne réponse."],
 "Corrélation n’est pas causalité : cherche la variable Z.");
qcm("p7", "P|Résidu", "res", `Le modèle est $hat(y) = 12 + 3x$. Quel est le résidu de l’observation $(5 ; 29)$ ?`,
 ["$27$","$2$","$-2$","$29$","$17$"], 1, `$29 - (12 + 15) = 2$ : le point est au-dessus de la droite.`,
 ["C’est la valeur ajustée.","Bonne réponse.","Observé moins ajusté, pas l’inverse.","C’est la valeur observée.","On a oublié $a$."],
 "Résidu = observé − ajusté.");
calc("p8", "P|Tout à partir des sommes", "reg cor", 9, `$n = 5$, $∑ x_i = 15$, $∑ y_i = 40$, $∑ x_i^2 = 55$, $∑ y_i^2 = 366$, $∑ x_i y_i = 140$.`,
 [["Droite de régression et coefficient de corrélation ?", [["b", 2], ["a", 2], ["r", .9325, .002]], `$b = (140 - 120)/(55 - 45)$ ; $a = 8 - 2*3$ ; $r = 20/(sqrt(10)*sqrt(46))$.`]],
 "Le numérateur est le même pour b et pour r : ne le calcule qu’une fois.");
calc("p9", "P|De la pente à la corrélation", "cor res", 7, `$b = 1,5$, $s_X = 4$, $s_Y = 10$.`,
 [["$r$, part de variance expliquée en % et variance des résidus ?", [["r", .6], ["Expliquée (%)", 36], ["Résidus", 64]], `$b = r s_Y/s_X$ donne $r = 1,5*4/10$. Résidus : $100*(1 - 0,36)$.`]],
 "Pour passer de b à r, multiplie par s_X et divise par s_Y.");
calc("p10", "P|Les deux pentes", "cor", 5, `La droite de Y par rapport à X a pour pente 0,8 ; celle de X par rapport à Y a pour pente 0,45.`,
 [["$r^2$ et $r$ ?", [["r²", .36], ["r", .6]], `$b d = r^2$. Les deux pentes sont positives : $r > 0$.`]],
 "Produit des deux pentes = r².");
calc("p11", "P|Décomposer la variance", "res cor", 5, `Variance expliquée : 45. Variance des résidus : 15. La pente est négative.`,
 [["Variance totale et coefficient de corrélation ?", [["Totale", 60], ["r", -.866, .002]], `$45 + 15$ ; $r^2 = 45/60 = 0,75$, signe de la pente.`]],
 "Totale = expliquée + résidus.");
calc("p12", "P|Tableau à deux entrées", "tab", 8, `${tb("#X \\ Y|1|2|3","0|10|20|10","1|30|20|10")}`,
 [["Moyenne marginale de Y ? Moyenne de Y sachant $X = 1$ ? Fréquence relative de $Y = 2$ sachant $X = 0$ ?", [["ȳ", 1.8], ["Sachant X = 1", 1.667, .002], ["Fréquence", .5]], `$(40 + 80 + 60)/100$ ; $(30 + 40 + 30)/60$ ; $20/40$.`]],
 "« Sachant » : une seule ligne ou une seule colonne, avec son propre total.");
calc("p13", "P|Covariance", "cor", 5, `Pour 21 observations, $∑ (x_i - bar(x))(y_i - bar(y)) = -240$, $s_X = 5$ et $s_Y = 4$.`,
 [["Covariance et coefficient de corrélation ?", [["cov", -12], ["r", -.6]], `$-240/20$ et $-12/(5*4)$.`]],
 "Covariance d’un échantillon : n − 1 aussi.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Tableaux à deux entrées", [
 ["Trois distributions",1,`<ul><li><b>Conjointe</b> : les cases du tableau.</li><li><b>Marginales</b> : les totaux de lignes (X) et de colonnes (Y).</li><li><b>Conditionnelles</b> : une ligne ou une colonne, avec <b>son</b> total comme dénominateur. Il y en a $p + q$.</li></ul>`],
 ["Graphiques",0,`<p>Bâtons ou stéréogramme en 3 dimensions (peu utilisés). En pratique : <b>nuage de points</b>. Variables qualitatives : on parle de tableau de contingence.</p>`] ]);
syn("2. Droite des moindres carrés", [
 ["Principe",1,`<p>Trouver $a$ et $b$ qui minimisent $∑ (y_i - a - b x_i)^2$, la somme des carrés des écarts <b>verticaux</b>. X est explicative, Y est expliquée.</p>`, [nuage("Les écarts verticaux sont les résidus", [1,2,3,5], [1.4,3.2,3.1,6.2], .54, 1.04, { items:[["l","R2","",[[1,1.4],[1,1.58]]],["l","R2","",[[2,3.2],[2,2.62]]],["l","R2","",[[3,3.1],[3,3.66]]],["l","R2","",[[5,6.2],[5,5.74]]]] })]],
 ["Formules",1,REG],
 ["Propriétés",1,`<ul><li>La droite passe par $(bar(x) ; bar(y))$.</li><li>La somme des résidus est nulle.</li><li>Valeurs ajustées et valeurs observées ont la même moyenne.</li></ul>`],
 ["X par rapport à Y",0,`<p>$hat(x) = c + d y$ minimise les écarts horizontaux : $d = (∑ (x_i - bar(x))(y_i - bar(y)))/(∑ (y_i - bar(y))^2)$, $c = bar(x) - d bar(y)$. Distincte de la première, sauf si $r = +-1$.</p>`] ]);
syn("3. Corrélation", [
 ["Covariance",1,`$$"cov"(X ; Y) = 1/(n-1) ∑ (x_i - bar(x))(y_i - bar(y))$$<p>Positive : nuage croissant. Négative : nuage décroissant. Elle dépend des unités.</p>`],
 ["Coefficient de corrélation",1,`$$r = (∑ x_i y_i - 1/n (∑ x_i)(∑ y_i))/(sqrt(∑ x_i^2 - 1/n (∑ x_i)^2) sqrt(∑ y_i^2 - 1/n (∑ y_i)^2))$$<p>Entre − 1 et 1, sans unité, du même signe que $b$. $b = r s_Y/s_X$.</p>`],
 ["r = 0",1,`<p>Aucune liaison <b>linéaire</b>, mais peut-être une autre (un nuage en U).</p>`],
 ["Causalité",0,`<p>Une forte corrélation ne prouve aucune cause : une troisième variable peut influencer les deux.</p>`] ]);
syn("4. Résidus et r²", [
 ["Décomposition",1,`$$s_Y^2 = s_"résidus"^2 + s_"expliquée"^2$$`],
 ["Coefficient de détermination",1,`$$r^2 = "variance expliquée"/"variance totale" = 1 - "variance des résidus"/"variance totale"$$`],
 ["Raccourci",1,`<p>Variance des résidus $= s_Y^2 (1 - r^2)$. Pour retrouver $r$ : racine de $r^2$, avec le signe de $b$.</p>`] ]);

_c.EXAMS = [ { s:"Janvier 2019", on:"Ajustement, résidus, corrélation, 2 QCM", pts:"11,5", d:"Question 1 (6,5), question 3.3 (2), QCM 4.1 et 4.3 (3).", v:11.5 }, { s:"Avril 2013", on:"Ajustement, r², résidus, prévision", pts:"7", d:"Question 2 en entier.", v:7 } ];
_c.PATTERNS = [ { t:"Ajustement linéaire sur 4 couples d’observations", n:"2 épreuves sur 2", d:"Toujours 2,5 points. Peu de données : le calcul se fait à la main, avec un tableau de cinq colonnes.", ex:["s3-a19-1","s3-a13-2"] }, { t:"Variance des résidus", n:"2 épreuves sur 2, plus une question courte", d:"2 points chaque fois. Le raccourci avec r² évite de calculer chaque résidu.", ex:["s3-a19-1","s3-a13-2","s3-a19-33"] }, { t:"Expliquée ou non expliquée", n:"2 épreuves sur 2", d:"En 2013, le pourcentage expliqué ; en 2019, le pourcentage <b>non</b> expliqué. Un seul mot change la réponse.", ex:["s3-a19-1","s3-a13-2"] }, { t:"Propriétés de la droite testées en QCM", n:"Janvier 2019", d:"Même moyenne, effet d’un changement d’unité : des résultats du cours, sans calcul.", ex:["s3-a19-41","s3-a19-43"] } ];
_c.TRAPS = [ ["Signe","$r = sqrt(r^2)$ sans regarder la pente","r a le signe de b."],["Énoncé","« Non expliquée »","1 − r², pas r²."],["Calcul","Inverser X et Y dans les formules","Au dénominateur de b : la variable <b>explicative</b>."],["Calcul","Arrondir b trop tôt","a et les prévisions deviennent faux : garde 4 décimales."],["Hypothèses","Diviser la somme des carrés des résidus par n","Ton cours divise par n − 1."],["Raisonnement","r = 0, donc aucun lien","Aucun lien <b>linéaire</b> seulement."],["Raisonnement","Corrélation forte, donc cause","Pense à une troisième variable."],["Calcul","Fréquence conditionnelle divisée par n","Divise par le total de la ligne ou de la colonne."],["Unités","Oublier « en milliers d’euros »","30,214 veut dire 30.214 €."] ];
_c.FORMULAS = [ ["Pente","$b = (∑ x_i y_i - 1/n ∑ x_i ∑ y_i)/(∑ x_i^2 - 1/n (∑ x_i)^2)$","Y expliquée par X"],["Ordonnée à l’origine","$a = bar(y) - b bar(x)$",""],["Covariance","$1/(n-1) ∑ (x_i - bar(x))(y_i - bar(y))$","Échantillon"],["Corrélation",`$r = ("cov"(X ; Y))/(s_X s_Y)$`,"$-1 <= r <= 1$"],["Lien entre b et r","$b = r s_Y/s_X$",""],["Variance des résidus","$s_Y^2 (1 - r^2)$","ou $1/(n-1) ∑ (y_i - hat(y)_i)^2$"],["Coefficient de détermination",`$r^2 = "variance expliquée"/"variance totale"$`,""],["Produit des deux pentes","$b d = r^2$","droites de Y sur X et de X sur Y"] ];
_c.COMPARE = [ { t:"Régression ou corrélation", h:["","Régression","Corrélation"], r:[["Décrit","la forme de la relation","sa force"],["Résultat","une droite $a + b x$","un nombre entre − 1 et 1"],["Unités","dépend des unités","sans unité"],["Rôles de X et Y","pas symétriques","symétriques"]] }, { t:"Trois distributions", h:["","Où ?","Diviseur"], r:[["Conjointe","les cases","$n$"],["Marginale","les totaux","$n$"],["Conditionnelle","une ligne ou une colonne","son total"]] } ];
_c.REFLEXES = ["Tableau : x, y, x², y², xy, et je somme.","Je vérifie : la droite passe par (x̄ ; ȳ).","r a le signe de b.","Résidus : s²_Y (1 − r²).","Expliquée ou non expliquée ? Je relis."];
_c.CARDS = [ ["Droite $y = a + b x$ : formule de b ?","$(∑ x_i y_i - 1/n ∑ x_i ∑ y_i)/(∑ x_i^2 - 1/n (∑ x_i)^2)$"],["Droite $y = a + b x$ : formule de a ?","$bar(y) - b bar(x)$"],["Que minimise la méthode des moindres carrés ?","La somme des carrés des écarts verticaux entre points et droite."],["Que vaut la moyenne des résidus ?","0"],["Que mesure r² ?","La proportion de la variance de Y expliquée par la droite."],["Variance des résidus en fonction de r² ?","$s_Y^2 (1 - r^2)$"],["Quel est le signe du coefficient de corrélation r ?","Celui de la pente b et de la covariance."],["Coefficient de corrélation r = 0 : quelle conclusion ?","Aucune liaison linéaire."],["Lien entre b, r et les écarts-types ?","$b = r s_Y/s_X$"],["Distribution marginale : où la lire ?","Dans les totaux du tableau."] ];
