/* ===== MATHÉMATIQUES, CHAPITRE 1 ===== */
chapter({ id:"x1", course:"math", n:"1", t:"Préliminaires : variations, logarithmes, équations et systèmes",
  themes:{ var:"Variations et pourcentages", log:"Logarithmes et exponentielles", equ:"Équations", sub:"Systèmes par substitution", lin:"Systèmes linéaires", mod:"Modèles et variables", pre:"Prérequis" },
  prof:{
    intro:"L’interro de novembre donne le format de l’examen : 3 QCM (+ 1 / − 0,5) et 5 exercices sur 17 points, où seule la réponse finale compte. Le chapitre 1 y pèse plus de la moitié des points, dont le plus gros exercice : un système avec des exponentielles.",
    base:"Base : la seule épreuve présente dans tes documents de maths, l’interro de novembre et son correctif. Son année n’est pas indiquée. Une seule épreuve ne permet pas de parler de fréquence : c’est surtout le format et le style qu’il faut en retenir.",
    absent:"Taux de variation moyen, temps de doublement d’un capital, équations bicarrées, conditions d’existence, systèmes avec paramètre : ton cours et ton syllabus y consacrent des exercices, mais l’interro ne les a pas posés. Les questions Type Prof les couvrent." } });

const XI = "A|Interro de novembre (année non indiquée)|", XIc = "|Correctif officiel", XS = "S|Syllabus de TP|", XR = "S|Syllabus de remédiation|", XC = "S|Cours|", XO = "|Réponse officielle, étapes rédigées par moi", XK = "|Résolu dans le cours";
const st2 = s => ({ set:s, n:["x", "y"] }), st3 = s => ({ set:s, n:["x", "y", "z"] });

/* ---------- ANNALE ---------- */
qcm("in-2", XI + "QCM 2" + XIc, "equ",
 `La représentation graphique d’une équation à 3 variables $x$, $y$ et $z$ de type $a*x + b*y + c*z = 2$ (où $a$, $b$ et $c$ sont des constantes réelles) dans un espace en trois dimensions est :`,
 ["Une droite","Une hyperbole","Une fonction non continue","Une parabole","Un plan"], 4,
 `Une équation <b>linéaire à 3 variables</b> se représente par un <b>plan</b>. Avec 2 variables, ce serait une droite.`,
 ["Vrai pour 2 variables, dans un plan.","Il faudrait un terme comme $x*y$ ou $1/x$.","Le plan n’a pas de coupure.","Il faudrait un carré et 2 variables.","Bonne réponse."],
 "2 variables : droite. 3 variables : plan. À condition que l’équation soit linéaire.");

qcm("in-3", XI + "QCM 3" + XIc, "mod log var",
 `Laquelle de ces propositions est <b>VRAIE</b> ?`,
 ["Le logarithme d’un nombre est l’exposant qu’il faut donner à ce nombre pour obtenir sa base","En économie, les variables endogènes sont celles dont les valeurs sont supposées être déterminées par des éléments extérieurs au modèle ; elles ne dépendent d’aucune autre dans le cadre du modèle","Une variation absolue est un nombre sans unité","La transposée d’une matrice symétrique est identique à la matrice initiale","Une variation absolue est exprimée en pourcentage"], 3,
 `Une matrice symétrique vérifie $a_(ij) = a_(ji)$ : échanger lignes et colonnes ne change rien, donc $A^T = A$.`,
 ["Inversé : c’est l’exposant à donner à la <b>base</b> pour obtenir le <b>nombre</b>.","C’est la définition des variables <b>exogènes</b>.","Elle a la même unité que la variable. C’est la variation <b>relative</b> qui n’a pas d’unité.","Bonne réponse (notion du chapitre 2).","C’est la variation relative."],
 "Ce QCM recopie les définitions du cours en échangeant deux mots. Repère le mot échangé.");

calc("in-e1", XI + "Exercice 1, 2 points" + XIc, "log", 5,
 `Si $log_k(z) = 4$, alors $log_(k^2)(z) = …$`,
 [["", [["Réponse", 2]], `$$log_(k^2)(z) = (log(z))/(log(k^2)) = (log(z))/(2*log(k)) = 1/2 * log_k(z) = 1/2 * 4 = 2$$`]],
 "Base élevée au carré : le logarithme est divisé par 2. Passe par $log_a(b) = (ln(b))/(ln(a))$.");

calc("in-e2", XI + "Exercice 2, 5 points" + XIc, "log sub", 12,
 `Résoudre le système suivant de 2 équations à 2 variables réelles $X$ et $Y$ :$$sys(2^(5X+3) - 4^(4Y+3) = 0; 9^(5X+1) - 3^(3-4Y) = 0)$$`,
 [["", [["X", "1/5"], ["Y", "-1/4"]], `<ol><li>Même base : $4 = 2^2$ et $9 = 3^2$.</li><li>$2^(5X+3) = 2^(2(4Y+3))$ donne $5X+3 = 8Y+6$.</li><li>$3^(2(5X+1)) = 3^(3-4Y)$ donne $10X+2 = 3-4Y$.</li><li>Première équation + 2 × la seconde : $25X + 7 = 12$, donc $X = 1/5$.</li><li>$2 + 2 = 3 - 4Y$, donc $Y = -1/4$.</li></ol><p>Vérification : $2^4 = 16 = 4^2$ et $9^2 = 81 = 3^4$.</p>`]],
 "Exponentielles des deux côtés : ramène tout à la même base, puis égalise les exposants. Le système devient linéaire.");

calc("in-e5", XI + "Exercice 5, 2 points" + XIc, "var", 4,
 `<p>Le produit XX est en promotion au supermarché YY : « à l’achat de 4 bouteilles de XX, vous recevez gratuitement 1 bouteille de XX supplémentaire ».</p><p>Vous sortez de ce supermarché avec 4 bouteilles de XX que vous avez payées et 1 bouteille de XX gratuite. Quelle est la réduction (en termes relatifs) dont vous avez bénéficié sur le prix du produit XX ?</p>`,
 [["", [["Réduction (%)", 20]], `Tu repars avec <b>5</b> bouteilles et tu en paies 4 : $(5-4)/5 = 20 "%"$.`]],
 "On divise par ce que tu <b>emportes</b> (5), pas par ce que tu paies (4). La réponse 25 % est le piège.");

/* ---------- COURS ---------- */
calc("c-v1", XC + "Exemple I.3.3 et exercice 1" + XK, "var", 12,
 `Variations successives en pourcentage.`,
 [["Une action augmente de 30 % un jour, puis baisse de 25 % le lendemain. Effet global ?", [["Variation (%, avec signe)", -2.5]], `$1,3 * 0,75 = 0,975$ : baisse de <b>2,5 %</b>.`],
  ["L’inflation a été de 60 % la première année et de 20 % la deuxième. Taux moyen annuel ?", [["Taux (%)", 38.56]], `$(1+x)^2 = 1,6 * 1,2 = 1,92$, donc $x = sqrt(1,92) - 1 = 0,3856$. Le cours arrondit à <b>38,6 %</b>. Ce n’est pas la moyenne 40 %.`],
  ["Un capital de 10.000 € est placé 3 ans à intérêts composés, à 9 %, puis 6 %, puis 4 %. Variation absolue, variation relative et variation relative annuelle moyenne ?", [["Absolue (€)", 2016.16], ["Relative (%)", 20.16], ["Moyenne annuelle (%)", 6.31]], `$10.000 * 1,09 * 1,06 * 1,04 = "12.016,16"$. Absolue : <b>2.016,16 €</b>. Relative : <b>20,16 %</b>. Moyenne : $root(3)(1,201616) - 1 = 0,0631$, soit <b>6,31 %</b>.`]],
 "Des pourcentages successifs se <b>multiplient</b>, ils ne s’additionnent pas. Moyenne sur n périodes : racine n-ième.");

calc("c-v2", XC + "Exercice 2" + XK, "log var", 6,
 `Un capital de 20.000 € est placé à intérêts composés au taux annuel de 8 %. Après combien de temps aura-t-il doublé ?`,
 [["", [["Années", 9.006]], `$20.000 * 1,08^n = 40.000$ donne $1,08^n = 2$, donc $n = log_(1,08)(2) = (ln(2))/(ln(1,08)) = 9,006$. Le montant de départ ne joue aucun rôle.`]],
 "L’inconnue est en exposant : prends le logarithme des deux membres.");

calc("c-e1", XC + "Exercice 3, équations du second degré" + XK + ", complété", "equ", 10,
 `Résoudre dans ℝ :`,
 [["$3x - x^2 = 2$", [["Solutions", { set:[[1],[2]], n:["x"] }]], `$x^2 - 3x + 2 = 0$, $Δ = 9 - 8 = 1$ : <b>1 et 2</b>.`],
  ["$2x^2 - x + 1 = 0$", [["Solutions", { set:[], n:["x"] }]], `$Δ = 1 - 8 = -7 < 0$ : <b>aucune</b> solution réelle.`],
  ["$y^3 - 1 = 0$", [["Solutions", { set:[[1]], n:["y"] }]], `$y^3 = 1$ : une seule solution réelle, <b>1</b>.`],
  ["$α x^2 - x - α = 0$ : que vaut le discriminant si $α != 0$, et quelle est la solution si $α = 0$ ?", [["Δ (en fonction de α)", "1+4α^2"], ["x si α = 0", 0]], `$Δ = 1 + 4α^2 > 0$ : deux solutions, $(1 +- sqrt(1+4α^2))/(2α)$. Si $α = 0$, l’équation devient $-x = 0$, donc <b>x = 0</b>.`]],
 "Paramètre devant $x^2$ : traite à part le cas où il vaut 0, ce n’est plus une équation du second degré.");

