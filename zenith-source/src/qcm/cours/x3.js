/* ===== MATHÉMATIQUES, CHAPITRE 3 ===== */
chapter({ id:"x3", course:"math", n:"3", t:"Fonctions de plusieurs variables et variations induites",
  themes:{ var:"Variations induites", mod:"Les 4 modèles", fon:"Fonction et domaine", gra:"Graphes", nva:"Plusieurs variables", niv:"Courbes de niveau" },
  prof:{
    intro:"L’interro de novembre ne contient aucune question sur ce chapitre. À l’examen de janvier, il peut tomber : ton cours et la séance 7 insistent sur un point, reconnaître le modèle (linéaire, puissance, exponentiel, logarithmique) d’après la phrase de l’énoncé.",
    base:"Base : aucune annale. L’analyse repose sur ce que ton cours et tes séances de TP répètent, pas sur des questions tombées. Prends-la comme une indication.",
    absent:"Tout le chapitre est « non encore tombé » dans tes documents. Priorité aux 4 modèles et à l’élasticité-arc : ils reviennent dans le cours, le syllabus, la séance 7 et la remédiation." } });

const X7 = "S|Séance de TP 7|";

/* ---------- COURS ---------- */
calc("c-dom", XC + "III.2.1 et III.2.2" + XK, "fon", 6, `Fonctions et équations.`,
 [["Le domaine de $F(x) = sqrt(x+1)$ est l’intervalle $[a ; +∞[$. Que vaut $a$ ?", [["a", -1]], `Il faut $x + 1 >= 0$, donc $x >= -1$ : dom F = $[-1 ; +∞[$.`],
  ["L’équation $2x - 3y = 6$ définit-elle $y$ en fonction de $x$ ? Donne l’expression.", [["y =", "2x/3-2"]], `$y = 2/3 x - 2$ : à chaque $x$ correspond un seul $y$. Oui.`],
  ["Et $x^2 + y^2 = 16$ ? Combien de valeurs de $y$ correspondent à $x = 0$ ?", [["Nombre de valeurs", 2]], `$y = 4$ et $y = -4$ : l’équation ne définit <b>pas</b> $y$ en fonction de $x$.`]],
 "Une fonction donne <b>au plus un</b> y pour chaque x. Deux y pour un même x : ce n’est pas une fonction.");
calc("c-par", XC + "III.2.3, exemple 3" + XK, "gra", 6, `Soit $F(x) = x^2 - 4x - 5$.`,
 [["Axe de symétrie, valeur minimale et points d’intersection avec l’axe des abscisses ?", [["Axe : x =", 2], ["Minimum", -9], ["Racines", { set:[[-1],[5]], n:["x"] }]], `Axe : $x = -b/(2a) = 2$. $F(2) = 4 - 8 - 5 = -9$. $x^2 - 4x - 5 = 0$ : $x = -1$ ou $x = 5$.`, [{ xy:1, t:"y = x² − 4x − 5", x:[-2.4,6.4], y:[-10,8], xl:"x", yl:"y", grid:[1,2], items:[["f","D","",x => x * x - 4 * x - 5,-2,6],["v",2,"x = 2"],["p",-1,0,"− 1"],["p",5,0,"5"],["p",2,-9,"(2 ; − 9)"]] }]]],
 "$a > 0$ : la parabole s’ouvre vers le haut. Le sommet est en $x = -b/(2a)$, au milieu des racines.");
calc("c-v1", XC + "III.2.4, variation induite" + XK, "var", 4, `Soit $y = x^3$, $x^"*" = 1$ et $Δx = 0,5$.`,
 [["Variation absolue induite sur $y$ ?", [["Δy", 2.375]], `$Δy = (1+0,5)^3 - 1^3 = 3,375 - 1 = 2,375$.`]],
 "$Δy = F(x^\"*\" + Δx) - F(x^\"*\")$ : valeur finale moins valeur initiale. Rien d’autre à retenir.");
calc("c-mod", XC + "III.2.4, exercices de modélisation" + XK, "mod", 18, `Modéliser la liaison entre $x (> 0)$ et $y$ dans les 4 cas.`,
 [["1) À toute variation de 2 unités de $x$ correspond une variation de 4 unités de $y$. Lorsque $x = 5$, $y = 30$.", [["y =", "2x+20"]], `Absolue → absolue : <b>linéaire</b>. $4 = a*2$ donne $a = 2$ ; $30 = 10 + b$ donne $b = 20$.`],
  ["2) À toute variation de 5 % de $x$ correspond une variation de 0,03 unité de $y$. Lorsque $x = 100$, $y = 22$. Dans $y = a ln(x) + b$, que valent $a$ et $b$ ?", [["a", 0.61488], ["b", 19.16837]], `Relative → absolue : <b>logarithmique</b>. $0,03 = a ln(1,05)$ donne $a = 0,61488$ ; $b = 22 - a ln(100) = 19,168$.`],
  ["3) À toute variation de 25 % de $x$ correspond une variation de 95,31 % de $y$. Lorsque $x = 10$, $y = 1000$. Dans $y = b x^a$, que valent $a$ et $b$ ?", [["a", 3], ["b", 1]], `Relative → relative : <b>puissance</b>. $1,9531 = 1,25^a$ donne $a = (ln(1,9531))/(ln(1,25)) = 3$ ; $1000 = b*10^3$ donne $b = 1$.`],
  ["4) À toute variation de 1 unité de $x$ correspond une variation de 4 % de $y$. Lorsque $x = 3$, $y = 1250$. Dans $y = b a^x$, que valent $a$ et $b$ ?", [["a", 1.04], ["b", 1111.245]], `Absolue → relative : <b>exponentiel</b>. $0,04 = a^1 - 1$ donne $a = 1,04$ ; $b = 1250/(1,04^3) = 1.111,245$.`]],
 "Souligne « unités » ou « % » pour x, puis pour y. Le couple te donne le modèle.");
