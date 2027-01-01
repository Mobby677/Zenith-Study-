/* ===== MATHÉMATIQUES, CHAPITRE 5 ===== */
const XQ2 = "Aucune annale et pas de diapositives pour ce chapitre dans tes fichiers : tout vient du syllabus de TP et du syllabus de remédiation.";
const XQi = "Ce chapitre vient <b>après</b> la séance 10, qui se termine par « Fin du 1er quadrimestre ». Il est donc sans doute hors matière pour janvier : vérifie la consigne officielle, et passe d’abord sur les chapitres 1 à 4.";
chapter({ id:"x5", course:"math", n:"5", t:"Calcul différentiel : différentielles et équations aux variations",
  themes:{ dif:"Différentielle", evd:"Équation aux variations différentielles", tan:"Tangente et plan tangent", ela:"Élasticité" },
  prof:{ intro:XQi, base:XQ2, absent:"Le même exercice revient dans les deux syllabus, presque mot pour mot : EVD en une solution, tangente, nombre dérivé, élasticité. Si le chapitre tombe, ce sera celui-là." } });

const XT5 = n => XS + "Ch. 5, " + n + XO, XY5 = n => XR + "Ch. 5, " + n + XO;

/* ---------- DIFFÉRENTIELLE ---------- */
calc("s1", XT5("ex. 1"), "dif", 11, `Différentielle générale. Donne le coefficient de chaque variation.`,
 [["a) $f(x) = x^2 ln(x)$", [["dx :", "2x*ln(x)+x"]], `$df = f'(x) dx$.`],
  ["b) $F = x_1 - x_2^3$ et c) $G = (z_1 - z_2)^3$", [["b) dx₁ :", 1], ["b) dx₂ :", "-3x2^2"], ["c) dz₁ :", "3(z1-z2)^2"], ["c) dz₂ :", "-3(z1-z2)^2"]], `Une dérivée partielle par variable. En c), $-1$ vient de la dérivée intérieure.`],
  ["d) $F(x ; y ; t ; v) = x y + a t^2 - v x + 2$, $a$ paramètre", [["dx :", "y-v"], ["dy :", "x"], ["dt :", "2a*t"], ["dv :", "-x"]], `$a$ est un paramètre : il n’a pas de variation $da$.`],
  ["e) $G(x ; y) = x^2/y + a^(2 x y) - (2 - y) x$", [["dx :", "2x/y+a^(2x*y)*ln(a)*2y-2+y"], ["dy :", "-x^2/y^2+a^(2x*y)*ln(a)*2x+x"]], `$(a^F)' = a^F ln(a) F'$ avec $F = 2 x y$.`],
  ["f) $H(z) = -5$", [["dz :", 0]], `Constante : différentielle nulle.`]],
 "dF = somme de (dérivée partielle × variation), une par variable, jamais une pour un paramètre.");
calc("s2", XT5("ex. 2 et 3"), "dif", 13, `Variation exacte $ΔF$ et approximation $dF$.`,
 [["$f(x) = x ln(x)$, $x^\"*\" = 1$, $Δx = 0,1$ : $Δf$ et $df$ ?", [["Δf", 0.1048], ["df", 0.1]], `$1,1 ln(1,1) = 0,1048$. $df = (ln(x) + 1) dx = 1*0,1$.`],
  ["$F = x_1^2 x_2^3$ en $(3 ; 1)$, $Δx_1 = 0,3$, $Δx_2 = 0,2$ ?", [["ΔF", 9.818], ["dF", 7.2]], `$3,3^2*1,2^3 - 9 = 9,818$. $dF = 6*0,3 + 27*0,2 = 7,2$.`],
  ["$F = x_2 e^(x_1)$ en $(1 ; 4)$, $Δx_1 = Δx_2 = 0,1$ ?", [["ΔF", 1.444], ["dF", "e/2"]], `$4,1 e^(1,1) - 4e = 1,444$. $dF = 4e*0,1 + e*0,1 = e/2 ≈ 1,36$.`]],
 "dF est rapide mais approché ; ΔF est exact. Plus la variation est petite, plus ils se ressemblent.");