calc("c-s1", XC + "Exemple I.7, méthode de substitution" + XK, "sub", 6,
 `Résoudre le système en $(x ; y)$ :$$sys(2y^2 - 14y + 2x + 12 = 0; 6y - 3x = 0)$$`,
 [["", [["Solutions", st2([[4,2],[6,3]])]], `$x = 2y$, puis $y^2 - 7y + 2y + 6 = 0$, soit $y^2 - 5y + 6 = 0$ : $y = 2$ ou $y = 3$. Solutions : <b>(4 ; 2)</b> et <b>(6 ; 3)</b>.`]],
 "Isole la variable dans l’équation la plus simple, ici la linéaire.");

calc("c-s2", XC + "Exercices 4, 5 et 6" + XK, "lin mod", 10,
 `Soit le système$$sys(x - y + 2z = 5; 2x - 2y - z = 1)$$`,
 [["Résous-le. Combien vaut $z$, et combien vaut $x$ en fonction de $y$ ?", [["z", "9/5"], ["x en fonction de y", "y+7/5"]], `Seconde − 2 × première : $-5z = -9$, donc $z = 9/5$. Puis $x = y + 5 - 18/5 = y + 7/5$. Une infinité de solutions.`],
  ["Peut-on exprimer $x$ et $y$ en fonction de $z$ ? Et $y$ et $z$ en fonction de $x$ ? (1 = oui, 0 = non)", [["x, y selon z", 0], ["y, z selon x", 1]], `$z$ est fixé à $9/5$ : il ne peut pas servir de variable libre, donc <b>non</b>. En revanche $y = x - 7/5$ et $z = 9/5$ : <b>oui</b>.`]],
 "Deux inconnues endogènes possibles ⇔ déterminant de leurs coefficients non nul. Pour $x, y$ : $1*(-2) - (-1)*2 = 0$.");

calc("c-s3", XC + "Exercices 7 et 8" + XK, "sub log", 10,
 `Résoudre les systèmes en $(x ; y)$ :`,
 [["$$sys(y - 1 = x^2 - 2x; y - 2x = -3)$$", [["Solutions", st2([[2,1]])]], `$x^2 - 2x + 1 = 2x - 3$ donne $x^2 - 4x + 4 = (x-2)^2 = 0$ : solution unique <b>(2 ; 1)</b>. La droite est tangente à la parabole.`, [{ xy:1, t:"Une seule intersection", x:[-1.5,4.5], y:[-4,6], xl:"x", yl:"y", grid:[1,2], items:[["f","D","y = (x − 1)²",x => (x - 1) ** 2,-1.3,3.4],["l","O","y = 2x − 3",[[-.4,-3.8],[4.2,5.4]]],["p",2,1,"(2 ; 1)",1]] }]],
  ["$$sys(3^x = 81y; 2^x = 16y)$$", [["Solutions", st2([[4,1]])]], `On divise membre à membre : $(3/2)^x = 81/16 = (3/2)^4$, donc $x = 4$ et $y = 81/81 = 1$.`]],
 "Deux équations avec le même $y$ en facteur : divise-les l’une par l’autre.");

calc("c-m", XC + "Exemple du batelier" + XK, "mod", 8,
 `<p>Un batelier peut transporter deux produits. A : payé 30 € la tonne, 1 m³ pèse 1 tonne. B : payé 20 € le m³, 1 m³ pèse 0,5 tonne. La péniche accepte 300 tonnes et 500 m³. Le carburant coûte 0,02 € par tonne et par km, pour 250 km.</p><p>$x_1$ et $x_2$ sont les quantités de A et de B <b>en tonnes</b>.</p>`,
 [["Profit par tonne de A et de B ?", [["A (€/t)", 25], ["B (€/t)", 35]], `Carburant : $0,02 * 250 = 5$ € par tonne. A : $30 - 5 = 25$. B : une tonne fait 2 m³, donc $40 - 5 = 35$.`],
  ["Chargement qui maximise le profit et profit maximal ?", [["x₁ (t)", 100], ["x₂ (t)", 200], ["Profit (€)", 9500]], `Contraintes : $x_1 + x_2 <= 300$ et $x_1 + 2x_2 <= 500$. Le maximum est sur un sommet : (0 ; 250) → 8.750, <b>(100 ; 200) → 9.500</b>, (300 ; 0) → 7.500.`, [{ xy:1, t:"Zone des chargements possibles", x:[0,540], y:[0,340], xl:"x₁", yl:"x₂", grid:[100,100], items:[["a","f1",[[0,0],[0,250],[100,200],[300,0]]],["l","D","masse",[[0,300],[300,0]]],["l","O","volume",[[0,250],[500,0]]],["l","R2","profit 9.500",[[0,271.43],[380,0]]],["p",100,200,"(100 ; 200)"]] }]]],
 "Mets toutes les données dans la même unité (ici la tonne) avant d’écrire le modèle.");