calc("c-niv", XC + "III.3.2 et III.3.3, plan et courbes de niveau" + XK, "niv nva", 8, `Soit $y = F(x_1 ; x_2) = 4 - 2x_1 - x_2$.`,
 [["Où le plan coupe-t-il les trois axes ?", [["Axe y", 4], ["Axe x₁", 2], ["Axe x₂", 4]], `Mets les deux autres variables à 0 : (0 ; 0 ; 4), (2 ; 0 ; 0) et (0 ; 4 ; 0).`],
  ["Courbe de niveau à la valeur 2 : exprime $x_2$ en fonction de $x_1$. (Tape x1.)", [["x₂ =", "2-2x1"]], `$4 - 2x_1 - x_2 = 2$ donne $x_2 = 2 - 2x_1$. Toutes les courbes de niveau de ce plan sont des droites parallèles de pente − 2.`, [{ xy:1, t:"Courbes de niveau de 4 − 2x₁ − x₂", x:[-1.4,3], y:[-1,6], xl:"x₁", yl:"x₂", grid:[1,1], items:[["l","M","C = 4",[[-1,2],[.5,-1]]],["l","D","C = 2",[[-1.4,4.8],[1.5,-1]]],["l","O","C = 0",[[-1,6],[2.5,-1]]]] }]]],
 "Courbe de niveau : remplace y par la constante C et trace l’équation obtenue dans le plan (x₁ ; x₂).");
calc("c-nva", XC + "III.3.4, variation induite à deux variables" + XK, "nva var", 6, `Au départ de $(x_1^"*" ; x_2^"*")$, on fait varier $x_1$ de 1 et $x_2$ de 0,5.`,
 [["$y = x_1^3 + x_2^2$, au départ de (2 ; 1) : $Δy$ ?", [["Δy", 20.25]], `$F(3 ; 1,5) - F(2 ; 1) = 29,25 - 9 = 20,25$.`],
  ["$y = x_1 + x_2$, au départ de (1 ; 1), puis de (2 ; 3) : $Δy$ ?", [["Depuis (1 ; 1)", 1.5], ["Depuis (2 ; 3)", 1.5]], `Modèle linéaire : $Δy = a_1 Δx_1 + a_2 Δx_2 = 1 + 0,5$, quel que soit le point de départ.`]],
 "Linéaire : le point de départ ne compte pas. Dans tous les autres cas, il compte.");

/* ---------- SÉANCE 7 ---------- */
calc("t1", X7 + "Application, plateforme de streaming" + XK, "mod", 9, `L’analyse montre qu’une augmentation de 25 % du nombre d’utilisateurs sur une plateforme de streaming entraîne systématiquement une augmentation de 95,31 % de la valeur économique estimée de la plateforme. Avec 100.000 abonnés, cette valeur est estimée à 1 million d’euros.`,
 [["Le modèle est $y = b x^a$, avec $y$ en millions d’euros et $x$ en milliers d’abonnés. Que valent $a$ et $b$ ? (Tu peux taper 10<wbr>^(-6).)", [["a", 3], ["b", { set:[["10^(-6)"]], n:["b"] }]], `% → % : modèle <b>puissance</b>. $1 + 0,9531 = 1,25^a$ donne $a = 3$. $1 = b*100^3$ donne $b = 10^(-6)$. Modèle : $y = 10^(-6) x^3$.`]],
 "« Entraîne systématiquement » : la même cause donne toujours le même effet, donc un des 4 modèles. Fixe les unités avant de calculer b.");
calc("t2", X7 + "Exemple à deux variables" + XK, "nva var", 7, `Soit $y = α x_1^3 x_2^2$, où $α$ est un paramètre réel positif. Départ : $x_1^"*" = 2$ et $x_2^"*" = 10$.`,
 [["Variation absolue sur $y$ si $Δx_1 = 1$ et $Δx_2 = 1$ ? Si $Δx_1 = -1$ et $Δx_2 = -1$ ?", [["Δy (hausses) =", "2467α"], ["Δy (baisses) =", "-719α"]], `$y^"*" = 800α$. $F(3 ; 11) = 27*121α = 3267α$, soit $+2467α$. $F(1 ; 9) = 81α$, soit $-719α$.`]],
 "Hausse et baisse de même taille n’ont pas des effets opposés : le modèle n’est pas linéaire.");