calc("r1", XY5("ex. 1"), "dif", 12, `Différentielle générale : coefficients.`,
 [["a) $f(x ; y) = x^2 ln(y) + e^y + 2x^2 y^3 - x^3 y$", [["dx :", "2x*ln(y)+4x*y^3-3x^2*y"], ["dy :", "x^2/y+e^y+6x^2*y^2-x^3"]], `Dérive terme à terme.`],
  ["b) $f(s ; t) = 2s^4 + t^4 - s^2 - 4t + 2$", [["ds :", "8s^3-2s"], ["dt :", "4t^3-4"]], `Variables séparées.`],
  ["c) $f = 3^(x_1) x_2^3 - 5x_1 x_2$", [["dx₁ :", "3^(x1)*ln(3)*x2^3-5x2"], ["dx₂ :", "3^(x1)*3*x2^2-5x1"]], `$3^(x_1)*3 = 3^(x_1+1)$.`],
  ["d) $f(u ; v) = 4u^2 - v^3 - 8 u v + 8u - 5v + 4$", [["du :", "8u-8v+8"], ["dv :", "-3v^2-8u-5"]], ``.concat(`$-8 u v$ donne $-8v$ d’un côté, $-8u$ de l’autre.`)],
  ["e) $f(x_1 ; x_2 ; y) = x_1^2 x_2 ln(y) - sqrt(x_1) y + y$", [["dx₁ :", "2x1*x2*ln(y)-y/(2sqrt(x1))"], ["dx₂ :", "x1^2*ln(y)"], ["dy :", "x1^2*x2/y-sqrt(x1)+1"]], `Trois variables, trois termes.`]],
 "Tu sais faire des dérivées partielles : tu sais écrire une différentielle.");
calc("r2", XY5("ex. 2 et 3"), "dif", 10, `Variation exacte et approchée.`,
 [["$f(x) = x e^x$, $x^\"*\" = 1$, $Δx = 1/10$ ?", [["Δf", 0.586], ["df", "2e/10"]], `$1,1 e^(1,1) - e = 0,586$. $df = (e^x + x e^x) dx = 2e*0,1 ≈ 0,544$.`],
  ["$f = x_1 x_2 + x_1^2 x_2^2$ en $(1 ; 2)$, $Δx_1 = 0,1$, $Δx_2 = 0,2$ ?", [["Δf", 2.276], ["df", 2]], `$df = (x_2 + 2x_1 x_2^2) dx_1 + (x_1 + 2x_1^2 x_2) dx_2 = 10*0,1 + 5*0,2$.`]],
 "« Approximation de la variation » = différentielle.");

/* ---------- ÉQUATIONS AUX VARIATIONS DIFFÉRENTIELLES ---------- */
calc("s0", XT5("exercice résolu 5.2"), "evd tan", 11, `L’équation $3x^2 - 2 x y + y^2 = 1$ ne définit pas globalement $y$ en fonction de $x$.`,
 [["En $(0 ; 1)$ : $(∂E)/(∂x)$, $(∂E)/(∂y)$ et nombre dérivé ?", [["∂E/∂x", -2], ["∂E/∂y", 2], ["dy/dx", 1]], `$(∂E)/(∂x) = 6x - 2y$ et $(∂E)/(∂y) = -2x + 2y$. EVD : $-2 dx + 2 dy = 0$. $(∂E)/(∂y) != 0$ : oui, $y$ est définie localement en fonction de $x$.`, [{ xy:1, t:"3x² − 2xy + y² = 1", x:[-1.5,1.5], y:[-1.6,1.8], xl:"x", yl:"y", grid:[.5,.5], items:[["f","D","",x => x + Math.sqrt(Math.max(0, 1 - 2 * x * x)),-.70710,.70710],["f","D","",x => x - Math.sqrt(Math.max(0, 1 - 2 * x * x)),-.70710,.70710],["f","O","y = x + 1",x => x + 1,-1.3,.75],["l","R","",[[.7071,-1.2],[.7071,1.7]]],["p",0,1,"",0],["p",.7071,.7071,"",0]] }]],
  ["Équation de la tangente en $(0 ; 1)$ ?", [["y =", "x+1"]], `$-2(x - 0) + 2(y - 1) = 0$.`],
  ["En $(1/(sqrt(2)) ; 1/(sqrt(2)))$ : que vaut $(∂E)/(∂y)$ ? Équation de la tangente ?", [["∂E/∂y", 0], ["x =", "1/sqrt(2)"]], `$(∂E)/(∂y) = 0$ : l’équation ne définit <b>pas</b> localement $y$ en fonction de $x$. La tangente est <b>verticale</b>.`]],
 "Tout se joue sur $∂E // ∂y$ au point : non nul, y est une fonction locale de x ; nul, non.");