/* ---------- SYLLABUS DE TP, SUBSTITUTION ---------- */
const ex1 = (n, vars, sys, S, names, sol, rx, min) => calc("s" + n, XS + "Ch. 1, substitution, ex. " + n + XO, "sub" + (n > 14 ? " log" : ""), min || 6, `Résoudre le système en $(${vars})$ :$$${sys}$$`, [["", [["Solutions", { set:S, n:names }]], sol]], rx);
ex1(1, "x ; y", "sys(x*y = 0; x + y = 1)", [[0,1],[1,0]], ["x","y"], `Produit nul : $x = 0$ (alors $y = 1$) ou $y = 0$ (alors $x = 1$).`, "Produit nul : un facteur au moins est nul. Pas besoin de Δ.", 3);
ex1(2, "x ; y", "sys(y = 2; y = -x^2 - 2x)", [], ["x","y"], `$x^2 + 2x + 2 = 0$, $Δ = 4 - 8 = -4 < 0$. Système <b>impossible</b> : la parabole ne monte qu’à $y = 1$.`, "« Aucune solution » est une réponse. Vérifie le signe de Δ avant de chercher plus loin.", 3);
ex1(3, "x ; y", "sys(y - 1 = x^2 - 2x; y - 2x = -2)", [[3,4],[1,0]], ["x","y"], `$x^2 - 2x + 1 = 2x - 2$ donne $x^2 - 4x + 3 = 0$ : $x = 1$ ou $x = 3$, puis $y = 2x - 2$.`, "Reporte chaque valeur dans l’équation la plus simple.", 4);
ex1(4, "p ; q_d ; q_p", "sys(q_d = 11 - p^2; q_p = p - 1; q_p = q_d)", [[3,2,2],[-4,-5,-5]], ["p","qd","qp"], `$11 - p^2 = p - 1$ donne $p^2 + p - 12 = 0$ : $p = 3$ ou $p = -4$. En économie, seule la première aurait un sens (prix positif).`, "C’est un équilibre de marché : égalise les deux quantités.", 5);
ex1(5, "p ; p' ; q_d ; q_p", "sys(q_d = 17 - p^2; q_p = p' - 2; p' = p - 1; q_p = q_d)", [[4,3,1,1],[-5,-6,-8,-8]], ["p","p′","qd","qp"], `$q_p = p - 3$, donc $17 - p^2 = p - 3$ : $p^2 + p - 20 = 0$, $p = 4$ ou $p = -5$. C’est un marché avec une taxe de 1 par unité.`, "Remplace d’abord $p'$, tu retombes sur deux équations.");
ex1(6, "p ; p' ; q_d ; q_p", "sys(q_d = 11 - p^2; q_p = p' - 2; p' = 3/4 p; q_p = q_d)", [["13/4","39/16","7/16","7/16"],[-4,-3,-5,-5]], ["p","p′","qd","qp"], `$11 - p^2 = 3/4 p - 2$ donne $4p^2 + 3p - 52 = 0$, $Δ = 9 + 832 = 841 = 29^2$ : $p = 26/8 = 13/4$ ou $p = -4$.`, "Multiplie par 4 pour chasser la fraction avant de calculer Δ.", 8);
ex1(7, "λ ; x_1 ; x_2", "sys((x_1-4)^2 + (x_2-3)^2 = 25; 6 - 2λ(x_1-4) = 0; 8 - 2λ(x_2-3) = 0)", [[-1,1,-1],[1,7,7]], ["λ","x₁","x₂"], `$x_1 - 4 = 3/λ$ et $x_2 - 3 = 4/λ$ (λ ne peut pas être nul, sinon 6 = 0). Alors $25/λ^2 = 25$, donc $λ = +-1$.`, "Exprime les deux inconnues avec λ, puis reporte dans la contrainte. Tu referas exactement cela avec Lagrange, au chapitre 8.", 9);
ex1(8, "x ; y ; z", "sys(x - y + z = 2; x*y*z = 0; 2y + z = 1)", [[0,"-1/3","5/3"],[1,0,1],["5/2","1/2",0]], ["x","y","z"], `Trois cas. $x = 0$ : $3y = -1$. $y = 0$ : $z = 1$, $x = 1$. $z = 0$ : $y = 1/2$, $x = 5/2$.`, "Produit de trois facteurs nul : trois cas à traiter, aucun à oublier.", 8);
ex1(9, "x_1 ; x_2", "sys(x_1^2 + x_2^2 = 25; x_1^2 + (x_2-4)^2 = 9)", [[3,4],[-3,4]], ["x₁","x₂"], `$25 - x_2^2 + x_2^2 - 8x_2 + 16 = 9$ donne $x_2 = 4$, puis $x_1^2 = 9$.`, "$x^2 = 9$ a <b>deux</b> solutions : ± 3.");
ex1(10, "x_1 ; x_2", "sys(x_1^2 + x_2^2 = 25; x_1^2 + x_2 = 19)", [[4,3],[-4,3],["sqrt(21)",-2],["-sqrt(21)",-2]], ["x₁","x₂"], `$25 - x_2^2 + x_2 = 19$ donne $x_2^2 - x_2 - 6 = 0$ : $x_2 = 3$ ($x_1 = +-4$) ou $x_2 = -2$ ($x_1 = +-sqrt(21)$).`, "Isole $x_1^2$ en bloc, pas $x_1$ : tu évites les racines.", 8);
ex1(11, "x_1 ; x_2", "sys(x_1^2 - x_2^2 = 21; x_1^2 + x_2^4 = 41)", [[5,2],[-5,2],[5,-2],[-5,-2]], ["x₁","x₂"], `$x_2^4 + x_2^2 - 20 = 0$. Avec $V = x_2^2$ : $V^2 + V - 20 = 0$, $V = 4$ ou $V = -5$ (rejeté). Donc $x_2 = +-2$ et $x_1 = +-5$.`, "Équation bicarrée : pose $V = x^2$ et rejette $V < 0$.", 8);
ex1(12, "λ ; x_1 ; x_2", "sys((x_1-2)^2 + x_2^2 = 4; x_2 - 2λ(x_1-2) = 0; x_1 - 2λ x_2 = 0)", [[0,0,0],["sqrt(3)/2",3,"sqrt(3)"],["-sqrt(3)/2",3,"-sqrt(3)"]], ["λ","x₁","x₂"], `<p>$x_1 = 2$ est impossible (il donnerait $x_2 = 0$, et 0 = 4). On peut donc écrire $2λ = x_2/(x_1-2)$.</p><p>La troisième équation devient $x_2^2 = x_1(x_1-2)$. Dans la première : $2x_1^2 - 6x_1 = 0$, donc $x_1 = 0$ ou $x_1 = 3$.</p>`, "Avant de diviser par $x_1 - 2$, montre qu’il ne peut pas être nul.", 12);
calc("s13", XS + "Ch. 1, substitution, ex. 13" + XO, "sub lin", 8, `Résoudre le système en $(x ; y ; z)$ :$$sys(5x + 4y + 10z = 20; x + 2y + 2z = 4; 4x + 4y + z = 4)$$`, [["", [["x", "4/7"], ["y", 0], ["z", "12/7"]], `$x = 4 - 2y - 2z$. Première : $20 - 10y - 10z + 4y + 10z = 20$, donc $-6y = 0$. Troisième : $16 - 8z + z = 4$, donc $z = 12/7$, puis $x = 4 - 24/7 = 4/7$.`]], "Isole la variable dont le coefficient est 1.");
calc("s14", XS + "Ch. 1, substitution, ex. 14" + XO, "sub mod", 5, `Résoudre le système en $(x ; z)$ :$$sys(x - 2y + 1 = 0; z = 3x + 5y^2)$$`, [["Donne $x$ et $z$ en fonction de $y$.", [["x =", "2y-1"], ["z =", "5y^2+6y-3"]], `$y$ n’est pas une inconnue : on le garde comme paramètre. $z = 3(2y-1) + 5y^2 = 5y^2 + 6y - 3$.`]], "« En $(x ; z)$ » : les autres lettres sont des paramètres. Lis toujours cette parenthèse.");
ex1(15, "x ; y", "sys(x + y = 7; log(x) + log(y) = 1)", [[5,2],[2,5]], ["x","y"], `Conditions : $x > 0$, $y > 0$. $log(x y) = log(10)$, donc $x y = 10$ : $x^2 - 7x + 10 = 0$, $x = 5$ ou $x = 2$. Les deux respectent les conditions.`, "Écris 1 comme $log(10)$, puis supprime les log.");
ex1(16, "x ; y", "sys(y - log_3(x+2) = 1; y = log_3(x) + log_3(x+4))", [[2,"1+log_3(4)"]], ["x","y"], `Conditions : $x > 0$. $log_3(3(x+2)) = log_3(x(x+4))$ donne $x^2 + x - 6 = 0$ : $x = 2$ ou $x = -3$ (<b>rejeté</b>). $y = log_3(12) = 1 + log_3(4) ≈ 2,26$.`, "Résous, puis confronte chaque solution aux conditions d’existence.", 8);
calc("s17", XS + "Ch. 1, substitution, ex. 17" + XO, "sub log mod", 9, `Soit le système de 2 équations à 2 variables $x$, $y$ et un paramètre réel $α$ :$$sys(e^x = α e^(3y); x + y = α)$$`, [["Résolvez ce système en fonction de α.", [["x =", "(ln(α)+3α)/4"], ["y =", "(α-ln(α))/4"]], `$x = ln(α) + 3y$. Dans la seconde : $ln(α) + 4y = α$, donc $y = (α - ln(α))/4$ et $x = α - y = (ln(α) + 3α)/4$.`], ["Pour quelles valeurs de α est-il compatible ? α doit être strictement supérieur à…", [["α >", 0]], `Une exponentielle est toujours strictement positive : $α = e^x / e^(3y) > 0$.`]], "Une exponentielle ne vaut jamais 0 et n’est jamais négative : la condition sur le paramètre vient de là.");
ex1(18, "x ; y", "sys(3 * 2^x - 4 log_2(y) = 25; 5 * 2^x + 3 log_2(y) = 3)", [["log_2(3)","1/16"]], ["x","y"], `Pose $U = 2^x$ et $V = log_2(y)$ : $3U - 4V = 25$ et $5U + 3V = 3$ donnent $U = 3$, $V = -4$. Donc $x = log_2(3) ≈ 1,58$ et $y = 2^(-4) = 1/16$.`, "Même bloc répété : pose U et V. Et n’oublie pas de revenir à $x$ et $y$.", 9);
ex1(19, "x ; y", "sys(ln(2x-3) + ln(y) = 2 ln(5); x - y = 4)", [["13/2","5/2"]], ["x","y"], `Conditions : $x > 3/2$, $y > 0$. $(2x-3) y = 25$ avec $x = 4 + y$ : $2y^2 + 5y - 25 = 0$, $Δ = 225$ : $y = 5/2$ ou $y = -5$ (<b>rejeté</b>).`, "$2 ln(5) = ln(25)$ : fais rentrer le coefficient dans le logarithme.", 8);
ex1(20, "x ; y", "sys(log_16(2^x - 7) + log_4(y^(1/2)) = log_16(8); 2^x = y)", [[3,8]], ["x","y"], `Conditions : $2^x > 7$. $log_4(y^(1/2)) = 1/2 * (ln(y))/(ln(4)) = (ln(y))/(ln(16)) = log_16(y)$. Donc $(y-7) y = 8$ : $y^2 - 7y - 8 = 0$, $y = 8$ ou $y = -1$ (rejeté). $2^x = 8$ donne $x = 3$.`, "Bases différentes : change de base d’abord ($16 = 4^2$).", 10);