/* ---------- SYLLABUS DE TP ---------- */
const XV = n => XS + "Ch. 3, ex. " + n + XO;
calc("s1", XV("1 et 2"), "var", 7, `Variation relative et coefficient multiplicateur.`,
 [["Augmenter $x^\"*\"$ de 25 % revient à le multiplier par… ? Le diminuer de 10 %, par… ?", [["+ 25 %", 1.25], ["− 10 %", 0.9]], `$1 + 25/100$ et $1 - 10/100$.`],
  ["Multiplier par 2 correspond à une variation relative de… ? Diviser par 2 ?", [["× 2 (%)", 100], ["÷ 2 (%)", -50]], `Coefficient $c$ : variation de $(c-1) * 100 "%"$.`],
  ["Un prix subit une hausse de 10 %, puis une baisse de 10 %. Variation globale ?", [["Variation (%)", -1]], `$1,1 * 0,9 = 0,99$.`],
  ["V augmente de 25 %. Quelle variation relative la ramène à sa valeur initiale ?", [["Variation (%)", -20]], `$1/(1,25) = 0,8$.`]],
 "Tout pourcentage devient un coefficient. Ensuite, on multiplie ou on divise.");
calc("s3", XV(3), "var", 5, `Soit $z = v^2 - v$. Partant de $v^"*" = 2$, on fait subir à $v$ une variation relative de 10 %.`,
 [["Variation relative induite sur $z$ ?", [["Δz / z* (%)", 32]], `$z^"*" = 2$. $v = 2,2$ donne $z = 4,84 - 2,2 = 2,64$. $0,64/2 = 32 "%"$.`]],
 "Ce n’est aucun des 4 modèles : calcule explicitement, sans raccourci.");
calc("s4", XV(4), "mod var", 6, `Soit $y = sqrt(x)$. Départ : $x^"*" = 1$.`,
 [["$Δx = 3$ : variations absolue et relative de $y$ ?", [["Δy", 1], ["Δy / y*", 1]], `$sqrt(4) - 1 = 1$. Par la propriété du modèle puissance : $(1+3)^(1/2) - 1 = 1$, soit + 100 %.`],
  ["$Δx = -1$ : variations absolue et relative ?", [["Δy", -1], ["Δy / y*", -1]], `$sqrt(0) - 1 = -1$, soit − 100 %.`]],
 "Une racine est une puissance : $sqrt(x) = x^(1/2)$.");
calc("s5", XV(5), "mod var", 10, `Soit $y = x^2$.`,
 [["$x^\"*\" = 1$, + 10 % : $Δy$, variation relative (en décimal) et élasticité-arc ?", [["Δy", 0.21], ["Δy / y*", 0.21], ["Élasticité-arc", 2.1]], `$1,1^2 - 1 = 0,21$. Élasticité : $0,21/0,10 = 2,1$.`],
  ["$x^\"*\" = 10$, + 10 % ?", [["Δy", 21], ["Δy / y*", 0.21], ["Élasticité-arc", 2.1]], `$121 - 100 = 21$. La variation relative est la même que depuis 1 : c’est la propriété du modèle puissance.`],
  ["$x^\"*\" = 10$, + 1 % ?", [["Δy", 2.01], ["Δy / y*", 0.0201], ["Élasticité-arc", 2.01]], `Plus la variation est petite, plus l’élasticité-arc se rapproche de l’exposant, 2.`]],
 "Modèle puissance $y = b x^a$ : pour une petite variation, l’élasticité vaut environ $a$.");
calc("s6", XV("6 et 7"), "mod var", 9, `Vérifie la propriété de chaque modèle.`,
 [["$y = 46*2^x$, $x^\"*\" = 6$, $Δx = 1$ : variation relative de $y$ (en décimal) ?", [["Δy / y*", 1]], `$2^1 - 1 = 1$, soit + 100 %. Le facteur 46 et le départ 6 ne jouent aucun rôle.`],
  ["$y = 3x + 2$, $x^\"*\" = 2$, + 50 % : $Δy$, variation relative, $(Δy)/(Δx)$ ?", [["Δy", 3], ["Δy / y*", 0.375], ["Δy / Δx", 3]], `$Δx = 1$, $Δy = 3$, $y^"*" = 8$.`],
  ["$y = 3x + 2$, $x^\"*\" = 10$, + 10 % ?", [["Δy", 3], ["Δy / y*", 0.09375], ["Δy / Δx", 3]], `$Δx = 1$ encore, donc $Δy = 3$. Mais $y^"*" = 32$ : la variation relative change.`]],
 "Linéaire : c’est la variation <b>absolue</b> qui est constante, pas la relative.");
calc("s8", XV(8), "mod var", 6, `Soit $z = β ln(x) + 3$, avec $x > 0$.`,
 [["$x^\"*\" = 2$, $Δx = 2$ ; puis $x^\"*\" = 6$, $Δx = 12$ : $Δz$ ?", [["a) Δz =", "βln(2)"], ["b) Δz =", "βln(3)"]], `$Δz = β ln(1 + (Δx)/(x^"*"))$ : $β ln(1+1)$, puis $β ln(1+2)$. La constante 3 disparaît.`]],
 "Logarithmique : seul compte le <b>rapport</b> entre l’arrivée et le départ.");
calc("s9", XV("9 et exemple 3.2"), "nva var", 10, `Fonctions de deux variables.`,
 [["$y = 2x_1^2 - 3x_1 x_2 + x_2^3$, départ (40 ; 30). $Δy$ si $Δx_1 = 1$, $Δx_2 = -1$ ? Si $Δx_1 = -1$, $Δx_2 = 1$ ?", [["a) Δy", -2416], ["b) Δy", 2606]], `$y^"*" = 26.600$. $F(41 ; 29) = 24.184$ et $F(39 ; 31) = 29.206$.`],
  ["Le revenu d’une compagnie est $R = 5 W^2 A^3$. Départ : $W^\"*\" = 30$, $A^\"*\" = 2$. $ΔR$ si W augmente de 5 % ? Si A diminue de 2 % ? Si les deux arrivent en même temps ?", [["W + 5 %", 3690], ["A − 2 %", -2117.088], ["Les deux", 1355.91]], `$R^"*" = 36.000$. $F(31,5 ; 2) = 39.690$ ; $F(30 ; 1,96) = 33.882,912$ ; $F(31,5 ; 1,96) = 37.355,91$.`]],
 "Deux effets simultanés ne s’additionnent pas : 3.690 − 2.117 = 1.573, et non 1.356.");
