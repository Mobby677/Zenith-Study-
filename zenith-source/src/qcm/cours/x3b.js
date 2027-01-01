/* ===== MATHÉMATIQUES, CHAPITRE 3 (suite) : exemples du cours et du syllabus ===== */
suite("x3");

/* ---------- COURS ---------- */
const X3p = Array.from({ length:49 }, (_, i) => { const y = -2.4 + i * .1; return [y * y, y]; }); // parabole couchée y² = x
apres();
calc("c-fon", XC + "III.1, notion de fonction" + XK, "fon", 6,
 `Une fonction est un ensemble de couples $(x ; y)$ dont tous les premiers éléments sont différents.`,
 [["Ces ensembles de couples sont-ils des fonctions ?", [["{(1 ; 3), (2 ; 5), (3 ; 7), (4 ; 9)}", OUI], ["{(1 ; 3), (2 ; 5), (2 ; 7), (4 ; 9)}", NON], ["Tous les (x ; y) avec y = x²", OUI], ["Tous les (x ; y) avec y = √x", OUI], ["Tous les (x ; y) avec y² = x", NON]], `Le deuxième ensemble contient (2 ; 5) et (2 ; 7) : le nombre 2 aurait deux images. De même, $y^2 = x$ contient (4 ; 2) et (4 ; − 2).`, [{ xy:1, t:"$y^2 = x$ : une droite verticale coupe la courbe en deux points", x:[-1,6], y:[-3,3], xl:"x", yl:"y", grid:[1,1], items:[["l","R","y² = x",X3p],["v",4,"x = 4"],["p",4,2,"(4 ; 2)",0],["p",4,-2,"(4 ; − 2)",0]] }]],
  ["Soit $G = {(1 ; 3), (2 ; 5), (3 ; 7), (4 ; 9)}$. Combien d’éléments compte son domaine ? Que vaut $G(3)$ ?", [["Éléments du domaine", 4], ["G(3)", 7]], `Le domaine est l’ensemble des <b>premiers</b> éléments : {1, 2, 3, 4}. Le couple (3 ; 7) se lit $G(3) = 7$.`]],
 "Test graphique : toute droite verticale coupe le graphe d’une fonction en <b>un point au maximum</b>.");

apres("c-par");
calc("c-gr", XC + "III.2.3, exemples 1 à 9" + XK, "gra fon", 9,
 `Les courbes à connaître : retrouve quelques-uns de leurs points.`,
 [["$F(x) = 2x + 1$ et $G(x) = -x + 2$ : pente de chaque droite et ordonnée à l’origine ?", [["Pente de F", 2], ["F(0)", 1], ["Pente de G", -1], ["G(0)", 2]], `Dans $y = a x + b$, $a$ est la pente : quand $x$ augmente de 1, $y$ varie de $a$. $b$ est la valeur en $x = 0$.`],
  ["$F(x) = 2^x$ : calcule $F(-3)$, $F(0)$ et $F(3)$. $G(x) = log_2(x)$ : calcule $G(1/8)$, $G(1)$ et $G(8)$.", [["F(− 3)", "1/8"], ["F(0)", 1], ["F(3)", 8], ["G(1/8)", -3], ["G(1)", 0], ["G(8)", 3]], `Les couples sont inversés : (3 ; 8) est sur la première courbe, (8 ; 3) sur la seconde. Les deux fonctions sont <b>réciproques</b>.`, [{ xy:1, t:"Exponentielle et logarithme en base 2", x:[-3.4,8.6], y:[-3.4,8.6], xl:"x", yl:"y", grid:[1,1], items:[["f","G","2ˣ",x => 2 ** x,-3.3,3.08],["f","D","log₂(x)",x => Math.log2(x),.1,8.5],["l","M2","y = x",[[-3.2,-3.2],[8.2,8.2]]],["p",3,8,"(3 ; 8)",0],["p",8,3,"(8 ; 3)",0]] }]],
  ["$F(x) = 1/x$ : calcule $F(1/4)$ et $F(-2)$. $F(0)$ existe-t-elle ?", [["F(1/4)", 4], ["F(− 2)", "-1/2"], ["F(0) existe ?", NON]], `On ne divise pas par 0 : le domaine est l’ensemble des réels non nuls. Le graphe, une hyperbole, a deux morceaux séparés.`, [{ xy:1, mini:1, t:"y = 1/x", x:[-4,4], y:[-4,4], xl:"x", yl:"y", grid:[1,1], items:[["f","D","",x => 1 / x,.24,3.9],["f","D","",x => 1 / x,-3.9,-.24],["p",1,1,"(1 ; 1)",0],["p",-2,-.5,"(− 2 ; − ½)",0]] }]]],
 "Exponentielle : passe par (0 ; 1). Logarithme : passe par (1 ; 0). Hyperbole : jamais en 0.");