/* ---------- SYLLABUS DE TP, SYSTÈMES LINÉAIRES ---------- */
const XL = n => XS + "Ch. 1, systèmes linéaires, ex. " + n + XO;
calc("l0", XS + "Ch. 1, exercices résolus" + XO, "lin", 10, `Résoudre par combinaison linéaire :`, [["$$sys(4x - 3y = 1; 2x + 9y = 4)$$", [["x", "1/2"], ["y", "1/3"]], `$3E_1 + E_2$ : $14x = 7$, donc $x = 1/2$ et $y = 1/3$.`], ["$$sys(x + 2y + 2z = 12; x + 3y - z = 1; 2x + 3y - z = 3)$$", [["x", 2], ["y", 1], ["z", 4]], `$E_2 - E_1$ : $y - 3z = -11$. $E_3 - 2E_1$ : $-y - 5z = -21$. Somme : $-8z = -32$, $z = 4$, $y = 1$, $x = 2$.`]], "Élimine une variable à la fois, toujours avec la même équation de base.");
calc("l1", XL(1), "lin", 6, `Résoudre :$$sys(x + 2y + 3z = 14; 2x - y + z = 3; 3x + 2y - 4z = -5)$$`, [["", [["x", 1], ["y", 2], ["z", 3]], `$E_2 - 2E_1$ : $-5y - 5z = -25$. $E_3 - 3E_1$ : $-4y - 13z = -47$. De la première, $y = 5 - z$ ; alors $-9z = -27$, $z = 3$.`]], "Simplifie dès que possible : $-5y - 5z = -25$ devient $y + z = 5$.");
qcm("l2", XL(2), "lin", `Que peut-on dire de ce système ?$$sys(x + 2y + z = 3; 2x + 3y + 4z = 5; 4x + 7y + 6z = 9)$$`, ["Il a une solution unique","Il est impossible","Il est indéterminé, avec une variable libre","Il est indéterminé, avec deux variables libres"], 1, `$E_2 - 2E_1$ : $-y + 2z = -1$. $E_3 - 4E_1$ : $-y + 2z = -3$. Mêmes coefficients, constantes différentes : <b>impossible</b>.`, ["Les deux dernières équations se contredisent.","Bonne réponse : S = ∅.","Il faudrait des constantes identiques.","Il faudrait trois équations proportionnelles."], "Mêmes coefficients et constantes différentes : impossible. Mêmes constantes : indéterminé.");
calc("l3", XL(3), "lin", 10, `Résoudre :$$sys(x - y + 2z - t = -2; 2x + y + z = 4; -3x - z + 2t = 5; x + y + t = 8)$$`, [["", [["x", 3], ["y", -2], ["z", 0], ["t", 7]], `Élimine $x$ : $3y - 3z + 2t = 8$ ; $-3y + 5z - t = -1$ ; $2y - 2z + 2t = 10$. Élimine $y$ : $2z + t = 7$ et $2t = 14$. Donc $t = 7$, $z = 0$, $y = -2$, $x = 3$.`]], "Gauss-Jordan : une colonne à la fois, et on ne touche plus aux lignes déjà traitées.");
calc("l4", XL(4), "lin mod", 10, `Résoudre, en exprimant $x$ et $y$ en fonction de $z$ et $t$ :$$sys(x + 2y - z + 3t = 0; 2x + y + z - t = 0; 4x + 5y - z + 5t = 0; 5x + 4y + z + t = 0)$$`, [["", [["x =", "(5t-3z)/3"], ["y =", "(3z-7t)/3"]], `$E_3 = 2E_1 + E_2$ et $E_4 = E_1 + 2E_2$ : il ne reste que 2 équations utiles. Elles donnent $x = (5t - 3z)/3$ et $y = (3z - 7t)/3$.`]], "Homogène : il a toujours la solution nulle. Ici il y en a une infinité, car deux équations sont inutiles.");
calc("l5", XL(5), "lin", 8, `Résoudre, en exprimant $x$ et $y$ en fonction de $z$ :$$sys(x + 2y - z = 4; x + 3y = 7 - z; 2x - 4z = 5 - 3y; 2x + 1 = 8z - y)$$`, [["", [["x =", "5z-2"], ["y =", "3-2z"]], `$E_2 - E_1$ : $y + 2z = 3$, donc $y = 3 - 2z$ et $x = 4 + z - 2y = 5z - 2$. Les deux autres équations sont alors toujours vraies.`]], "Range d’abord les variables à gauche, dans le même ordre.");
calc("l6", XL(6), "lin mod", 6, `Exprimer $x$ et $y$ en fonction de $z$ :$$sys(x + y + 2z = 3; 2x + y - z - 4 = 0)$$`, [["", [["x =", "3z+1"], ["y =", "2-5z"]], `$E_2 - E_1$ : $x - 3z = 1$. Puis $y = 3 - 2z - x = 2 - 5z$.`]], "Déterminant des coefficients de $x$ et $y$ : $1*1 - 1*2 = -1 != 0$. Donc c’est possible.");
calc("l7", XL(7), "lin mod", 6, `Dans le système suivant, peut-on exprimer $y_1$ et $y_2$ en fonction de $x$ ?$$sys(2y_1 + 3y_2 + x = 5; 4y_1 + 6y_2 - x = 0)$$`, [["Réponds 1 pour oui, 0 pour non, puis donne la valeur de $x$.", [["Oui ou non", 0], ["x", "10/3"]], `$E_2 - 2E_1$ : $-3x = -10$, donc $x = 10/3$. $x$ est fixé : il ne peut pas être une variable libre. <b>Non</b>. Le système n’est pas impossible pour autant : il a une infinité de solutions, avec $2y_1 + 3y_2 = 5/3$.`]], "« On ne peut pas exprimer » ne veut pas dire « impossible ». Ce sont deux questions différentes.");
calc("l8", XL(8), "lin mod", 10, `Soit le système de 3 équations à 6 variables $r, s, t, u, v, w$ :$$sys(2r + 2s - 2t + u - 2v = 0; -r + s - 5t - 2u + 3v - w = 0; 3r + s + 3t + u - v = 0)$$`, [["Calcule les deux déterminants qui répondent aux questions : a) peut-on définir $r, s, t$ en fonction de $u, v, w$ ? b) peut-on définir $u, v, w$ en fonction de $r, s, t$ ?", [["Déterminant de r, s, t", 0], ["Déterminant de u, v, w", 1]], `a) $vmat(2,2,-2;-1,1,-5;3,1,3) = 16 - 24 + 8 = 0$ : <b>non</b>.<br>b) $vmat(1,-2,0;-2,3,-1;1,-1,0) = 1 != 0$ : <b>oui</b>.`]], "Endogènes possibles ⇔ déterminant de <b>leurs</b> coefficients non nul. Même idée que l’exercice 4 de l’interro.");
calc("l9", XL(9), "lin", 8, `Résoudre, en exprimant $x$ et $z$ en fonction de $y$ :$$sys(6x + 10y + 15z = 30; 4x + 3y + 6z = 12; -8x + 5y = 0)$$`, [["", [["x =", "5y/8"], ["z =", "2-11y/12"]], `$x = 5/8 y$. Première : $15/4 y + 10y + 15z = 30$, donc $z = 2 - 11/12 y$. La deuxième est alors toujours vraie. Les trois plans se coupent selon une <b>droite</b>.`]], "Une variable libre : droite. Deux variables libres : plan.");
calc("l10", XL(10), "equ lin", 5, `Sur le graphe, la droite $d_3$ en pointillés a pour équation $x - 4y + 2 = 0$.`, [["a) Laquelle des 4 droites a pour équation $y = x/2 + 1/2$ ? b) Coordonnées du point commun à $d_2$, $d_3$ et $d_4$ ?", [["Numéro de la droite", 4], ["x du point", 0], ["y du point", 0.5]], `$d_3$ a une pente de $1/4$. La droite cherchée a une pente de $1/2$, plus raide, et passe par le même point : <b>d₄</b>. Intersection : $x/2 + 1/2 = x/4 + 1/2$ donne $x = 0$, $y = 1/2$.`]], "Compare les pentes, puis vérifie un point.", { qfig:{ xy:1, x:[-3.2,5.2], y:[-2.6,3.6], xl:"x", yl:"", noTick:1, noY:1, items:[["l","M","d₁",[[-3,-2.2],[4.4,.25]]],["l","D","d₂",[[-3,.05],[4.4,1.16]]],["l","O2","d₃",[[-3,-.25],[4.4,1.6]]],["l","G","d₄",[[-3,-1],[4.4,2.7]]],["p",0,.5,""]] } });
calc("l11", XL(11), "lin equ", 8, `Trois droites : $d_1 : x - 5y + 3 = 0$, $d_2 : x + y = 10$, $d_3 : x = 2y$. Elles délimitent un triangle. Trouvez les coordonnées de ses 3 sommets.`, [["", [["Sommets", { set:[["20/3","10/3"],[2,1],["47/6","13/6"]], n:["x","y"] }]], `$d_2$ et $d_3$ : $3y = 10$. $d_1$ et $d_3$ : $-3y + 3 = 0$. $d_1$ et $d_2$ : $6y = 13$.`, [{ xy:1, t:"Le triangle", x:[-1,11], y:[-1,10.5], xl:"x", yl:"y", grid:[2,2], items:[["a","f1",[[2,1],[6.667,3.333],[7.833,2.167]]],["l","D","d₁",[[-.8,.44],[10.5,2.7]]],["l","O","d₂",[[-.3,10.3],[10.6,-.6]]],["l","G","d₃",[[-.8,-.4],[9.6,4.8]]],["p",2,1,""],["p",6.667,3.333,""],["p",7.833,2.167,""]] }]]], "Trois droites, trois systèmes de deux équations.");