calc("s10", XV(10), "nva mod", 5, `Soit $y = 3x_1 - 2x_2 + x_3$. Départ : (1 ; 2 ; 3).`,
 [["$Δy$ si $Δx_1 = 2/3$ et $Δx_2 = -1$ ?", [["Δy", 4]], `Linéaire : $3*2/3 - 2*(-1) = 2 + 2 = 4$.`],
  ["On augmente seulement $x_2$ de 1. Nouvelle valeur de $y$ ?", [["y", 0]], `$y^"*" = 3 - 4 + 3 = 2$ et $Δy = -2$, donc $y = 0$.`]],
 "Lis bien : « variation » (Δy) ou « nouvelle valeur » (y) ?");
calc("s11", XV(11), "nva mod", 14, `$y_1, y_2, y_3$ endogènes, $x_1, x_2$ exogènes :$$sys(2y_1 + y_2 - 4y_3 + 5x_2 = 2; -y_1 + 4y_2 + 3x_1 - 2x_2 = 0; -2y_1 - y_2 + 2y_3 - x_1 = 1)$$`,
 [["Exprimez les endogènes en fonction des exogènes.", [["y₁ =", "(-5x1+18x2-16)/9"], ["y₂ =", "(-8x1+9x2-4)/9"], ["y₃ =", "(-x1+5x2-3)/2"]], `Cramer, avec $dét = -18$. Raccourci pour $y_3$ : $E_1 + E_3$ donne $-2y_3 + 5x_2 - x_1 = 3$.`],
  ["Départ : $x_1^\"*\" = 10$, $x_2^\"*\" = 7$. $Δy_3$ si $Δx_1 = -1$ et $Δx_2 = 1/5$ ?", [["Δy₃", 1]], `$Δy_3 = -1/2*(-1) + 5/2*1/5 = 1$. Les valeurs 10 et 7 ne servent à rien.`]],
 "Une fois $y_3$ écrit comme fonction linéaire, la variation se lit sur les coefficients.");

/* ---------- REMÉDIATION ---------- */
const XW = n => XR + "Ch. 3, " + n + XO;
calc("r1", XW("ex. 1, n° 1 à 5"), "var mod", 14, `Variations induites.`,
 [["1) $y = e + 2x^3$, $x^\"*\" = 4$, $x$ diminue de 25 % : $Δy$ et élasticité-arc ?", [["Δy", -74], ["Élasticité-arc", "296/(e+128)"]], `$x = 3$ : $2*27 - 2*64 = -74$. Élasticité : $((-74)/(e+128))/(-0,25) = 296/(e+128) ≈ 2,26$.`],
  ["2) $y = x^2 + x + 2$, $x^\"*\" = 4$, + 50 % : variation relative de $y$ (en %) ?", [["%", 100]], `De 22 à 44.`],
  ["3) $y = log(x) + β^2$, $x^\"*\" = 6$, $Δx = 12$ : $Δy$ ?", [["Δy", "log(3)"]], `$log(18) - log(6) = log(3) ≈ 0,477$.`],
  ["4) $y = α x^5$ et 5) $y = 2x^4 + 1$, $x^\"*\" = 1$, $Δx = 1$ : variations relatives (en %) ?", [["4) %", 3100], ["5) %", 1000]], `$2^5 - 1 = 31$. De 3 à 33 : $30/3 = 10$. Le + 1 empêche d’utiliser la propriété du modèle puissance.`]],
 "Une constante ajoutée ($+1$, $+e$) : ce n’est plus un modèle puissance. Calcule explicitement.");
calc("r2", XW("ex. 1, n° 6 à 9"), "var mod", 12, `Variations induites.`,
 [["6) $y = 1/(root(3)(x))$, $x^\"*\" = 1$, $Δx = 7$ : variation relative (en %) ?", [["%", -50]], `$8^(-1/3) - 1 = 1/2 - 1$.`],
  ["7) $y = 4e^x$, $x^\"*\" = -2$, $Δx = 1$ : variation relative (en décimal) ?", [["Δy / y*", "e-1"]], `Exponentiel : $e^1 - 1 ≈ 1,718$, soit + 171,8 %.`],
  ["8) $y = e + β x$, $x^\"*\" = e$, $x$ augmente de $100/e$ % : $Δy$ ?", [["Δy =", "β"]], `$Δx = e*1/e = 1$, donc $Δy = β$.`],
  ["9) $y = 2x^2 + 1$, $x^\"*\" = 1$, + 200 % : élasticité-arc ?", [["Élasticité-arc", "8/3"]], `$x = 3$ : de 3 à 19, soit $16/3$. Divisé par 2 : $8/3$.`]],
 "+ 200 % veut dire « multiplié par 3 », pas par 2.");