calc("s4", XT5("ex. 4"), "evd tan ela", 9, `$x^3 - 2x^2 y + 3 x y^2 - 22 = 0$, autour de la solution $(1 ; 3)$.`,
 [["$(∂E)/(∂x)$ et $(∂E)/(∂y)$ en $(1 ; 3)$ ?", [["∂E/∂x", 18], ["∂E/∂y", 16]], `$3x^2 - 4 x y + 3y^2 = 3 - 12 + 27$ et $-2x^2 + 6 x y = -2 + 18$. EVD : $18 dx + 16 dy = 0$. Oui, définie localement.`],
  ["Nombre dérivé en $x^\"*\" = 1$ ? Élasticité ?", [["dy/dx", "-9/8"], ["ε", "-3/8"]], `$-18/16 = -9/8$. $ε = -9/8 * 1/3$.`],
  ["Tangente sous la forme $a x + b y - 33 = 0$ ?", [["a", 9], ["b", 8]], `$18(x-1) + 16(y-3) = 0$, divisé par 2.`]],
 "Vérifie d’abord que le point est bien solution : 1 − 6 + 27 − 22 = 0.");
calc("s5", XT5("ex. 5 et 6"), "evd tan ela", 13, `EVD avec exponentielles.`,
 [["$x y^2 - 2^(x y) - 1 = 0$ en $(1 ; 3)$ : $(∂E)/(∂x)$, $(∂E)/(∂y)$ ?", [["∂E/∂x", "9-24ln(2)"], ["∂E/∂y", "6-8ln(2)"]], `$y^2 - 2^(x y) ln(2) y$ et $2 x y - 2^(x y) ln(2) x$, avec $2^3 = 8$.`],
  ["Nombre dérivé et élasticité en $x^\"*\" = 1$ ?", [["dy/dx", "-(9-24ln(2))/(6-8ln(2))"], ["ε", "-(3-8ln(2))/(6-8ln(2))"]], `On multiplie le nombre dérivé par $1/3$.`],
  ["$y^2 3^x - y/x = 10$ en $(1 ; 2)$ : $(∂E)/(∂x)$, $(∂E)/(∂y)$ et élasticité ?", [["∂E/∂x", "12ln(3)+2"], ["∂E/∂y", 11], ["ε", "-(12ln(3)+2)/22"]], `$y^2 3^x ln(3) + y/x^2$ et $2y 3^x - 1/x$. Tangente : $(12 ln(3) + 2) x + 11y - 12 ln(3) - 24 = 0$.`]],
 "Le signe moins de $-y/x$ dérivé par rapport à x devient un plus : $+y/x^2$.");
calc("s7", XT5("ex. 7 et 8"), "evd tan ela", 11, `EVD et élasticité.`,
 [["$x^2 y^2 - x^3 y + 2 x y^3 = 0$ en $(2 ; 1)$ : nombre dérivé et élasticité ?", [["dy/dx", 0.5], ["ε", 1]], `$(∂E)/(∂x) = 4 - 12 + 2 = -6$ ; $(∂E)/(∂y) = 8 - 8 + 12 = 12$.`],
  ["$x^2 y^3 - x y e^(2y-2) = 6$ en $(3 ; 1)$ : $(∂E)/(∂x)$, $(∂E)/(∂y)$, élasticité ?", [["∂E/∂x", 5], ["∂E/∂y", 18], ["ε", "-5/6"]], `$2 x y^3 - y e^(…) = 6 - 1$ ; $3x^2 y^2 - x e^(…) - 2 x y e^(…) = 27 - 3 - 6$. Tangente : $5x + 18y - 33 = 0$.`]],
 "$x y e^(2y-2)$ dérivé par rapport à y : deux termes, car y apparaît deux fois.");