/* ---------- REMÉDIATION ---------- */
calc("r0a", XR + "0.4.1, calcul dans les réels, n° 1 à 9" + XO, "pre", 10, `Calculer. Donne des fractions simplifiées.`, [["Pour $x = -2/3$ : $2x^2 + 4$ ; $(2x)^2 + 4$ ; $(2x+4)^2/3$ ; $2((x+4)/3)^2$", [["n° 1", "44/9"], ["n° 2", "52/9"], ["n° 3", "64/27"], ["n° 4", "200/81"]], `$2 * 4/9 + 4 = 44/9$ ; $16/9 + 4 = 52/9$ ; $(8/3)^2 / 3 = 64/27$ ; $2 (10/9)^2 = 200/81$.`], ["$(1/(root(7)(9^49)))^(1/7)$ ; $(125^(2/3) * 25^(3/2))/(5^2)$ ; $(5^3)/4 + 10/5$", [["n° 5", "1/9"], ["n° 6", 125], ["n° 7", "133/4"]], `$(9^(-7))^(1/7) = 1/9$ ; $(5^2 * 5^3)/(5^2) = 125$ ; $125/4 + 2 = 133/4$.`], ["Trouve $x$ : $1/(2^3) = 2^x$ ; $root(3)(2^2) * 2^5 = 2^x$", [["n° 8", -3], ["n° 9", "17/3"]], `$2^(-3)$ ; $2^(2/3 + 5) = 2^(17/3)$.`]], "$(2x)^2 = 4x^2$, ce n’est pas $2x^2$. Écris toutes les racines comme des puissances.");
calc("r0b", XR + "0.4.1, simplifications, n° 10 à 15" + XO, "pre", 8, `Simplifier (avec $a > 0$).`, [["$(a^(1/2))/(root(3)(a^2)) * 1/(a^(-5/2))$ ; $(a^(-1) + b^(-1))^(-1)$ ; $(a^3)^2$ ; $a^((3^2))$", [["n° 10", "a^(7/3)"], ["n° 12", "ab/(a+b)"], ["n° 13", "a^6"], ["n° 14", "a^9"]], `$a^(1/2 - 2/3 + 5/2) = a^(7/3)$ ; $1/(1/a + 1/b) = (a b)/(a + b)$ ; $a^(3*2) = a^6$ ; $a^9$.`], ["$sqrt(x^2)$ si $x < 0$ ; $(-a^2 - sqrt(7) b)(a^2 - sqrt(7) b)$", [["n° 11 : écris le résultat pour x = − 5", 5], ["n° 15", "7b^2-a^4"]], `$sqrt(x^2) = |x|$, donc $-x$ quand $x$ est négatif. Le n° 15 : $-(a^2 + sqrt(7) b)(a^2 - sqrt(7) b) = 7b^2 - a^4$.`]], "$sqrt(x^2) = |x|$, pas $x$. Et $(a^3)^2 != a^(3^2)$.");
calc("r0c", XR + "0.4.3, équations, n° 1 à 9" + XO, "pre equ", 15, `Résoudre dans ℝ :`, [["$(3x)/(x-2) = 1 + 6/(x-2)$", [["Solutions", { set:[], n:["x"] }]], `$3x = x - 2 + 6$ donne $x = 2$, interdit par la condition $x != 2$ : <b>aucune solution</b>.`], ["$6(2y+3) - 3(y-5) = 0$ ; $(5x+2)/(10x-3) = (x-8)/(2x+3)$", [["y", "-11/3"], ["x", "3/17"]], `$9y + 33 = 0$ ; $10x^2 + 19x + 6 = 10x^2 - 83x + 24$ donne $102x = 18$.`], ["$4x^2 + x = 14$", [["Solutions", { set:[["7/4"],[-2]], n:["x"] }]], `$Δ = 1 + 224 = 225$ : $(-1 +- 15)/8$.`], ["$x^2 = 3 + 6x$", [["Solutions", { set:[["3+2sqrt(3)"],["3-2sqrt(3)"]], n:["x"] }]], `$Δ = 36 + 12 = 48$ : $(6 +- 4 sqrt(3))/2$.`], ["$x^(4/3) = 2x$", [["Solutions", { set:[[8],[0]], n:["x"] }]], `$x (x^(1/3) - 2) = 0$ : $x = 0$ ou $x = 2^3$. Diviser par $x$ ferait perdre 0.`], ["$4^(x-2) = 5$ ; $log_2(x) = -1$", [["n° 7", "2+ln(5)/ln(4)"], ["n° 8", 0.5]], `$x - 2 = log_4(5) ≈ 1,16$ ; $x = 2^(-1)$.`], ["$(log(x))^2 - 5 log(x) - 6 = 0$", [["Solutions", { set:[["1/10"],[1000000]], n:["x"] }]], `$V = log(x)$ : $V^2 - 5V - 6 = 0$, $V = 6$ ou $V = -1$. Donc $x = 10^6$ ou $x = 1/10$.`]], "Ne divise jamais par une expression qui peut être nulle : mets-la en évidence.");
calc("r0d", XR + "0.4.5, systèmes 2 × 2" + XO, "pre lin", 10, `Résoudre :`, [["$$sys(2x + 5y - 1 = 0; 3x - y = 2)$$", [["x", "11/17"], ["y", "-1/17"]], `$y = 3x - 2$, puis $17x = 11$.`], ["$$sys(12x + 3y - 7 = 0; 5y + 20x = 125)$$", [["Solutions", st2([])]], `$4x + y = 7/3$ et $4x + y = 25$ : droites parallèles, <b>aucune solution</b>.`], ["$$sys(12x + 3y - 7 = 0; 5y - 20x = 125)$$", [["x", "-17/6"], ["y", "41/3"]], `$y = 25 + 4x$, puis $24x = -68$.`], ["Le 4e système, $120x + 30y = 270$ et $y + 4x - 9 = 0$, a une infinité de solutions. Donne $y$ en fonction de $x$.", [["y =", "9-4x"]], `Les deux équations décrivent la même droite.`], ["Intersection de $y = x + 5$ et $y = -2x + 10$ ?", [["x", "5/3"], ["y", "20/3"]], `$3x = 5$.`]], "Ramène chaque équation à la même forme : tu vois tout de suite si les droites sont parallèles ou confondues.");
calc("r1", XR + "1.1, ex. 1 à 3" + XO, "log", 10, `Calculer.`, [["Sans calculatrice : $log_2(8)$ ; $log_4(2)$ ; $log_(1/2)(4)$ ; $log_4(8)$ ; $log_8(4)$", [["log₂(8)", 3], ["log₄(2)", "1/2"], ["log½(4)", -2], ["log₄(8)", "3/2"], ["log₈(4)", "2/3"]], `Demande-toi chaque fois : quel exposant ? $4^(1/2) = 2$ ; $(1/2)^(-2) = 4$ ; $4^(3/2) = 8$ ; $8^(2/3) = 4$.`], ["Sans calculatrice : $5^(ln(1))$ ; $2^(log(1000))$ ; $4^(log_5(0,2))$ ; $10^(log(55))$ ; $3^(log_3(7))$", [["1)", 1], ["2)", 8], ["3)", "1/4"], ["4)", 55], ["5)", 7]], `$5^0 = 1$ ; $2^3 = 8$ ; $4^(-1)$ ; puis $b^(log_b(x)) = x$.`], ["Avec la calculatrice : $log_25(0,6)$ ; $log_7(12)$ ; $log_(1/4)(20)$", [["1)", -0.1587], ["2)", 1.277], ["3)", -2.161]], `$log_a(r) = (ln(r))/(ln(a))$.`]], "Base entre 0 et 1 et nombre supérieur à 1 : le logarithme est négatif.");
calc("r2", XR + "1.1, ex. 4" + XO, "log equ", 9, `Résoudre dans ℝ :`, [["$3^(x-1) = 1/3$ ; $5^(x-1) = 10$", [["1)", 0], ["2)", "1+1/log(5)"]], `$x - 1 = -1$ ; $x = 1 + log_5(10) = 1 + 1/(log(5)) ≈ 2,43$.`], ["$4^(x^2-1) = 64$", [["Solutions", { set:[[2],[-2]], n:["x"] }]], `$x^2 - 1 = 3$.`], ["$3^(x^2-1) = 15$", [["Solutions", { set:[["sqrt(1+log_3(15))"],["-sqrt(1+log_3(15))"]], n:["x"] }]], `$x^2 = 1 + log_3(15) ≈ 3,465$, donc $x ≈ +-1,861$.`], ["$10^(x-1) = -1$", [["Solutions", { set:[], n:["x"] }]], `Une exponentielle n’est jamais négative.`]], "Cherche d’abord si le second membre est une puissance de la base.");
calc("r3", XR + "1.1, ex. 5 et 6" + XO, "log equ", 9, `Résoudre dans ℝ :`, [["$log_2(x) = -1$ ; $log_(1/2)(x) = -5$ ; $log_3(x+5) = 1$ ; $log_2(1-x) = 16$ ; $log_5(5-5x) = 5$", [["1)", "1/2"], ["2)", 32], ["3)", -2], ["4)", "1-2^16"], ["5)", -624]], `$x = 2^(-1)$ ; $x = (1/2)^(-5)$ ; $x + 5 = 3$ ; $1 - x = 2^16$ ; $5 - 5x = 3125$. Chaque fois, l’argument du log est bien positif.`], ["Si $log_2(x) = 10$, que vaut $log_4(x)$ ? Que vaut $x$ ?", [["log₄(x)", 5], ["x", 1024]], `Base au carré : on divise par 2. $x = 2^10$.`]], "$log_b(x) = c$ se lit $x = b^c$. Un x négatif est permis, c’est l’argument du log qui doit être positif.");
calc("r4", XR + "1.1, ex. 7|Réponse officielle, sauf l’équation 2 : la réponse du syllabus est fausse, lis la correction", "log equ", 10, `Résoudre dans ℝ :`, [["$log_7(2-x) + log_7(x+4) = log_7(5)$", [["Solutions", { set:[[-3],[1]], n:["x"] }]], `Conditions : $-4 < x < 2$. $(2-x)(x+4) = 5$ donne $x^2 + 2x - 3 = 0$.`], ["$log_2(x+1) - log_2(x-1) = 1$", [["Solutions", { set:[[3]], n:["x"] }]], `<p>Condition : $x > 1$. $(x+1)/(x-1) = 2$ donne $x + 1 = 2x - 2$, donc <b>x = 3</b>. Vérification : $log_2(4) - log_2(2) = 2 - 1 = 1$.</p><p class="note">Le syllabus de remédiation répond « Pas de solution ». C’est une erreur : 3 respecte la condition et vérifie l’équation.</p>`], ["$log_3((x-9)^3) = 0$ ; $log_2((x-4)^5) = 10$", [["3)", 10], ["5)", 8]], `$3 log_3(x-9) = 0$, donc $x - 9 = 1$ ; $5 log_2(x-4) = 10$, donc $x - 4 = 4$.`], ["$log_2(x^2) = 4$", [["Solutions", { set:[[4],[-4]], n:["x"] }]], `$x^2 = 16$. Écrire $2 log_2(x) = 4$ ferait perdre la solution − 4.`]], "$log(x^2) = 2 log(x)$ n’est vrai que si $x > 0$.");
calc("r5", XR + "1.2, ex. 1 à 3" + XO, "sub", 12, `Résoudre :`, [["En $(x ; y)$ : $x^2 = 4$ et $y^2 - y = 0$", [["Solutions", st2([[-2,0],[-2,1],[2,0],[2,1]])]], `Deux valeurs de $x$, deux valeurs de $y$ : 4 couples.`], ["En $(y_1 ; x_1 ; x_2)$ :$$sys((x_1-1)^2 + x_2^2 = 4; y_1^2 - 1 = 0; x_2 - 2y_1 = 0)$$", [["Solutions", { set:[[1,1,2],[-1,1,-2]], n:["y₁","x₁","x₂"] }]], `$y_1 = +-1$, $x_2 = 2y_1$, puis $(x_1-1)^2 = 0$.`], ["En $(x_1 ; x_2 ; λ)$ :$$sys((x_1-1)^2 + x_2^2 - 25 = 0; 8 - 2λ(x_1-1) = 0; 6 - 2λ x_2 = 0)$$", [["Solutions", { set:[[5,3,1],[-3,-3,-1]], n:["x₁","x₂","λ"] }]], `$x_1 - 1 = 4/λ$, $x_2 = 3/λ$, donc $25/λ^2 = 25$.`]], "Donne les solutions dans l’ordre demandé par l’énoncé.");
calc("r6", XR + "1.2, ex. 4 à 6" + XO, "sub mod", 12, `Résoudre :`, [["Exprimer $y_1$ et $y_2$ en fonction de $a = x_1$, $b = x_2$, $c = x_3$ :$$sys(y_1 - β x_1 x_2 = 0; y_2 - 3y_1 - α x_3^2 = 0)$$", [["y₁ =", "βab"], ["y₂ =", "3βab+αc^2"]], `$y_1 = β x_1 x_2$ puis $y_2 = 3 β x_1 x_2 + α x_3^2$. (Tape a, b, c pour $x_1$, $x_2$, $x_3$.)`], ["En $(p ; q_p ; q ; p_q)$ :$$sys(p_q^2 = 4q_p; q = 3/4 p; q_p - p_q = 0; q + p = 7/4)$$", [["Solutions", { set:[[1,0,"3/4",0],[1,4,"3/4",4]], n:["p","qp","q","pq"] }]], `$7/4 p = 7/4$, donc $p = 1$, $q = 3/4$. Et $p_q^2 = 4p_q$ : $p_q = 0$ ou $4$.`], ["Exprimer $x$, $y$, $z$ en fonction de $t$ :$$sys(x + 2y - t = 4; 2x + z + t + 3 = 0; x + y + 2z - 1 = 0)$$", [["x =", "(-10-3t)/7"], ["y =", "(19+5t)/7"], ["z =", "(-1-t)/7"]], `$z = -3 - t - 2x$ et $y = (4 + t - x)/2$, reportés dans la troisième équation.`]], "$p^2 = 4p$ : ne divise pas par $p$, tu perdrais la solution 0.");
calc("r7", XR + "1.3, ex. 1 à 4" + XO, "log sub", 14, `Résoudre dans $ℝ^2$ :`, [["$$sys(x^2 + y^2 = 29; log(x) + log(y) = 1)$$", [["Solutions", st2([[2,5],[5,2]])]], `$x y = 10$ avec $x, y > 0$. $(x+y)^2 = 29 + 20 = 49$, donc $x + y = 7$.`], ["$$sys(log_3(4/x + 3/y) = 2; 3/x - 1/y = 23)$$", [["x", "1/6"], ["y", "-1/5"]], `Pose $a = 1/x$, $b = 1/y$ : $4a + 3b = 9$ et $3a - b = 23$, donc $a = 6$, $b = -5$.`], ["$$sys(log_2(4/x + 3/y) = 3; 5/x - 1/y = 29)$$", [["x", "1/5"], ["y", "-1/4"]], `$4a + 3b = 8$ et $5a - b = 29$, donc $a = 5$, $b = -4$.`], ["$$sys(log_x(y-3) = 2; 4^x = (2^y)/8)$$", [["x", 2], ["y", 7]], `$y - 3 = x^2$ et $2x = y - 3$, donc $x^2 = 2x$. $x = 0$ est interdit (base) : $x = 2$, $y = 7$.`]], "Une base de logarithme doit être positive et différente de 1.");
calc("r8", XR + "1.3, ex. 5 à 8" + XO, "log sub mod", 14, `Résoudre dans $ℝ^2$ :`, [["$$sys(log_x(y-2) = 2; 8^x = (2^y)/4)$$", [["x", 3], ["y", 11]], `$y - 2 = x^2$ et $3x = y - 2$, donc $x = 3$.`], ["$$sys(log_2(y) = β + log_2(x); x - y = 4)$$", [["x =", "4/(1-2^β)"], ["y =", "4*2^β/(1-2^β)"]], `$y = 2^β x$, puis $x (1 - 2^β) = 4$. Il faut $x > 0$, donc $β < 0$.`], ["$$sys(log_3(x) = λ + log_3(y); x - y = 5)$$", [["x =", "5*3^λ/(3^λ-1)"], ["y =", "5/(3^λ-1)"]], `$x = 3^λ y$, puis $y (3^λ - 1) = 5$. Il faut $λ > 0$.`], ["$$sys(3 * 2^x + 2 log_3(y) = 11; 5 * 2^x - 3 log_3(y) = 31)$$", [["x", "log_2(5)"], ["y", "1/9"]], `$U = 5$, $V = -2$.`]], "$β + log_2(x) = log_2(2^β x)$ : une constante ajoutée devient un facteur.");
calc("r9", XR + "1.4, ex. 1 à 6" + XO, "lin mod", 15, `Résoudre par Gauss-Jordan :`, [["En $(x ; y)$, avec $α, β > 0$ :$$sys(x - α y = β; β x + α β y = α)$$", [["x =", "(β^2+α)/(2β)"], ["y =", "(α-β^2)/(2αβ)"]], `$E_2 + β E_1$ : $2β x = α + β^2$. Puis $y = (x - β)/α$.`], ["$$sys(x - 3z = -2; y + 3z = 7; -y = 2)$$", [["x", 7], ["y", -2], ["z", 3]], `$y = -2$, $z = 3$, $x = 7$. L’exercice 4, avec $x - y = 9$ à la place de $-y = 2$, a la même solution.`], ["Exprimer $x$, $y$ et $t$ en fonction de $z$ :$$sys(2y + x - t = 4; t + 3 = -2x - z; x + y + 2z - 1 = 0)$$", [["x =", "3z-1"], ["y =", "2-5z"], ["t =", "-7z-1"]], `$E_1 + E_2$ : $3x + 2y = 1 - z$. Avec $y = 1 - x - 2z$ : $x = 3z - 1$.`], ["$x - 3z = -2$, $y - 3z = 7$, et une troisième équation. Quelle valeur de $k$ rend compatible $x - y = k$ ?", [["k", -9]], `$x - y = (3z-2) - (3z+7) = -9$. Avec $x - y = 9$ (exercice 5), le système est <b>impossible</b>. Avec $x + y - 6z = 5$ (exercice 6), il est <b>indéterminé</b> : $x = 3z - 2$, $y = 3z + 7$.`]], "Une ligne $0 = 5$ : impossible. Une ligne $0 = 0$ : une équation inutile, donc une variable libre de plus.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Hausse puis baisse", "var",
 `Un prix augmente de 20 %, puis baisse de 20 %. Quel est l’effet global ?`,
 ["Aucun changement","Une baisse de 2 %","Une baisse de 4 %","Une hausse de 4 %","Une baisse de 20 %"], 2,
 `$1,2 * 0,8 = 0,96$ : <b>− 4 %</b>. La baisse porte sur un prix plus élevé que la hausse.`,
 ["On n’additionne pas les pourcentages.","Rien ne donne ce résultat.","Bonne réponse.","Le produit est inférieur à 1.","Il faut tenir compte de la hausse."],
 "+ x % puis − x % : toujours une perte, de $x^2$ (ici $0,2^2 = 0,04$).");