calc("r3", XW("ex. 2"), "nva var", 9, `Fonctions de plusieurs variables.`,
 [["1) $f = sqrt(x_1 x_2)$, départ (10 ; 10), $x_1$ varie de − 19 % : $Δf$ ?", [["Δf", -1]], `$sqrt(81) - sqrt(100) = -1$.`],
  ["2) $y = 2x_1 - 3x_2 + x_3 + 10$, départ (40 ; 30 ; 50), $x_2$ augmente de 6 : variation relative de $x_2$, $Δy$ et variation relative de $y$ ?", [["Δx₂ / x₂* (%)", 20], ["Δy", -18], ["Δy / y* (%)", -36]], `$y^"*" = 80 - 90 + 50 + 10 = 50$.`],
  ["3) $f = 2x_1 - x_2 + 4$, départ (5 ; 0), $x_1$ varie de − 20 % : $Δy$ ?", [["Δy", -2]], `$Δx_1 = -1$.`]],
 `Transforme d’abord le pourcentage en variation absolue : $Δx = "taux" * x^"*"$.`);

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Reconnaître une fonction", "fon",
 `Lequel de ces ensembles est une fonction de ℝ dans ℝ ?`,
 ["${ (x ; y) | y^2 = x }$","${ (1 ; 3), (2 ; 5), (2 ; 7) }$","${ (x ; y) | x^2 + y^2 = 1 }$","${ (x ; y) | y = x^2 }$","${ (x ; y) | x = 4 }$"], 3,
 `Une fonction associe à chaque $x$ <b>au maximum un</b> $y$. C’est le cas de $y = x^2$, même si deux $x$ différents ont la même image.`,
 ["$x = 4$ donne $y = 2$ et $y = -2$.","2 a deux images, 5 et 7.","$x = 0$ donne $y = 1$ et $y = -1$.","Bonne réponse.","4 a une infinité d’images : droite verticale."],
 "Test de la verticale : aucune droite verticale ne coupe le graphe plus d’une fois.");
qcm("p2", "P|Identifier le modèle", "mod",
 `Chaque année supplémentaire d’étude augmente le salaire de 7 %, quel que soit le niveau de départ. Quel modèle choisir ?`,
 ["Linéaire","Puissance","Exponentiel","Logarithmique","Du second degré"], 2,
 `$x$ varie d’une <b>unité</b> (absolue), $y$ varie d’un <b>pourcentage</b> (relative) : modèle exponentiel, $y = b*1,07^x$.`,
 ["Il faudrait un montant fixe par année.","Il faudrait un pourcentage d’années.","Bonne réponse.","C’est l’inverse : % sur x, unités sur y.","Pas de propriété de ce type."],
 "Unité → unité : linéaire. % → % : puissance. Unité → % : exponentiel. % → unité : logarithmique.");
qcm("p3", "P|Élasticité constante", "mod",
 `Une hausse de 1 % du prix fait toujours baisser la demande du même pourcentage. Quelle forme a la fonction de demande ?`,
 ["$Q = b - a P$","$Q = b * P^(-a)$","$Q = b * a^P$","$Q = b - a ln(P)$","$Q = b + a P^2$"], 1,
 `% → % : modèle <b>puissance</b>, ici avec un exposant négatif.`,
 ["Unité → unité.","Bonne réponse.","Unité → %.","% → unité.","Aucune propriété."],
 "Élasticité constante = modèle puissance. C’est le lien avec ton cours de micro.");
calc("p4", "P|Construire un modèle exponentiel", "mod", 7,
 `La valeur d’une machine perd 15 % chaque année. Après 2 ans, elle vaut 14.450 €.`,
 [["Dans $V = b a^t$, que valent $a$ et $b$ ?", [["a", 0.85], ["b", 20000]], `$a = 1 - 0,15 = 0,85$. $14.450 = b*0,85^2 = 0,7225b$, donc $b = 20.000$.`],
  ["Après combien d’années vaut-elle la moitié de son prix neuf ?", [["Années", 4.265]], `$0,85^t = 0,5$ : $t = (ln(0,5))/(ln(0,85)) = 4,265$.`]],
 "Perdre 15 % : la base est 0,85, pas 0,15 ni − 0,15.");
calc("p5", "P|Construire un modèle logarithmique", "mod", 7,
 `Doubler le budget publicitaire $x$ rapporte toujours 30 points de notoriété. Avec $x = 1$, la notoriété est de 20.`,
 [["Dans $y = a ln(x) + b$, que valent $a$ et $b$ ?", [["a", 43.281], ["b", 20]], `$30 = a ln(2)$ donne $a = 43,281$. $ln(1) = 0$, donc $b = 20$.`],
  ["Quelle notoriété avec un budget de 8 ?", [["y", 110]], `8 = 2³ : trois doublements, $20 + 3*30 = 110$.`]],
 "« Doubler » est une variation relative de + 100 %.");
calc("p6", "P|Élasticité-arc d’une demande", "var", 7,
 `La demande est $Q = 200 - 4P$. Le prix passe de 20 à 25.`,
 [["Variation absolue de Q, variation relative de Q (en %) et élasticité-arc ?", [["ΔQ", -20], ["ΔQ / Q* (%)", -16.67], ["Élasticité-arc", "-2/3"]], `$Q^"*" = 120$, puis 100. $-20/120 = -16,67 "%"$. $(Δ P)/(P^"*") = 25 "%"$. Rapport : $-2/3$.`]],
 "Toujours divisé par la valeur <b>initiale</b>, pour Q comme pour P.");