apres("c-v1");
calc("c-var", XC + "III.2.4, les 4 modèles, exemples « en classe »" + XK, "mod var", 14,
 `Dans chaque modèle, le résultat ne dépend pas de la valeur de départ. Calcule-le.`,
 [["<b>Linéaire</b> : $y = 2x + 1$ avec $Δx = 2$ (départ 1 ou 10), puis $y = 3x + 5$ avec $Δx = 4$ (départ 1 ou 15). Que vaut $Δy$ ?", [["1er modèle : Δy", 4], ["2e modèle : Δy", 12]], `$Δy = a * Δx$ : $2*2 = 4$ et $3*4 = 12$. Vérification au départ de 10 : $y$ passe de 21 à 25.`],
  ["<b>Puissance</b> : $y = x^2$ avec + 10 % (départ 1 ou 10), puis $y = x^3$ avec + 5 % (départ 1 ou 15). Variation relative de $y$, en % ?", [["y = x² (%)", 21], ["y = x³ (%)", 15.7625]], `$(Δy)/(y^"*") = (1 + (Δx)/(x^"*"))^a - 1$ : $1,1^2 - 1 = 0,21$ et $1,05^3 - 1 = 0,157625$.`],
  ["<b>Exponentiel</b> : $y = 2^x$ avec $Δx = 2$ (départ 1 ou 10), puis $y = 3^x$ avec $Δx = 4$ (départ 1 ou 15). Variation relative de $y$, en % ?", [["y = 2ˣ (%)", 300], ["y = 3ˣ (%)", 8000]], `$(Δy)/(y^"*") = a^(Δx) - 1$ : $2^2 - 1 = 3$ et $3^4 - 1 = 80$, soit + 300 % et + 8.000 %. Multiplier par 4, c’est augmenter de 300 %.`],
  ["<b>Logarithmique</b> : $y = 3 log(x) + 1$ avec + 10 % (départ 1 ou 10), puis $y = 2 ln(x) + 2$ avec + 15 % (départ 1 ou 15). Que vaut $Δy$ ?", [["1er modèle : Δy", "3log(1.1)"], ["2e modèle : Δy", "2ln(1.15)"]], `$Δy = a * ln(1 + (Δx)/(x^"*"))$, et la même formule avec $log$ : $3 log(1,1) = 0,1242$ et $2 ln(1,15) = 0,2795$.`],
  ["Dans $y = a ln(x) + b$, $x$ passe de 10 à 15, ou de 1.000 à 1.500, ou de 100.000 à 150.000. Que vaut $Δy$ dans les trois cas ?", [["Δy =", "a*ln(1.5)"]], `C’est toujours une hausse de 50 % : $Δy = a ln(1,5)$ dans les trois cas.`]],
 "Linéaire : unités → unités. Puissance : % → %. Exponentiel : unités → %. Logarithmique : % → unités.");

apres("c-mod");
calc("c-f2", XC + "III.3.1 à III.3.3, fonctions de deux variables" + XK, "fon niv", 9,
 `Domaine, image et courbes de niveau.`,
 [["Quel est le domaine de $G(x_1 ; x_2) = x_1/x_2$ ?", [["Condition", { opt:["x₁ ≠ 0","x₂ ≠ 0","x₁ > 0 et x₂ > 0","aucune condition"], v:1 }]], `Seul le dénominateur pose problème : dom G = les couples $(x_1 ; x_2)$ de ℝ² tels que $x_2 != 0$.`],
  ["$F(x_1 ; x_2) = 1 + x_1^2 + x_2^2$ : que vaut $F(2 ; 1)$ ? Quelle est la plus petite valeur de $F$ ?", [["F(2 ; 1)", 6], ["Plus petite valeur", 1]], `$1 + 4 + 1 = 6$ : le point (2 ; 1 ; 6) est sur la surface. Deux carrés sont toujours positifs ou nuls : le point le plus bas de cette surface en forme de bol est (0 ; 0 ; 1).`],
  ["$F(x_1 ; x_2) = x_1^(1/2) * x_2^(3/4)$. Sur la courbe de niveau 1, que vaut $x_2$ quand $x_1 = 1$ ? Et sur la courbe de niveau 4 ?", [["Niveau 1 : x₂", 1], ["Niveau 4 : x₂", "4^(4/3)"]], `Avec $x_1 = 1$ : $x_2^(3/4) = C$, donc $x_2 = C^(4/3)$. Niveau 1 : 1. Niveau 4 : $4^(4/3) ≈ 6,35$. En microéconomie, ces courbes sont les <b>courbes d’indifférence</b> du consommateur ou les <b>isoquantes</b> du producteur.`, [{ xy:1, t:"Courbes de niveau de $x_1^(1/2) * x_2^(3/4)$", x:[0,7], y:[0,7], xl:"x₁", yl:"x₂", grid:[1,1], items:[["c","D",(x, y) => Math.sqrt(x) * y ** .75,[1,2,3,4,5]],["p",1,1,"",1]] }]]],
 "Une courbe de niveau relie les points où $F$ prend la <b>même valeur</b>. Pour la tracer : remplace $F$ par $C$, isole $x_2$.");

/* ---------- SYLLABUS DE TP ---------- */
apres("t2");
calc("s0", XS + "Ch. 3, exemple de la section 3.1.1" + XE, "var", 6,
 `La fonction de coût d’après la quantité est $C = 3Q^3 - 1800Q^2 + 360.000Q + 1.000.000$. La quantité augmente d’une unité.`,
 [["Variation du coût au départ de $Q^\"*\" = 100$ ?", [["ΔC", 89103]], `$C(100) = 22.000.000$ et $C(101) = 22.089.103$ : $ΔC = 89.103$.`],
  ["Et au départ de $Q^\"*\" = 200$ ?", [["ΔC", 3]], `$C(200) = 25.000.000$ et $C(201) = 25.000.003$ : $ΔC = 3$. La même unité de plus coûte presque 30.000 fois moins cher.`]],
 "Hors modèle linéaire, $Δy$ dépend de la valeur de <b>départ</b> autant que de $Δx$.");