calc("p2", "P|Taux moyen sur 3 ans", "var", 7,
 `Le chiffre d’affaires d’une entreprise varie de + 10 %, + 5 %, puis − 8 %.`,
 [["Variation globale et variation annuelle moyenne ?", [["Globale (%)", 6.26], ["Moyenne (%)", 2.04]], `$1,1 * 1,05 * 0,92 = 1,0626$ : <b>+ 6,26 %</b>. $root(3)(1,0626) = 1,0204$ : <b>+ 2,04 %</b> par an.`]],
 "La moyenne arithmétique (2,33 %) est toujours un peu trop grande.");
qcm("p3", "P|Revenir au point de départ", "var",
 `Un loyer a augmenté de 25 %. De combien doit-il baisser pour retrouver son niveau de départ ?`,
 ["De 20 %","De 22,5 %","De 25 %","De 30 %","De 75 %"], 0,
 `$1/(1,25) = 0,8$ : il faut une baisse de <b>20 %</b>.`,
 ["Bonne réponse.","Aucun calcul n’y mène.","Donnerait $1,25 * 0,75 = 0,9375$.","Trop fort.","Confusion entre ce qui reste et ce qui part."],
 "Annuler une hausse : divise par le coefficient, ne soustrais pas le même pourcentage.");
qcm("p4", "P|Propriétés des logarithmes", "log",
 `Pour tous réels $a$ et $b$ strictement positifs, laquelle est <b>FAUSSE</b> ?`,
 ["$ln(a * b) = ln(a) + ln(b)$","$ln(a + b) = ln(a) * ln(b)$","$ln(a / b) = ln(a) - ln(b)$","$ln(a^b) = b * ln(a)$","$e^(ln(a)) = a$"], 1,
 `Le logarithme transforme un <b>produit</b> en somme. Il n’existe aucune formule pour $ln(a + b)$.`,
 ["Vraie.","Bonne réponse : test avec $a = b = 1$, $ln(2) != 0$.","Vraie.","Vraie.","Vraie : fonctions réciproques."],
 "Dans le doute, teste avec des nombres simples (1, 2, e).");
calc("p5", "P|Temps de doublement", "log var", 5,
 `Une population croît de 3 % par an.`,
 [["Après combien d’années aura-t-elle doublé ? Triplé ?", [["Doublé", 23.45], ["Triplé", 37.17]], `$(ln(2))/(ln(1,03)) = 23,45$ ; $(ln(3))/(ln(1,03)) = 37,17$.`]],
 "Durée pour multiplier par m : $(ln(m))/(ln(1+t))$. Le point de départ ne compte pas.");
calc("p6", "P|Changer de base", "log", 5,
 `On sait que $log_k(z) = 12$.`,
 [["Que valent $log_(k^3)(z)$, $log_(sqrt(k))(z)$ et $log_k(z^2)$ ?", [["Base k³", 4], ["Base √k", 24], ["log_k(z²)", 24]], `Base $k^n$ : on divise par $n$. $12/3 = 4$ ; $12/(1/2) = 24$. Pour $z^2$ : on multiplie par 2, soit $24$.`]],
 "Exposant sur la base : il divise. Exposant sur le nombre : il multiplie.");
qcm("p7", "P|Conditions d’existence", "log equ",
 `Pour quelles valeurs de $x$ l’expression $log(x - 2) + log(5 - x)$ existe-t-elle ?`,
 ["$x > 2$","$x < 5$","$x > 5$","$2 < x < 5$","$2 <= x <= 5$"], 3,
 `Il faut $x - 2 > 0$ <b>et</b> $5 - x > 0$, donc $2 < x < 5$.`,
 ["Il manque la seconde condition.","Il manque la première.","$5 - x$ serait négatif.","Bonne réponse.","$log(0)$ n’existe pas : inégalités strictes."],
 "Chaque logarithme impose sa condition. On garde ce qui les vérifie toutes.");