calc("s9", XT5("ex. 9 et 10"), "evd tan", 13, `Deux variables exogènes : plan tangent.`,
 [["$e^(2y-2) x_1 - 2y^2 + 4x_1 x_2 = 7$ en $(1 ; 2 ; 1)$ : coefficients de l’EVD ?", [["dx₁", 9], ["dx₂", 4], ["dy", -2]], `$e^(2y-2) + 4x_2$ ; $4x_1$ ; $2x_1 e^(2y-2) - 4y$.`],
  ["Dérivées partielles de $y = F(x_1 ; x_2)$ en ce point ? Une petite hausse de $x_1$ fait-elle monter ou baisser $y$ ?", [["∂F/∂x₁", 4.5], ["∂F/∂x₂", 2], ["y va", { opt:["monter","baisser"], v:0 }]], `$dy = 9/2 dx_1 + 2 dx_2$. Plan tangent : $9x_1 + 4x_2 - 2y - 15 = 0$.`],
  ["$e^(x_1 y) x_2 + 2x_1^2 x_2^3 - 3y^2 - 4x_1 x_2 - 1 = 0$ en $(2 ; 1 ; 0)$ : coefficients du plan tangent ?", [["x₁", 4], ["x₂", 17], ["y", 2]], `$4(x_1 - 2) + 17(x_2 - 1) + 2(y - 0) = 0$, soit $4x_1 + 17x_2 + 2y - 25 = 0$.`]],
 "Trois variables : même méthode, un terme de plus. $∂F // ∂x_1$ = − (coefficient de dx₁) / (coefficient de dy).");
calc("r4", XY5("ex. 4 et 5"), "evd tan ela", 13, `EVD, nombre dérivé, élasticité.`,
 [["$x^2 ln(y) + e^y + 2x^2 y^3 - x^3 y = e$ en $(2 ; 1)$ ?", [["∂E/∂x", -4], ["∂E/∂y", "20+e"], ["dy/dx", "4/(20+e)"], ["ε", "8/(20+e)"]], `$0 + 8 - 12$ et $4 + e + 24 - 8$. Tangente : $-4(x-2) + (20+e)(y-1) = 0$.`],
  ["$y 2^(x+y) = 2^(x y)$ en $(3 ; 2)$ ?", [["dy/dx", "2ln(2)/(1-4ln(2))"], ["ε", "3ln(2)/(1-4ln(2))"]], `$(∂E)/(∂x) = 64 ln(2) - 128 ln(2) = -64 ln(2)$ ; $(∂E)/(∂y) = 32 + 64 ln(2) - 192 ln(2) = 32 - 128 ln(2)$. On simplifie par 32.`]],
 "Tu peux diviser toute l’EVD par un même nombre : le rapport ne change pas.");
calc("r6", XY5("ex. 6, 7 et 8"), "evd tan ela", 17, `EVD, nombre dérivé, élasticité.`,
 [["$log_2(2x^3 + y/x^2) = 5$ en $(2 ; 64)$ ? Simplifie d’abord.", [["dy/dx", -32], ["ε", -1]], `$2x^3 + y/x^2 = 32$, donc $y = 32x^2 - 2x^5$ et $y' = 64x - 10x^4 = 128 - 160$.`],
  ["$(y 2^(x y))/x^2 - x^2/y = 24$ en $(4 ; 2)$ ?", [["dy/dx", "(5-16ln(2))/(32ln(2)+5)"], ["ε", "(10-32ln(2))/(32ln(2)+5)"]], `$(∂E)/(∂x) = 64 ln(2) - 20$ ; $(∂E)/(∂y) = 20 + 128 ln(2)$. On simplifie par 4.`],
  ["$y^3 2^x - x/y = 2$ en $(2 ; 1)$ ?", [["dy/dx", "(1-4ln(2))/14"], ["ε", "(1-4ln(2))/7"]], `$(∂E)/(∂x) = 4 ln(2) - 1$ ; $(∂E)/(∂y) = 12 + 2 = 14$.`]],
 "Un log ou une exponentielle qui entoure tout ? Enlève-le avant de dériver.");