qcm("p7", "P|Point de départ", "mod var",
 `$x$ passe de $x^"*"$ à $x^"*" + 2$. Pour quel modèle la variation <b>absolue</b> de $y$ ne dépend-elle pas de $x^"*"$ ?`,
 ["$y = 5x^2$","$y = 4 * 3^x$","$y = 2 ln(x)$","$y = 1/x$","$y = 7x - 3$"], 4,
 `$Δy = 7*2 = 14$ partout : seul le modèle <b>linéaire</b> a cette propriété.`,
 ["$5(4x^\"*\" + 4)$ dépend du départ.","C’est la variation relative qui est constante.","Constante seulement si la variation <b>relative</b> de x l’est.","Dépend du départ.","Bonne réponse."],
 "Taux de variation constant : droite, et rien d’autre.");
calc("p8", "P|Sommet et racines", "gra", 6,
 `Soit $F(x) = -2x^2 + 12x - 10$.`,
 [["Abscisse du sommet, valeur du sommet et racines ?", [["Sommet : x =", 3], ["F(sommet)", 8], ["Racines", { set:[[1],[5]], n:["x"] }]], `$x = -12/(-4) = 3$ ; $F(3) = -18 + 36 - 10 = 8$ ; $x^2 - 6x + 5 = 0$.`]],
 "$a < 0$ : la parabole s’ouvre vers le bas, le sommet est un maximum.");
qcm("p9", "P|Courbes de niveau", "niv",
 `Quelle est la forme des courbes de niveau de $F(x_1 ; x_2) = x_1^2 + x_2^2$ pour $C > 0$ ?`,
 ["Des cercles","Des droites","Des paraboles","Des hyperboles","Un seul point"], 0,
 `$x_1^2 + x_2^2 = C$ est l’équation d’un cercle centré à l’origine, de rayon $sqrt(C)$.`,
 ["Bonne réponse.","Ce serait un plan.","Il faudrait une équation comme $x_2 = x_1^2 + C$.","Ce serait $x_1 x_2 = C$.","Vrai seulement pour $C = 0$."],
 "Écris $F(x_1 ; x_2) = C$ et reconnais la courbe.");
qcm("p10", "P|Courbe de niveau en économie", "niv",
 `Comment appelle-t-on les courbes de niveau d’une fonction de production ?`,
 ["Des isocoûts","Des courbes d’indifférence","Des droites de budget","Des isoquantes","Des courbes d’Engel"], 3,
 `Le long d’une <b>isoquante</b>, la quantité produite est constante.`,
 ["Même coût, pas même production.","C’est pour une fonction d’utilité.","Contrainte du consommateur.","Bonne réponse.","Elles relient revenu et consommation."],
 "Production : isoquante. Utilité : indifférence. Même objet mathématique.");
calc("p11", "P|Isoquante", "niv nva", 6,
 `Une firme produit $Q = 2 sqrt(K L)$.`,
 [["Équation de l’isoquante $Q = 20$ : exprime K en fonction de L. (Tape l.)", [["K =", "100/l"]], `$sqrt(K L) = 10$, donc $K L = 100$.`],
  ["Départ $K = L = 9$. Les deux augmentent de 100 %. Variation relative de Q (en %) ?", [["%", 100]], `De 18 à 36 : la production double. (Rendements d’échelle constants, chapitre 4 de micro.)`]],
 "Pour isoler K sous une racine : divise d’abord, élève au carré ensuite.");
calc("p12", "P|Hausse et baisse simultanées", "nva var", 7,
 `La recette est $R = P*Q$. Le prix augmente de 20 %, la quantité baisse de 15 %.`,
 [["Variation relative de la recette (en %) ?", [["%", 2]], `$1,2*0,85 = 1,02$ : <b>+ 2 %</b>, et non 20 − 15 = 5 %.`]],
 "Produit de variables : on multiplie les coefficients.");
qcm("p13", "P|Domaine d’une fonction de deux variables", "fon nva",
 `Quel est le domaine de $G(x_1 ; x_2) = (ln(x_1))/(x_2)$ ?`,
 ["$x_1 > 0$","$x_1 > 0$ et $x_2 != 0$","$x_1 >= 0$ et $x_2 != 0$","$x_1 > 0$ et $x_2 > 0$","$x_1 != 0$ et $x_2 != 0$"], 1,
 `Argument du logarithme strictement positif, dénominateur non nul.`,
 ["Il manque la condition sur le dénominateur.","Bonne réponse.","$ln(0)$ n’existe pas.","$x_2$ peut être négatif.","$ln$ d’un négatif n’existe pas."],
 "Domaine : les 3 conditions d’existence, une par une.");
qcm("p14", "P|Effet d’une petite variation", "mod",
 `$y = 3x^4$. Si $x$ augmente de 1 %, de combien $y$ augmente-t-il environ ?`,
 ["1 %","3 %","4 %","7 %","12 %"], 2,
 `$1,01^4 - 1 = 4,06 "%"$ : environ l’exposant multiplié par 1 %.`,
 ["Vrai pour un exposant de 1.","3 est le coefficient, il ne joue pas.","Bonne réponse.","On n’additionne pas 3 et 4.","On ne les multiplie pas."],
 "Modèle puissance : l’exposant <b>est</b> l’élasticité (pour une petite variation).");