qcm("p8", "P|Équations équivalentes", "equ",
 `Laquelle de ces opérations donne <b>toujours</b> une équation équivalente ?`,
 ["Multiplier les deux membres par $x$","Élever les deux membres au carré","Diviser les deux membres par $x - 1$","Multiplier les deux membres par $x^2$","Multiplier les deux membres par $x^2 + 1$"], 4,
 `$x^2 + 1$ n’est jamais nul. Multiplier par un nombre <b>non nul</b> conserve les solutions.`,
 ["Ajoute la solution 0.","Peut ajouter des solutions : $x = -1$ devient $x^2 = 1$.","Perd la solution 1.","Ajoute la solution 0.","Bonne réponse."],
 "Avant de multiplier ou de diviser, demande-toi si l’expression peut valoir 0.");
calc("p9", "P|Équation bicarrée", "equ", 6,
 `Résoudre dans ℝ : $x^4 - 5x^2 + 4 = 0$.`,
 [["", [["Solutions", { set:[[-2],[-1],[1],[2]], n:["x"] }]], `$V = x^2$ : $V^2 - 5V + 4 = 0$, $V = 1$ ou $V = 4$. Donc $x = +-1$ ou $x = +-2$.`]],
 "Chaque $V > 0$ donne deux valeurs de $x$.");
calc("p10", "P|Exponentielles à la même base", "log sub", 8,
 `Résoudre le système en $(x ; y)$ :$$sys(2^(x+1) = 4^y; 3^(x+4) = 27^y)$$`,
 [["", [["x", 5], ["y", 3]], `$x + 1 = 2y$ et $x + 4 = 3y$. Différence : $y = 3$, donc $x = 5$. Vérification : $2^6 = 4^3 = 64$ et $3^9 = 27^3$.`]],
 "4 = 2², 8 = 2³, 9 = 3², 27 = 3³ : repère-les au premier coup d’œil.");
qcm("p11", "P|Variables d’un modèle", "mod",
 `Un modèle économique compte 7 variables et 4 équations indépendantes. Combien de variables endogènes peut-il expliquer ?`,
 ["$3$","$4$","$7$","$11$","$28$"], 1,
 `Une équation permet d’expliquer une variable : <b>4</b> endogènes. Les 3 autres sont exogènes.`,
 ["C’est le nombre de variables exogènes.","Bonne réponse.","Il faudrait 7 équations.","On ne les additionne pas.","On ne les multiplie pas."],
 "Autant d’endogènes que d’équations. Le reste est exogène.");
calc("p12", "P|Le modèle keynésien en chiffres", "mod sub", 12,
 `$$sys(Y = C + I + G; C = 50 + 0,8(Y - T); T = 20 + 0,25 Y)$$`,
 [["Avec $I = 100$ et $G = 150$, que valent $Y$, $T$ et $C$ ?", [["Y", 710], ["T", 197.5], ["C", 460]], `$Y = 50 + 0,8Y - 16 - 0,2Y + 250$, donc $0,4Y = 284$ et $Y = 710$. $T = 197,5$ et $C = 50 + 0,8 * 512,5 = 460$. Vérification : $460 + 250 = 710$.`],
  ["Si $G$ augmente d’une unité, de combien varie $Y$ ?", [["ΔY", 2.5]], `$1/(1 - β + β δ) = 1/(0,4) = 2,5$.`]],
 "Remplace $T$, puis $C$, dans la première équation : une seule inconnue reste.");
qcm("p13", "P|Interprétation géométrique", "lin",
 `Un système de 2 équations linéaires à 2 inconnues n’a aucune solution. Les deux droites sont :`,
 ["parallèles et distinctes","perpendiculaires","confondues","sécantes en un point","toutes deux horizontales"], 0,
 `Aucun point commun : même pente, mais ordonnées à l’origine différentes.`,
 ["Bonne réponse.","Elles se coupent : une solution.","Une infinité de solutions.","Une solution unique.","Elles pourraient être confondues, ou le système avoir d’autres pentes."],
 "Sécantes : 1 solution. Parallèles : 0. Confondues : une infinité.");
calc("p14", "P|Comparer deux promotions", "var", 6,
 `Un magasin propose deux promotions sur le même produit.`,
 [["« 2 achetés, le 3e gratuit » et « le 2e à moitié prix ». Quelle est la réduction relative de chacune ?", [["2 + 1 gratuit (%)", 33.33], ["2e à moitié prix (%)", 25]], `Première : tu paies 2 sur 3, réduction $1/3 = 33,33 "%"$. Seconde : tu paies 1,5 sur 2, réduction $0,5/2 = 25 "%"$.`]],
 "Réduction = (valeur totale − prix payé) / valeur <b>totale</b>.");
calc("p15", "P|Système avec paramètre", "lin mod", 8,
 `Soit le système en $(x ; y)$ :$$sys(x + m y = 2; m x + 4y = 4)$$`,
 [["Pour quelles valeurs de $m$ n’a-t-il pas de solution unique ?", [["Valeurs de m", { set:[[2],[-2]], n:["m"] }]], `Déterminant : $4 - m^2 = 0$, donc $m = +-2$.`],
  ["Pour laquelle est-il impossible ? Pour laquelle est-il indéterminé ?", [["Impossible : m =", -2], ["Indéterminé : m =", 2]], `$m = 2$ : la seconde équation est le double de la première, <b>indéterminé</b>. $m = -2$ : $x - 2y = 2$ et $x - 2y = -2$, <b>impossible</b>.`]],
 "Déterminant nul : deux cas possibles. Remplace le paramètre pour trancher.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Nombres et conditions d’existence", [
 ["Les ensembles",0,`<p>$ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ$. Les irrationnels ($π$, $e$, $sqrt(2)$) ont une écriture décimale illimitée non périodique.</p><p>$ℝ_0$ : réels non nuls. $ℝ^+$ : réels positifs ou nuls.</p>`],
 ["Les 3 conditions d’existence",1,`${tb("Expression|Condition","$n/d$|$d != 0$","$sqrt(r)$|$r >= 0$","$log(r)$|$r > 0$")}<p>Écris-les <b>avant</b> de résoudre, vérifie-les <b>après</b>.</p>`] ]);
syn("2. Modèles et variables", [
 ["Endogènes et exogènes",1,`<ul><li><b>Endogènes</b> (expliquées, dépendantes) : celles que le modèle explique.</li><li><b>Exogènes</b> (explicatives, indépendantes) : fixées à l’extérieur du modèle.</li></ul><p>Autant d’endogènes que d’équations. « Exprimer les endogènes en fonction des exogènes » : chaque endogène seule à gauche, uniquement des exogènes à droite.</p>`],
 ["L’exemple du revenu national",0,`$$sys(Y = C + I + G; C = α + β(Y - T); T = γ + δ Y)$$<p>$$Y = (α - β γ)/(1 - β + β δ) + 1/(1 - β + β δ) (I + G)$$</p><p>Si $I$ ou $G$ augmente d’une unité, $Y$ varie de $1/(1 - β + β δ)$.</p>`] ]);
syn("3. Les variations", [
 ["Absolue et relative",1,`${tb("|Absolue|Relative","Formule|$ΔP = P_f - P_i$|$(ΔP)/(P_i)$","Unité|celle de P|aucune","80 → 84 kg|+ 4 kg|+ 5 %")}`],
 ["Variations successives",1,`<p>On <b>multiplie</b> les coefficients : $(1 + t_1)(1 + t_2)…$</p><p>+ 30 % puis − 25 % : $1,3 * 0,75 = 0,975$, soit − 2,5 %.</p>`],
 ["Variation relative moyenne",1,`<p>Le taux qui, appliqué à chaque période, donne le même résultat final :</p>$$1 + x = root(n)((1+t_1)(1+t_2)…(1+t_n))$$`] ]);
syn("4. Logarithmes et exponentielles", [
 ["Le nombre e",0,`$$e = lim_(n→∞) (1 + 1/n)^n = ∑_(n=0)^∞ 1/(n!) = 2,718…$$<p>1 € placé à 100 % avec des intérêts versés en continu devient $e$ euros après un an.</p>`],
 ["Définition du logarithme",1,`<p>$y = log_b(x) ⇔ b^y = x$ : c’est l’<b>exposant à donner à la base</b> pour obtenir $x$.</p><p>$log_b(b) = 1$ ; $log_b(1) = 0$. $log$ : base 10. $ln$ : base $e$.</p>`],
 ["Propriétés",1,`${tb("Logarithmes|Exponentielles","$log_a(b c) = log_a(b) + log_a(c)$|$b^x * b^t = b^(x+t)$","$log_a(b/c) = log_a(b) - log_a(c)$|$(b^x)/(b^t) = b^(x-t)$","$log_a(b^c) = c * log_a(b)$|$(b^x)^t = b^(x t)$","$log_a(b) = (ln(b))/(ln(a))$|$b^(-x) = 1/(b^x)$")}`],
 ["Les graphes",0,`<p>Croissantes si $b > 1$, décroissantes si $0 < b < 1$. Le log passe par (1 ; 0) et n’existe que pour $x > 0$. L’exponentielle passe par (0 ; 1) et est toujours positive.</p>`,[{ xy:1, t:"Deux fonctions réciproques", x:[-2.6,5], y:[-2.6,5], xl:"x", yl:"y", grid:[1,1], items:[["f","G","eˣ",x => Math.exp(x),-2.5,1.55],["f","D","ln(x)",x => Math.log(x),.08,4.8],["l","M2","y = x",[[-2.4,-2.4],[4.7,4.7]]]] }]],
 ["Faire disparaître un log ou une exponentielle",1,`<ul><li>Exponentielle : prends le log de la <b>même base</b>. $e^(0,01x) = 2 ⇔ x = 100 ln(2)$.</li><li>Logarithme : prends l’exponentielle de la même base. $ln(x) = -1/2 ⇔ x = e^(-1/2)$.</li><li>$b^x = b^y ⇔ x = y$ et $log_b(x) = log_b(y) ⇔ x = y$.</li></ul>`] ]);