calc("r9", XY5("ex. 9 et 10"), "evd tan ela", 14, `Plusieurs exogènes et paramètre.`,
 [["$x_1^2 x_2 ln(y) - sqrt(x_1) y + y = 2$ en $(1 ; 2 ; e)$ : dérivées partielles de $y = F(x_1 ; x_2)$ et élasticités ?", [["∂F/∂x₁", "(e^2-8e)/4"], ["∂F/∂x₂", "-e/2"], ["ε (x₁)", "(e-8)/4"], ["ε (x₂)", -1]], `EVD : $(4 - e/2) dx_1 + 1 dx_2 + 2/e dy = 0$.`],
  ["$x^2 e^(y-2) - α y^3 x ln(x) = 1$ en $(1 ; 2)$ : $(∂E)/(∂y)$, tangente et élasticité ?", [["∂E/∂y", 1], ["y =", "(8α-2)*x+4-8α"], ["ε =", "4α-1"]], `$(∂E)/(∂x) = 2 - 8α$. $(∂E)/(∂y) = 1$ quel que soit $α$ : l’équation définit toujours localement $y$, donc $A = ℝ$.`]],
 "$ln(1) = 0$ fait disparaître les termes en α de $∂E // ∂y$ : c’est pour cela que le point est (1 ; 2).");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Différentielle en un point", "dif",
 `$f(x) = x^3$. Que vaut $df$ en $x^"*" = 2$ pour $dx = 0,1$ ?`,
 ["$0,1$","$1,2$","$1,261$","$12$","$0,6$"], 1,
 `$df = 3x^2 dx = 12*0,1 = 1,2$.`,
 ["C’est $dx$.","Bonne réponse.","C’est la variation exacte $Δf = 2,1^3 - 8$.","C’est $f'(2)$, sans $dx$.","On a oublié le carré : $3*2*0,1$."],
 "df = f′(x*) · dx. Trois erreurs classiques : oublier dx, oublier la dérivée, calculer Δf.");
qcm("p2", "P|Sens de la différentielle", "dif",
 `Que mesure $dF(x^"*")$ ?`,
 ["La variation exacte de F","La pente de la tangente","L’élasticité de F","La variation de $F_(lin)$","La dérivée seconde de F"], 3,
 `$dF(x^"*")$ est la variation absolue de $F_(lin)$, donc une valeur approchée de $ΔF$.`,
 ["C’est $ΔF$.","C’est $F'(x^\"*\")$.","C’est un rapport de variations relatives.","Bonne réponse.","Aucun rapport."],
 "On suit la tangente au lieu de suivre la courbe.");
qcm("p3", "P|Condition de définition locale", "evd",
 `À quelle condition l’équation $E(x ; y) = b$ définit-elle localement $y$ en fonction de $x$ autour de la solution $(x^"*" ; y^"*")$ ?`,
 ["$(∂E)/(∂x) = 0$ en ce point","$(∂E)/(∂x) != 0$ en ce point","$(∂E)/(∂y) != 0$ en ce point","$(∂E)/(∂y) = 0$ en ce point","$E(x^\"*\" ; y^\"*\") != 0$"], 2,
 `Il faut pouvoir isoler $dy$ dans l’EVD, donc diviser par $(∂E)/(∂y)$.`,
 ["Aucun lien.","Cela permettrait d’exprimer $x$ en fonction de $y$.","Bonne réponse.","C’est justement le cas interdit.","La valeur de $E$ est $b$."],
 "On divise par la dérivée de la variable <b>endogène</b>.");
qcm("p4", "P|Tangente verticale", "tan evd",
 `En une solution, $(∂E)/(∂x) = 5$ et $(∂E)/(∂y) = 0$. Que peut-on dire de la tangente à la courbe ?`,
 ["Elle est verticale","Elle est horizontale","Elle a pour pente 5","Elle a pour pente − 5","Elle n’existe pas"], 0,
 `$5(x - x^"*") + 0(y - y^"*") = 0$, soit $x = x^"*"$.`,
 ["Bonne réponse.","Ce serait le cas si $∂E // ∂x = 0$.","5 n’est pas une pente.","On ne peut pas diviser par 0.","Elle existe, d’équation $x = x^\"*\"$."],
 "∂E/∂y = 0 : verticale. ∂E/∂x = 0 : horizontale.");