calc("p15", "P|Le taux de variation change de signe", "var", 6,
 `Le profit est $Π(Q) = -Q^2 + 40Q - 100$.`,
 [["$(ΔΠ)/(ΔQ)$ quand Q passe de 10 à 12 ? De 19 à 21 ? De 25 à 27 ?", [["10 → 12", 18], ["19 → 21", 0], ["25 → 27", -12]], `$Π(10) = 200$, $Π(12) = 236$ ; $Π(19) = Π(21) = 299$ ; $Π(25) = 275$, $Π(27) = 251$.`]],
 "Taux positif : le profit monte. Nul autour du sommet. Négatif : il redescend. C’est l’idée de la dérivée.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Fonctions", [
 ["Définition",1,`<p>Une fonction de A dans B est un ensemble de couples $(x ; y)$ dont tous les <b>premiers éléments sont différents</b> : à chaque $x$, au plus un $y$.</p><p>Domaine : l’ensemble des $x$ pour lesquels l’expression existe.</p>`],
 ["Équation qui définit une fonction",0,`<p>$2x - 3y = 6$ définit $y$ en fonction de $x$ (on peut isoler $y$ d’une seule façon). $x^2 + y^2 = 16$ non : $x = 0$ donne $y = +-4$.</p>`],
 ["Graphe",0,`<p>Toute droite verticale le rencontre en au plus un point.</p>`],
 ["Droite et parabole",1,`<ul><li>$y = m x + p$ : pente $m$, ordonnée à l’origine $p$.</li><li>$y = a x^2 + b x + c$ : axe $x = -b/(2a)$, ouverte vers le haut si $a > 0$. Racines : signe de $Δ$.</li></ul>`] ]);
syn("2. Variations induites", [
 ["Variation absolue",1,`$$Δy = F(x^"*" + Δx) - F(x^"*")$$<p>Même unité que $y$. En général, elle dépend du point de départ.</p>`],
 ["Variation relative",1,`<p>$(Δy)/(y^"*")$ : sans unité, souvent en %. Passe par le coefficient : $1 + k/100$.</p>`],
 ["Rapports",1,`<ul><li>$(Δy)/(Δx)$ : rapport des variations absolues. Positif : $y$ augmente avec $x$.</li><li><b>Élasticité-arc</b> : rapport des variations relatives, $((Δy)/(y^"*"))/((Δx)/(x^"*"))$.</li></ul>`] ]);
syn("3. Les 4 modèles particuliers", [
 ["Le tableau à connaître par cœur",1,`${tb("Modèle|Propriété|x varie en…|y varie en…","Linéaire : $y = a x + b$|$Δy = a Δx$|unités|unités","Puissance : $y = b x^a$|$(Δy)/(y^\"*\") = (1 + (Δx)/(x^\"*\"))^a - 1$|%|%","Exponentiel : $y = b a^x$|$(Δy)/(y^\"*\") = a^(Δx) - 1$|unités|%","Logarithmique : $y = a ln(x) + b$|$Δy = a ln(1 + (Δx)/(x^\"*\"))$|%|unités")}<p>Dans les quatre cas, le résultat ne dépend pas du point de départ $x^"*"$.</p>`],
 ["Construire le modèle",1,`<ol><li>Repère « % » ou « unités » pour $x$, puis pour $y$.</li><li>Choisis le modèle.</li><li>La propriété te donne $a$.</li><li>Le point connu te donne $b$.</li></ol>`],
 ["Pourquoi ça marche",0,`<p>Exponentiel : $b a^(x^"*"+Δx) - b a^(x^"*") = b a^(x^"*") (a^(Δx) - 1) = y^"*" (a^(Δx) - 1)$.</p><p>Logarithmique : $a ln(x^"*" + Δx) - a ln(x^"*") = a ln((x^"*" + Δx)/(x^"*"))$.</p>`] ]);
syn("4. Fonctions de plusieurs variables", [
 ["Graphe",0,`<p>Une fonction de 2 variables a pour graphe une <b>surface</b> dans l’espace. Si elle est linéaire, c’est un plan.</p>`],
 ["Courbe de niveau",1,`<p>Ensemble des $(x_1 ; x_2)$ du domaine pour lesquels $F(x_1 ; x_2) = C$, dessiné <b>dans le plan</b>.</p><p>En économie : <b>isoquantes</b> (production) et <b>courbes d’indifférence</b> (utilité).</p>`],
 ["Variation induite",1,`$$Δy = F(x_1^"*" + Δx_1 ; x_2^"*" + Δx_2) - F(x_1^"*" ; x_2^"*")$$<p>Cas linéaire : $Δy = a_1 Δx_1 + … + a_n Δx_n$, quel que soit le départ.</p>`],
 ["Vers les dérivées partielles",0,`<p>Si une seule variable bouge, le rapport $(Δy)/(Δx_1)$ dit dans quel sens $y$ réagit. C’est le point de départ du chapitre 4.</p>`] ]);