syn("5. Les équations", [
 ["Règles d’équivalence",1,`<ol><li>Ajouter un même nombre aux deux membres.</li><li>Multiplier les deux membres par un même nombre <b>non nul</b>.</li></ol><p>Multiplier par $x$ peut ajouter la solution 0 ; diviser par $x$ peut la faire perdre.</p>`],
 ["Second degré",1,`<p>$a x^2 + b x + c = 0$, $Δ = b^2 - 4a c$.</p>${tb("Δ|Solutions réelles","$Δ > 0$|$(-b +- sqrt(Δ))/(2a)$","$Δ = 0$|$(-b)/(2a)$","$Δ < 0$|aucune")}`],
 ["Équation bicarrée",0,`<p>$a x^4 + b x^2 + c = 0$ : pose $V = x^2$. $V > 0$ donne $x = +-sqrt(V)$ ; $V = 0$ donne 0 ; $V < 0$ est rejeté.</p>`],
 ["Représentation graphique",1,`<ul><li>2 variables, linéaire : <b>droite</b>. Pour $a x + b y + c = 0$, pente $-a/b$.</li><li>2 variables, avec un carré : <b>parabole</b>.</li><li>3 variables, linéaire : <b>plan</b> dans l’espace.</li></ul>`] ]);
syn("6. Les systèmes d’équations", [
 ["Par substitution",1,`<ol><li>Isole une inconnue dans une équation.</li><li>Remplace-la dans les autres.</li><li>Résous l’équation à une inconnue.</li><li>Reviens en arrière pour trouver les autres.</li><li>Vérifie dans le système de départ.</li></ol>`],
 ["Par combinaison (Gauss-Jordan)",1,`<p>Remplace une équation par elle-même plus un multiple d’une autre : $E_2 → E_2 - 2E_1$. Élimine $x$ partout sauf dans $E_1$, puis $y$ partout sauf dans $E_1$ et $E_2$, et ainsi de suite.</p>`],
 ["Les 3 cas d’un système linéaire",1,`${tb("Dernière ligne|Conclusion|Géométrie (2 droites)","$z = 3$|solution unique|sécantes","$0 = 2$|impossible|parallèles distinctes","$0 = 0$|indéterminé|confondues")}<p><b>Homogène</b> : tous les termes indépendants sont nuls. Il a toujours la solution nulle.</p>`],
 ["Avec des log ou des exponentielles",1,`<ol><li>Conditions d’existence.</li><li>Tout à la même base, ou pose $U = 2^x$, $V = log_2(y)$.</li><li>Résous le système obtenu.</li><li>Rejette les solutions qui ne respectent pas les conditions.</li></ol>`],
 ["Avec un paramètre",0,`<p>Traite le paramètre comme un nombre. Chaque fois que tu divises par une expression qui le contient, demande-toi quand elle vaut 0.</p>`] ]);

_c.EXAMS = [ { s:"Interro de novembre", on:"2 QCM et 3 exercices sur 5", pts:"11", d:"1 point par QCM (dont un QCM mélangé avec le chapitre 2), 5 points pour le système à exponentielles, 2 pour le logarithme et 2 pour la promotion.", v:11 } ];
_c.PATTERNS = [
 { t:"Le système à exponentielles", n:"Interro de novembre, exercice 2", d:"Le plus gros exercice de l’épreuve. Les bases sont choisies pour se ramener à 2 et 3 : après une ligne, il ne reste qu’un petit système linéaire.", ex:["x1-in-e2","x1-c-s3","x1-p10"] },
 { t:"Le logarithme sans valeurs", n:"Interro de novembre, exercice 1", d:"On ne te donne ni k ni z. La formule de changement de base suffit.", ex:["x1-in-e1","x1-r3","x1-p6"] },
 { t:"Le pourcentage qui piège", n:"Interro de novembre, exercice 5", d:"Une situation de tous les jours et une fausse bonne réponse très tentante (25 % au lieu de 20 %).", ex:["x1-in-e5","x1-c-v1","x1-p14"] },
 { t:"La définition inversée", n:"Interro de novembre, QCM 3", d:"Deux mots échangés dans une phrase du cours : base et nombre, endogène et exogène, absolue et relative.", ex:["x1-in-3","x1-in-2"] } ];
_c.TRAPS = [
 ["Format","QCM à + 1 / − 0,5","Réponds si tu peux éliminer 3 propositions sur 5. Sinon, laisse vide."],
 ["Format","Seule la réponse finale compte","Vérifie en remplaçant dans le système : 30 secondes qui sauvent 5 points."],
 ["Énoncé","« Laquelle est FAUSSE », « Laquelle est VRAIE »","Écris V ou F à côté de chaque proposition."],
 ["Énoncé","L’ordre des variables, en (λ ; x₁ ; x₂)","Donne les solutions dans cet ordre."],
 ["Calcul","Additionner des pourcentages successifs","Multiplie les coefficients."],
 ["Calcul","Diviser par le prix payé","La base est la valeur totale emportée."],
 ["Calcul","Oublier le ± dans $x^2 = 9$","Deux solutions."],
 ["Calcul","$ln(a + b) = ln(a) + ln(b)$","Faux. Seul le produit se transforme en somme."],
 ["Hypothèses","Garder une solution interdite","Confronte-la aux conditions d’existence."],
 ["Hypothèses","Diviser par une expression qui peut être nulle","Mets-la en évidence."],
 ["Raisonnement","« Pas de solution unique » = « impossible »","Il peut aussi être indéterminé."] ];
_c.FORMULAS = [
 ["Variation relative","$(P_f - P_i)/(P_i)$","Base : valeur initiale"],
 ["Variations successives","$(1+t_1)(1+t_2)… - 1$","t négatif pour une baisse"],
 ["Variation moyenne","$root(n)((1+t_1)…(1+t_n)) - 1$","n périodes"],
 ["Logarithme","$y = log_b(x) ⇔ b^y = x$","$b > 0$, $b != 1$, $x > 0$"],
 ["Changement de base","$log_a(b) = (ln(b))/(ln(a))$",""],
 ["Base élevée à une puissance","$log_(k^n)(z) = 1/n log_k(z)$",""],
 ["Durée pour multiplier par m","$n = (ln(m))/(ln(1+t))$","Croissance de t par période"],
 ["Second degré","$x = (-b +- sqrt(b^2 - 4a c))/(2a)$","$Δ >= 0$"],
 ["Pente de $a x + b y + c = 0$","$-a/b$","$b != 0$"],
 ["Multiplicateur","$1/(1 - β + β δ)$","Effet sur Y d’une unité de I ou de G"] ];
_c.COMPARE = [
 { t:"Endogène ou exogène ?", h:["","Endogène","Exogène"], r:[["Autre nom","expliquée, dépendante","explicative, indépendante"],["Valeur","trouvée par le modèle","donnée de l’extérieur"],["Nombre","celui des équations","le reste"]] },
 { t:"Absolue ou relative ?", h:["","Absolue","Relative"], r:[["Calcul","finale − initiale","divisée par l’initiale"],["Unité","celle de la variable","aucune, ou %"]] },
 { t:"Impossible ou indéterminé ?", h:["","Impossible","Indéterminé"], r:[["Solutions","aucune","une infinité"],["Signe","0 = nombre non nul","0 = 0"],["Deux droites","parallèles","confondues"]] },
 { t:"Substitution ou combinaison ?", h:["","Substitution","Combinaison"], r:[["Idéale pour","carrés, produits, log","systèmes linéaires"],["Risque","dénominateur nul","même combinaison deux fois"]] } ];
_c.REFLEXES = ["Pourcentages successifs : je multiplie.","Même base des deux côtés : j’égalise les exposants.","Log dans l’énoncé : conditions d’existence d’abord.","$x^2 = a$ : ± racine de a.","Je ne divise jamais par ce qui peut être nul.","Autant d’endogènes que d’équations.","Je vérifie ma réponse dans le système de départ."];
_c.CARDS = [
 ["Quelles sont les 3 conditions d’existence dans ℝ ?","Dénominateur ≠ 0, sous la racine ≥ 0, dans le logarithme > 0."],
 ["Définis une variable endogène.","Une variable dont le modèle explique la valeur."],
 ["Définis une variable exogène.","Une variable dont la valeur vient de l’extérieur du modèle."],
 ["Hausse de 30 % puis baisse de 25 % : quelle variation totale ?","$1,3 * 0,75 = 0,975$, soit − 2,5 %."],
 ["Que veut dire $y = log_b(x)$ ?","$b^y = x$ : l’exposant à donner à la base pour obtenir x."],
 ["$log_a(b)$ avec une calculatrice ?","$(ln(b))/(ln(a))$"],
 ["$log_(k^2)(z)$ si $log_k(z) = 4$ ?","2 : on divise par l’exposant de la base."],
 ["Définis le nombre e par une limite.","$lim_(n→∞) (1 + 1/n)^n$"],
 ["Quand deux équations sont-elles équivalentes ?","Quand elles ont les mêmes solutions."],
 ["Que veut dire « résoudre une équation » ?","Trouver TOUTES les solutions."],
 ["Un système compatible, c’est…","un système qui a au moins une solution."],
 ["Un système homogène, c’est…","un système linéaire dont tous les termes indépendants sont nuls."],
 ["Que représente $a x + b y + c z = d$ dans l’espace ?","Un plan."],
 ["Que faire face à $x^4 - 5x^2 + 4 = 0$ ?","Poser $V = x^2$, puis rejeter les V négatifs."],
 ["Gauss-Jordan : que signifie une ligne 0 = 0 ?","Une équation inutile, donc une variable libre de plus."] ];