qcm("p5", "P|Nombre dérivé", "evd",
 `$x^2 y + y^3 = 10$. Que vaut $(dy)/(dx)$ en $(3 ; 1)$ ?`,
 ["$2$","$1/2$","$-2$","$-6$","$-1/2$"], 4,
 `$(∂E)/(∂x) = 2 x y = 6$ ; $(∂E)/(∂y) = x^2 + 3y^2 = 12$. $(dy)/(dx) = -6/12$.`,
 ["Fraction inversée et signe oublié.","Signe moins oublié.","Fraction inversée.","C’est $-∂E // ∂x$, sans diviser.","Bonne réponse."],
 "dy/dx = − (dérivée par rapport à x) / (dérivée par rapport à y).");
qcm("p6", "P|Paramètre ou variable", "dif",
 `$F(x ; y) = a x y^2$, où $a$ est un paramètre. Que vaut $dF$ ?`,
 ["$a y^2 dx + 2 a x y dy$","$x y^2 da + a y^2 dx$","$2 a y dx dy$","$a y^2 dx + a x dy$","$a y^2 dy + 2 a x y dx$"], 0,
 `Une dérivée partielle par variable : $a y^2$ pour $x$, $2 a x y$ pour $y$.`,
 ["Bonne réponse.","$a$ n’est pas une variable.","On additionne les termes, on ne les multiplie pas.","La dérivée de $y^2$ est $2y$.","Les variations sont interverties."],
 "Lis la parenthèse après F : elle donne la liste des variables.");
calc("p7", "P|Tangente à un cercle", "evd tan ela", 7,
 `Soit $x^2 + y^2 = 25$, au point $(3 ; 4)$.`,
 [["Nombre dérivé, équation de la tangente et élasticité ?", [["dy/dx", "-3/4"], ["y =", "-3/4*x+25/4"], ["ε", "-9/16"]], `$6 dx + 8 dy = 0$. $y = 4 - 3/4 (x - 3)$. $ε = -3/4 * 3/4$.`]],
 "Pas besoin d’isoler y avec une racine : l’EVD va plus vite.");
calc("p8", "P|Pente d’une isoquante", "evd", 6,
 `Une firme produit $Q = K^(1/2) L^(1/2)$. Elle est en $L = 20$, $K = 5$, sur l’isoquante $Q = 10$.`,
 [["Pente $(dK)/(dL)$ ?", [["dK/dL", -0.25]], `$(∂Q)/(∂L) dL + (∂Q)/(∂K) dK = 0$, donc $(dK)/(dL) = -K/L = -1/4$. Le TMST vaut 1/4.`]],
 "Le long d’une isoquante, dQ = 0 : c’est une EVD. Lien direct avec le chapitre 4 de micro.");
calc("p9", "P|Statique comparative", "evd ela", 8,
 `Marché : $100 - 2P + 0,5R = 3P - 20$, où $R$ est le revenu (exogène) et $P$ le prix (endogène).`,
 [["Prix d’équilibre pour $R = 80$ ? De combien change-t-il par unité de revenu ? Élasticité-revenu du prix ?", [["P", 32], ["dP/dR", 0.1], ["ε", 0.25]], `$120 + 0,5R = 5P$, donc $P = 24 + 0,1R = 32$. $ε = 0,1*80/32$.`]],
 "Endogène = ce que le modèle détermine. C’est par sa dérivée que tu divises.");
calc("p10", "P|Exact ou approché", "dif", 7,
 `$F(x_1 ; x_2) = x_1 x_2^2$, départ $(2 ; 3)$, $dx_1 = 0,1$ et $dx_2 = -0,2$.`,
 [["$dF$ et $ΔF$ ?", [["dF", -1.5], ["ΔF", -1.536]], `$9*0,1 + 12*(-0,2) = -1,5$. $2,1*2,8^2 - 18 = -1,536$.`]],
 "Garde le signe de chaque variation.");