_c.EXAMS = [ { s:"Interro de novembre", on:"Aucune question", pts:"0", d:"L’interro s’arrête au chapitre 2.", v:0 } ];
_c.PATTERNS = [
 { t:"La phrase qui cache le modèle", n:"Cours, séance 7", d:"« À toute variation de 5 % de x correspond une variation de 0,03 unité de y » : le couple % → unité désigne le modèle, puis deux petites équations donnent a et b.", ex:["x3-c-mod","x3-t1","x3-p2"] },
 { t:"Le même Δ, deux départs", n:"Syllabus de TP, exercices 5 à 8", d:"On te fait calculer la même variation depuis deux points pour voir ce qui reste constant : l’absolue ou la relative.", ex:["x3-s5","x3-s6","x3-s8"] },
 { t:"Plusieurs variables bougent ensemble", n:"Syllabus de TP, exercices 9 à 11", d:"Le calcul direct F(arrivée) − F(départ), sans additionner les effets.", ex:["x3-s9","x3-t2","x3-p12"] } ];
_c.TRAPS = [
 ["Énoncé","« Variation » ou « nouvelle valeur »","Δy et y ne sont pas la même réponse."],
 ["Énoncé","« Augmente de 200 % »","Multiplié par 3."],
 ["Unités","Milliers d’abonnés, millions d’euros","Fixe les unités avant de calculer b."],
 ["Calcul","Diviser par la valeur finale","Toujours par la valeur <b>initiale</b>."],
 ["Calcul","Appliquer la propriété à $y = 2x^4 + 1$","La constante casse le modèle puissance : calcul explicite."],
 ["Calcul","Additionner les effets de deux variables","Seulement si le modèle est linéaire."],
 ["Raisonnement","Confondre exponentiel et puissance","Variable en exposant : exponentiel. Variable à la base : puissance."],
 ["Raisonnement","Prendre y² = x pour une fonction","Deux y pour un même x : non."],
 ["Signe","− 25 % appliqué comme × 0,25","× 0,75."] ];
_c.FORMULAS = [
 ["Variation absolue induite","$Δy = F(x^\"*\"+Δx) - F(x^\"*\")$",""],
 ["Élasticité-arc","$((Δy)/(y^\"*\"))/((Δx)/(x^\"*\"))$","$x^\"*\" != 0$, $y^\"*\" != 0$"],
 ["Modèle linéaire","$Δy = a Δx$","$y = a x + b$"],
 ["Modèle puissance","$(Δy)/(y^\"*\") = (1 + (Δx)/(x^\"*\"))^a - 1$","$y = b x^a$"],
 ["Modèle exponentiel","$(Δy)/(y^\"*\") = a^(Δx) - 1$","$y = b a^x$"],
 ["Modèle logarithmique","$Δy = a ln(1 + (Δx)/(x^\"*\"))$","$y = a ln(x) + b$"],
 ["Linéaire à n variables","$Δy = a_1 Δx_1 + … + a_n Δx_n$",""],
 ["Axe d’une parabole","$x = -b/(2a)$","$a != 0$"],
 ["Courbe de niveau","$F(x_1 ; x_2) = C$","Dans le domaine"] ];
_c.COMPARE = [
 { t:"Quel modèle choisir ?", h:["x varie en","y varie en","Modèle"], r:[["unités","unités","linéaire"],["%","%","puissance"],["unités","%","exponentiel"],["%","unités","logarithmique"]] },
 { t:"Trouver a", h:["Modèle","a ="], r:[["Linéaire","$(Δy)/(Δx)$"],["Puissance","$(ln(1 + (Δy)/(y^\"*\")))/(ln(1 + (Δx)/(x^\"*\")))$"],["Exponentiel","$(1 + (Δy)/(y^\"*\"))^(1/(Δx))$"],["Logarithmique","$(Δy)/(ln(1 + (Δx)/(x^\"*\")))$"]] },
 { t:"Graphe ou courbe de niveau ?", h:["","Graphe","Courbe de niveau"], r:[["Où","dans l’espace","dans le plan"],["Ce qu’on fixe","rien","la valeur de y"],["Exemple","colline de production","isoquante"]] } ];
_c.REFLEXES = ["Je souligne « % » et « unités » avant tout.","Δy = arrivée − départ.","Je divise par la valeur initiale.","Une constante ajoutée casse le modèle puissance.","Deux variables bougent : je recalcule F au point d’arrivée.","Variable en exposant : exponentiel."];
_c.CARDS = [
 ["Définis une fonction de A dans B.","Un ensemble de couples (x ; y) dont tous les premiers éléments sont différents."],
 ["Propriété du modèle linéaire ?","$Δy = a Δx$"],
 ["Propriété du modèle puissance ?","$(Δy)/(y^\"*\") = (1 + (Δx)/(x^\"*\"))^a - 1$"],
 ["Propriété du modèle exponentiel ?","$(Δy)/(y^\"*\") = a^(Δx) - 1$"],
 ["Propriété du modèle logarithmique ?","$Δy = a ln(1 + (Δx)/(x^\"*\"))$"],
 ["% sur x, unités sur y : quel modèle ?","Logarithmique."],
 ["Unités sur x, % sur y : quel modèle ?","Exponentiel."],
 ["Qu’est-ce que l’élasticité-arc ?","Le rapport des variations relatives de y et de x."],
 ["Qu’est-ce qu’une courbe de niveau ?","L’ensemble des points (x₁ ; x₂) où F prend une même valeur C."],
 ["Courbes de niveau d’une fonction de production ?","Les isoquantes."],
 ["Courbes de niveau d’une fonction d’utilité ?","Les courbes d’indifférence."],
 ["Diminuer de 10 %, c’est multiplier par… ?","0,9"],
 ["Pour $y = b x^a$, que vaut l’élasticité pour une petite variation ?","Environ a."] ];