calc("p11", "P|Courbe d’indifférence", "evd", 6,
 `Un consommateur a l’utilité $U = x_1 x_2^2$. Il consomme $(4 ; 3)$.`,
 [["Niveau d’utilité, et pente $(dx_2)/(dx_1)$ de la courbe d’indifférence ?", [["U", 36], ["Pente", "-3/8"]], `$x_2^2 dx_1 + 2x_1 x_2 dx_2 = 0$, donc $-x_2/(2x_1) = -3/8$.`]],
 "Pente = − rapport des utilités marginales.");
calc("p12", "P|Trouver le paramètre d’abord", "evd tan", 6,
 `Le point $(1 ; 1)$ est solution de $x^2 + α y = 3$.`,
 [["$α$ et équation de la tangente en ce point ?", [["α", 2], ["y =", "2-x"]], `$1 + α = 3$. $2x dx + α dy = 0$ donne $2(x-1) + 2(y-1) = 0$.`]],
 "« Est solution » te donne une équation : utilise-la en premier.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Différentielle", [
 ["Une variable",1,`<p>$df(x^"*") = f'(x^"*") dx$. C’est la variation de l’<b>approximation linéaire</b> de $f$, donc une valeur approchée de $Δf$.</p>`, [{ xy:1, t:"dy suit la tangente, Δy suit la courbe", x:[0,4], y:[0,6], xl:"x", yl:"y", noTick:1, tx:[[1.5,"x*"],[3,"x* + Δx"]], items:[["f","D","f",x => .5 * x * x,0,3.4],["f","O","f_lin",x => 1.5 * x - 1.125,.8,3.6],["p",1.5,1.125,"",2],["l","R","df",[[3,1.125],[3,3.375]]],["p",3,4.5,"",2]] }]],
 ["Plusieurs variables",1,`$$dF(x^"*") = (∂F)/(∂x_1)(x^"*") dx_1 + (∂F)/(∂x_2)(x^"*") dx_2 + …$$`],
 ["ΔF ou dF ?",0,`<p>$ΔF = F(x^"*" + Δx) - F(x^"*")$ est exact. $dF$ est approché, et linéaire en les variations.</p>`] ]);
syn("2. Équation aux variations différentielles (EVD)", [
 ["Le problème",1,`<p>$E(x ; y) = b$ ne permet pas toujours d’isoler $y$. Mais autour d’une solution $(x^"*" ; y^"*")$, on peut étudier $y$ comme une fonction de $x$.</p>`],
 ["L’EVD",1,`$$(∂E)/(∂x)(x^"*" ; y^"*") dx + (∂E)/(∂y)(x^"*" ; y^"*") dy = 0$$`],
 ["Condition",1,`<p>Si $(∂E)/(∂y)(x^"*" ; y^"*") != 0$, l’équation définit <b>localement</b> $y$ en fonction de $x$, et</p>$$(dy)/(dx) = -((∂E)/(∂x))/((∂E)/(∂y))$$`],
 ["Tangente",1,`<p>$(∂E)/(∂x) (x - x^"*") + (∂E)/(∂y) (y - y^"*") = 0$. Si $(∂E)/(∂y) = 0$, elle est verticale.</p>`],
 ["Élasticité",0,`<p>$ε = (dy)/(dx) * x^"*"/y^"*"$.</p>`] ]);
syn("3. Méthode en 6 étapes", [
 ["La recette",1,`<ol><li>Vérifie que le point est solution.</li><li>Écris les deux dérivées partielles.</li><li>Remplace par le point.</li><li>Écris l’EVD, regarde le coefficient de $dy$.</li><li>Isole $(dy)/(dx)$.</li><li>Tangente et élasticité.</li></ol>`],
 ["Plusieurs exogènes",0,`<p>$dy = -(E_1/E_y) dx_1 - (E_2/E_y) dx_2$. Les coefficients sont les dérivées partielles de $y = F(x_1 ; x_2)$. L’objet tangent est un plan.</p>`],
 ["Lien avec la micro",0,`<p>Isoquante : $dQ = 0$. Courbe d’indifférence : $dU = 0$. La pente trouvée est le TMST ou le TMS, au signe près.</p>`] ]);

_c.EXAMS = [ { s:"Interro de novembre", on:"Aucune question", pts:"0", d:"Matière non vue.", v:0 } ];
_c.PATTERNS = [ { t:"EVD, tangente, nombre dérivé, élasticité", n:"15 exercices sur 20 dans les deux syllabus", d:"Toujours les quatre mêmes questions, sur une équation où y ne s’isole pas.", ex:["x5-s4","x5-s5","x5-r4","x5-r6"] }, { t:"Comparer ΔF et dF", n:"4 exercices", d:"Un calcul exact, un calcul approché, et l’écart entre les deux.", ex:["x5-s2","x5-r2"] }, { t:"Simplifier avant de dériver", n:"Remédiation, exercice 6", d:"Un logarithme qui entoure tout le membre de gauche disparaît en une ligne.", ex:["x5-r6"] } ];
_c.TRAPS = [ ["Signe","Oublier le moins de $(dy)/(dx)$","L’EVD passe un terme de l’autre côté."],["Calcul","Inverser la fraction","On divise par la dérivée de l’endogène."],["Calcul","Donner $∂E // ∂x$ sans remplacer par le point","Une EVD « en (1 ; 3) » a des coefficients numériques."],["Énoncé","« Localement » ou « globalement »","Localement : un seul point suffit. Globalement : un seul y pour chaque x."],["Énoncé","Ne pas vérifier que le point est solution","Une ligne de calcul, et tu repères une erreur de recopie."],["Raisonnement","Croire que $∂E // ∂y = 0$ empêche d’avoir une tangente","Elle existe, elle est verticale."],["Calcul","Confondre ΔF et dF","Exact contre approché : lis le mot « approximation »."] ];
_c.FORMULAS = [ ["Différentielle, 1 variable","$df(x^\"*\") = f'(x^\"*\") dx$",""],["Différentielle, n variables","$dF = (∂F)/(∂x_1) dx_1 + … + (∂F)/(∂x_n) dx_n$",""],["EVD","$(∂E)/(∂x) dx + (∂E)/(∂y) dy = 0$","En une solution"],["Nombre dérivé local","$(dy)/(dx) = -((∂E)/(∂x))/((∂E)/(∂y))$","$(∂E)/(∂y) != 0$"],["Tangente à une courbe","$(∂E)/(∂x)(x - x^\"*\") + (∂E)/(∂y)(y - y^\"*\") = 0$",""],["Élasticité","$(dy)/(dx) * x^\"*\"/y^\"*\"$",""] ];
_c.COMPARE = [ { t:"ΔF et dF", h:["","ΔF","dF"], r:[["Nature","exacte","approchée"],["Suit","la courbe","la tangente"],["Calcul","F(arrivée) − F(départ)","dérivées × variations"]] }, { t:"Lire l’EVD", h:["Coefficients","Tangente","y fonction locale de x ?"], r:[["$∂E // ∂y != 0$","pente finie","oui"],["$∂E // ∂y = 0$","verticale","non"],["$∂E // ∂x = 0$","horizontale","oui, avec dérivée nulle"]] } ];
_c.REFLEXES = ["Le point est-il solution ? Je vérifie.","Je dérive, puis je remplace.","dy/dx : signe moins, endogène en bas.","Pas de variation pour un paramètre.","∂E/∂y = 0 : tangente verticale."];
_c.CARDS = [ ["Que vaut $df(x^\"*\")$ ?","$f'(x^\"*\") dx$"],["Que mesure la différentielle ?","La variation de l’approximation linéaire."],["Écris l’EVD de $E(x ; y) = b$.","$(∂E)/(∂x) dx + (∂E)/(∂y) dy = 0$"],["Condition pour que y soit localement fonction de x ?","$(∂E)/(∂y) != 0$ au point considéré."],["$(dy)/(dx)$ quand $E(x ; y) = b$ ?","$-((∂E)/(∂x))/((∂E)/(∂y))$"],["∂E/∂y = 0 et ∂E/∂x ≠ 0 : la tangente est… ?","Verticale."],["Équation de la tangente à la courbe E = b ?","$(∂E)/(∂x)(x - x^\"*\") + (∂E)/(∂y)(y - y^\"*\") = 0$"],["Pourquoi l’EVD donne-t-elle la pente d’une isoquante ?","Parce que Q y est constant : dQ = 0."] ];
