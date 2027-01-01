/* ===== MATHÉMATIQUES, CHAPITRE 8 ===== */
chapter({ id:"x8", course:"math", n:"8", t:"Optimisation sous contrainte d’égalité",
  themes:{ sub:"Substitution", lag:"Lagrange", hes:"Hessienne bordée", eco:"Applications économiques", gra:"Vision graphique" },
  prof:{ intro:XQi, base:XQ2, absent:"Tout tourne autour d’un seul schéma : lagrangien, système de 3 équations, hessienne bordée. L’application naturelle est le consommateur de ton cours de micro : maximiser l’utilité sous contrainte de budget." } });

const XT8 = n => XS + "Ch. 8, " + n + XO, XY8 = n => XR + "Ch. 8, " + n + XO;
const cer = (a, b, r, n = 72) => Array.from({ length:n + 1 }, (_, i) => [a + r * Math.cos(2 * Math.PI * i / n), b + r * Math.sin(2 * Math.PI * i / n)]);

calc("s0", XT8("exercice résolu 8.1 et 8.2"), "sub lag hes", 14, `Optimiser $F(x_1 ; x_2) = 5x_1^2 + 6x_2^2 - x_1 x_2$ sous la contrainte $x_1 + 2x_2 = 24$.`,
 [["Par substitution : exprime F en fonction de $x_2$ seul. (Tape x2.)", [["f(x₂) =", "28x2^2-504x2+2880"]], `$x_1 = 24 - 2x_2$ : $5(24 - 2x_2)^2 + 6x_2^2 - (24 - 2x_2) x_2$.`],
  ["Point optimal ? Nature ?", [["Point", st2([[6,9]])], ["C’est un", { opt:["minimum","maximum"], v:0 }]], `$56x_2 - 504 = 0$ donne $x_2 = 9$, puis $x_1 = 24 - 18 = 6$. $f'' = 56 > 0$.`],
  ["Par Lagrange : que vaut $λ$ ?", [["λ", 51]], `$sys(10x_1 - x_2 - λ = 0; 12x_2 - x_1 - 2λ = 0; x_1 + 2x_2 = 24)$ : $λ = 60 - 9$.`],
  ["Déterminant de la hessienne bordée ?", [["dét HL", -56]], `$HL = mat(0,-1,-2;-1,10,-1;-2,-1,12)$. Négatif : <b>minimum</b> local sous contrainte.`]],
 "Hessienne bordée : dét < 0 minimum, dét > 0 maximum. L’inverse de ton intuition : retiens-le par cœur.");
calc("s1", XT8("ex. 1 et 2"), "lag sub hes", 15, `Optimiser sous contrainte.`,
 [["1) $F = 3x_1^2 + x_2$ sous $x_1^2 = -x_2^3$", [["Minima", st2([["sqrt(3)/9","-1/3"],["-sqrt(3)/9","-1/3"]])], ["λ", 3]], `$6x_1 - 2λ x_1 = 0$ : $λ = 3$ (ou $x_1 = 0$, impossible). $1 - 3λ x_2^2 = 0$ : $x_2 = +-1/3$, et $x_1^2 = -x_2^3 >= 0$ impose $x_2 = -1/3$. $dét HL = -24x_1^2 < 0$. (Le syllabus recopie F à la place de la contrainte dans sa réponse.)`],
  ["2) $F = 12x_1 x_2 - 3x_2^2 - x_1^2$ sous $x_1 + x_2 = 16$", [["Maximum", st2([[9,7]])], ["λ", 66], ["dét HL", 32]], `$sys(12x_2 - 2x_1 = λ; 12x_1 - 6x_2 = λ)$ donne $14x_1 = 18x_2$. $HL = mat(0,-1,-1;-1,-2,12;-1,12,-6)$.`]],
 "Après λ, reviens toujours à la contrainte : elle élimine des solutions.");
calc("s3", XT8("ex. 3 et 6"), "lag gra", 11, `$F(x_1 ; x_2) = 6x_1 + 8x_2 - 8$ sous $(x_1 - 4)^2 + (x_2 - 3)^2 = 25$.`,
 [["Maximum et minimum sous contrainte ?", [["Maximum", st2([[7,7]])], ["Minimum", st2([[1,-1]])]], `$x_1 - 4 = 3/λ$ et $x_2 - 3 = 4/λ$ : $25/λ^2 = 25$, donc $λ = 1$ ou $λ = -1$.`, [{ xy:1, t:"La contrainte (cercle) touche les niveaux 90 et − 10", x:[-4,13], y:[-4,11], xl:"x₁", yl:"x₂", grid:[2,2], items:[["c","M",(x, y) => 6 * x + 8 * y - 8,[-10,10,40,70,90]],["l","R","contrainte",cer(4,3,5)],["p",7,7,"max",0],["p",1,-1,"min",0]] }]],
  ["Valeurs de F en ces points ?", [["Maximum", 90], ["Minimum", -10]], `$42 + 56 - 8$ et $6 - 8 - 8$.`]],
 "Contrainte circulaire : deux points de tangence, un maximum et un minimum.");
calc("s4", XT8("ex. 4"), "eco lag", 13, `Un consommateur maximise son utilité en dépensant tout son budget.`,
 [["a) $U = (x+2)(y+1)$, $p_x = 4$, $p_y = 6$, $B = 130$", [["x", 16], ["y", 11], ["λ", 3]], `$y + 1 = 4λ$ et $x + 2 = 6λ$. Dans $4x + 6y = 130$ : $48λ - 14 = 130$.`],
  ["b) $U = 20 x y - x^2 - y^2$, $p_x = 2$, $p_y = 5$, $B = 229$", [["x", 52], ["y", 25], ["λ", 198]], `$20y - 2x = 2λ$ et $20x - 2y = 5λ$ : $5(20y - 2x) = 2(20x - 2y)$, donc $104y = 50x$. Avec $2x + 5y = 229$.`]],
 "Divise la première condition par la deuxième : λ disparaît, et tu retrouves TMS = rapport des prix.");
calc("s5", XT8("ex. 5 et exercice résolu 8.3"), "gra lag", 10, `Vision graphique.`,
 [["$F = (x-1)^2 + (y-1)^2$ sous $x - y = 1$ : point optimal et nature ?", [["Point", st2([[1.5,.5]])], ["C’est un", { opt:["minimum","maximum"], v:0 }]], `Les niveaux sont des cercles autour de (1 ; 1). La droite touche le plus petit cercle possible en (1,5 ; 0,5).`, [{ xy:1, t:"La droite de contrainte est tangente au cercle de niveau 0,5", x:[-1.5,4], y:[-1.5,4], xl:"x", yl:"y", grid:[1,1], items:[["c","M",(x, y) => (x - 1) ** 2 + (y - 1) ** 2,[.5,1.5,3,5]],["l","R","x − y = 1",[[-.5,-1.5],[4,3]]],["p",1.5,.5,"",0]] }]],
  ["$F = x_1 x_2$ sous $x_1 + x_2 = 3$ ?", [["Point", st2([[1.5,1.5]])], ["C’est un", { opt:["minimum","maximum"], v:1 }]], `$x_1(3 - x_1)$ : $3 - 2x_1 = 0$. La droite est tangente à l’hyperbole de niveau 2,25.`]],
 "À l’optimum, la courbe de contrainte et la courbe de niveau sont <b>tangentes</b>.");
calc("s7", XT8("ex. 7 et 8"), "sub lag", 13, `Extrema sous contrainte.`,
 [["7) $F = 2x_1^3 + 2x_2^3 - 9x_1^2 - 18x_2^2 + 12x_1 + 48x_2$ sous $2x_1 - x_2 = 0$", [["Maximum local", st2([[1,2]])], ["Minimum local", st2([[2,4]])]], `$x_2 = 2x_1$ : $f = 18x_1^3 - 81x_1^2 + 108x_1$, $f' = 54(x_1 - 1)(x_1 - 2)$. $f'' = 108x_1 - 162$ : − 54 puis 54.`],
  ["8) $F = x + 6y$ sous $x^2 + 3y^2 = 13$", [["Maximum", st2([[1,2]])], ["Minimum", st2([[-1,-2]])], ["λ au maximum", 0.5]], `$x = 1/(2λ)$ et $y = 1/λ$ : $13/(4λ^2) = 13$, donc $λ = +-1/2$.`]],
 "Contrainte linéaire : la substitution est plus rapide. Contrainte au carré : Lagrange.");
calc("s9", XT8("ex. 9"), "lag gra", 17, `$F(x ; y) = x^4 + y^2/2 - x^2/2 - y + 111$.`,
 [["Sans contrainte : minima et point de selle ?", [["Minima", st2([["1/2",1],["-1/2",1]])], ["Point de selle", st2([[0,1]])]], `$x(4x^2 - 1) = 0$ et $y = 1$. $HF = mat(12x^2 - 1,0;0,1)$.`],
  ["Sous $x^2 + (y-1)^2 = 1$ : combien de points stationnaires ?", [["Nombre", 8]], `$(y-1)(1 - 2λ) = 0$. Si $y = 1$ : $x = +-1$. Si $λ = 1/2$ : $4x^3 - 2x = 0$, donc $x = 0$ (avec $y = 0$ ou 2) ou $x = +-1/(sqrt(2))$ (avec $y = 1 +- 1/(sqrt(2))$).`],
  ["Nature de $(0 ; 0)$ et de $(1/(sqrt(2)) ; 1 + 1/(sqrt(2)))$ sous la contrainte ?", [["(0 ; 0)", { opt:["minimum","maximum"], v:1 }], ["L’autre point", { opt:["minimum","maximum"], v:0 }]], `Sur la contrainte, $F = x^4 - x^2 + 111$ : maximum en 0, minimum en $+-1/(sqrt(2))$.`]],
 "Quand un produit est nul, traite les deux cas séparément.");
calc("r1", XY8("ex. 1, 2, 6 et 7"), "lag hes gra", 14, `Méthode de Lagrange.`,
 [["1) $F = (x+2)(y+1)$ sous $2x + 3y - 65 = 0$", [["Maximum", st2([[16,11]])], ["λ", 6], ["dét HL", 12]], `$y + 1 = 2λ$ et $x + 2 = 3λ$. $HL = mat(0,-2,-3;-2,0,1;-3,1,0)$. C’est le même problème que TP 4 a), avec la contrainte divisée par 2 : $λ$ double.`],
  ["2) $F = 3x_1 + 4x_2 - 4$ sous $(x_1 - 1)^2 + (x_2 + 1)^2 = 1$", [["Maximum", st2([["8/5","-1/5"]])], ["Minimum", st2([["2/5","-9/5"]])], ["λ au maximum", 2.5]], `$x_1 - 1 = 3/(2λ)$ et $x_2 + 1 = 4/(2λ)$ : $25/(4λ^2) = 1$. Niveaux 0 et − 10.`, [{ xy:1, t:"Le cercle touche les niveaux 0 et − 10", x:[-.4,2.6], y:[-2.5,.5], xl:"x₁", yl:"x₂", grid:[1,.5], items:[["c","M",(x, y) => 3 * x + 4 * y - 4,[-10,-8,-5,-2,0]],["l","R","",cer(1,-1,1)],["p",1.6,-.2,"max",0],["p",.4,-1.8,"min",0]] }]]],
 "Multiplier la contrainte par un nombre change λ, pas le point optimal.");
calc("r3", XY8("ex. 3, 4, 5, 8 et 9"), "lag sub gra", 18, `Optimiser sous contrainte.`,
 [["3) $F = 2x_1^2 x_2 + x_1^2 + 4$ sous $x_1 = 2x_2 + 4$", [["Maximum", st2([[0,-2]])], ["Minimum", st2([[2,-1]])], ["λ au minimum", -4]], `Substitution : $x_2 = (x_1 - 4)/2$ donne $f = x_1^3 - 3x_1^2 + 4$. $f' = 3x_1(x_1 - 2)$. $λ = -x_1^2$.`],
  ["4) $F = x_1^2 + x_2$ sous $x_1^3 + x_2 = 0$", [["Maximum", st2([["2/3","-8/27"]])], ["Minimum", st2([[0,0]])], ["λ", 1]], `$f = x_1^2 - x_1^3$, $f' = x_1(2 - 3x_1)$, $f'' = 2 - 6x_1$.`],
  ["5) $F = (x_1 - 1)^2 + (x_2 - 1)^2$ sous $x_1^2 + x_2^2 = 8$", [["Maximum", st2([[-2,-2]])], ["Minimum", st2([[2,2]])]], `$x_1(1 - λ) = 1$ et $x_2(1 - λ) = 1$ : $x_1 = x_2$, donc $2x_1^2 = 8$. $λ = 3/2$ puis $1/2$. Niveaux 18 et 2.`, [{ xy:1, t:"Contrainte : cercle de rayon √8", x:[-4,4.5], y:[-4,4.5], xl:"x₁", yl:"x₂", grid:[1,1], items:[["c","M",(x, y) => (x - 1) ** 2 + (y - 1) ** 2,[.6,2,6,12,18]],["l","R","",cer(0,0,Math.sqrt(8))],["p",2,2,"min",0],["p",-2,-2,"max",0,[-14,16]]] }]]],
 "Indique toujours « sous la contrainte … » dans ta conclusion : le syllabus insiste sur ce point.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Signe de la hessienne bordée", "hes",
 `En un point stationnaire du lagrangien, $dét HL = 12$. Quelle est la nature du point ?`,
 ["Minimum local sous contrainte","Point de selle","Maximum local sous contrainte","Minimum global sans contrainte","Impossible à dire"], 2,
 `$dét HL > 0$ : maximum local de F sous la contrainte.`,
 ["Il faudrait dét < 0.","Cette conclusion n’existe pas ici.","Bonne réponse.","La hessienne bordée tient compte de la contrainte.","On ne peut pas conclure seulement si dét = 0."],
 "Bordée 3 × 3 : positif, maximum. Négatif, minimum.");
qcm("p2", "P|Écrire le lagrangien", "lag",
 `Quel est le lagrangien pour optimiser $F$ sous la contrainte $G(x_1 ; x_2) = c$ ?`,
 ["$F - λ (G - c)$","$F - λ G + λ$","$λ F - (G - c)$","$F * λ (G - c)$","$G - λ (F - c)$"], 0,
 `$L(λ ; x_1 ; x_2) = F(x_1 ; x_2) - λ [G(x_1 ; x_2) - c]$.`,
 ["Bonne réponse.","La constante $c$ a disparu.","λ multiplie la contrainte, pas la fonction.","C’est une soustraction.","Les rôles sont inversés."],
 "Mets d’abord la contrainte sous la forme G − c = 0.");
qcm("p3", "P|Dérivée par rapport à λ", "lag",
 `Que donne l’équation $(∂L)/(∂λ) = 0$ ?`,
 ["La valeur de λ","La nature du point","La valeur de F","La pente de F","La contrainte elle-même"], 4,
 `$(∂L)/(∂λ) = -(G - c)$ : l’annuler, c’est réécrire $G = c$.`,
 ["λ vient des deux autres équations.","C’est le rôle de la hessienne bordée.","Il faut remplacer dans F.","Aucun rapport.","Bonne réponse."],
 "Trois équations : les deux dérivées en x₁ et x₂, plus la contrainte.");
qcm("p4", "P|Substitution ou Lagrange", "sub lag",
 `Pour quelle contrainte la méthode de substitution s’applique-t-elle le plus directement ?`,
 ["$x_1^2 + x_2^2 = 8$","$2x_1 - x_2 = 0$","$x_1 x_2 + x_1^2 x_2^3 = 5$","$(x_1-4)^2 + (x_2-3)^2 = 25$","$x_1^2 + 3x_2^2 = 13$"], 1,
 `$x_2 = 2x_1$ : une variable s’exprime <b>globalement</b> en fonction de l’autre.`,
 ["Deux valeurs de $x_2$ pour un $x_1$.","Bonne réponse.","On ne peut pas isoler simplement.","Cercle : deux valeurs.","Ellipse : deux valeurs."],
 "Contrainte du premier degré : substitution. Sinon : Lagrange.");
qcm("p5", "P|Condition de tangence", "gra",
 `Au point optimal sous contrainte, comment sont la courbe de contrainte et la courbe de niveau ?`,
 ["Perpendiculaires","Parallèles","Sécantes","Tangentes","Confondues"], 3,
 `Si elles se coupaient franchement, on pourrait encore se déplacer sur la contrainte vers un meilleur niveau.`,
 ["Aucune raison.","Elles se touchent en ce point.","Ce ne serait pas l’optimum.","Bonne réponse.","Elles ont en général un seul point commun."],
 "C’est la droite de budget tangente à la courbe d’indifférence.");
calc("p6", "P|Consommateur Cobb-Douglas", "eco lag", 8,
 `$U = x y$, $p_x = 2$, $p_y = 4$, budget 80.`,
 [["Quantités optimales, λ et utilité ?", [["x", 20], ["y", 10], ["λ", 5], ["U", 200]], `$y = 2λ$ et $x = 4λ$ : $8λ + 8λ = 80$.`]],
 "Cobb-Douglas à exposants égaux : la moitié du budget pour chaque bien.");
calc("p7", "P|Minimiser un coût", "eco lag sub", 8,
 `Une firme doit produire $Q = 10$ avec $Q = sqrt(K L)$. $K$ coûte 4, $L$ coûte 1.`,
 [["Combinaison la moins chère et coût ?", [["K", 5], ["L", 20], ["Coût", 40]], `$K L = 100$. $C = 4K + 100/K$, $C' = 4 - 100/K^2 = 0$.`]],
 "Ici, on minimise la dépense et la production est la contrainte : l’inverse du consommateur.");
calc("p8", "P|Distance minimale", "sub lag", 7,
 `Minimise $F = x^2 + y^2$ sous $x + 2y = 5$.`,
 [["Point et valeur minimale ?", [["Point", st2([[1,2]])], ["F", 5]], `$2x = λ$ et $2y = 2λ$ : $y = 2x$, donc $5x = 5$.`]],
 "Premier réflexe avec Lagrange : éliminer λ pour lier x et y.");
calc("p9", "P|Hessienne bordée complète", "hes", 7,
 `$F = x_1 x_2$ sous $x_1 + x_2 = 3$.`,
 [["Écris la hessienne bordée et son déterminant.", [["HL", [[0,-1,-1],[-1,0,1],[-1,1,0]]], ["dét HL", 2]], `Première ligne : $0$, $-(∂G)/(∂x_1)$, $-(∂G)/(∂x_2)$. $dét = 2 > 0$ : maximum.`]],
 "Coin supérieur gauche toujours 0 ; première ligne = moins les dérivées de la contrainte.");
calc("p10", "P|Deux extrema sur un cercle", "lag", 8,
 `$F = x + y$ sous $x^2 + y^2 = 8$.`,
 [["Maximum, minimum et λ au maximum ?", [["Maximum", st2([[2,2]])], ["Minimum", st2([[-2,-2]])], ["λ", 0.25]], `$1 = 2λ x = 2λ y$ : $x = y$ et $2x^2 = 8$.`]],
 "N’oublie jamais la solution négative d’un carré.");
calc("p11", "P|Produire le plus possible", "eco lag", 7,
 `$Q = K^(1/2) L^(1/2)$, coût total imposé : $2K + 8L = 160$.`,
 [["Combinaison optimale et production ?", [["K", 40], ["L", 10], ["Q", 20]], `$(PmK)/(PmL) = L/K = 2/8$ : $K = 4L$, donc $16L = 160$.`]],
 "Rapport des productivités marginales = rapport des prix des facteurs.");
calc("p12", "P|Quatre points stationnaires", "lag", 9,
 `$F = x y$ sous $x^2 + y^2 = 2$.`,
 [["Maxima et minima sous contrainte ?", [["Maxima", st2([[1,1],[-1,-1]])], ["Minima", st2([[1,-1],[-1,1]])]], `$y = 2λ x$ et $x = 2λ y$ : $4λ^2 = 1$, donc $y = x$ ou $y = -x$. F vaut 1 ou − 1.`]],
 "Compare les valeurs de F : c’est souvent plus rapide que la hessienne bordée.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Deux méthodes", [
 ["Substitution",1,`<p>Si la contrainte permet d’exprimer <b>globalement</b> une variable en fonction de l’autre : remplace, puis optimise une fonction d’une variable (chapitre 6). N’oublie pas de calculer la deuxième variable à la fin.</p>`],
 ["Lagrange",1,`<ol><li>Contrainte sous la forme $G - c = 0$.</li><li>$L(λ ; x_1 ; x_2) = F - λ [G - c]$.</li><li>Trois dérivées partielles nulles.</li><li>Hessienne <b>bordée</b> en chaque point stationnaire.</li><li>Conclusion « sous la contrainte … ».</li></ol>`] ]);
syn("2. Hessienne bordée", [
 ["Forme",1,`$$HL = mat(0,-G_1,-G_2;-G_1,L_11,L_12;-G_2,L_12,L_22)$$<p>$G_1$ et $G_2$ : dérivées partielles de la contrainte.</p>`],
 ["Conclusion",1,`${tb("dét HL|Sous la contrainte","> 0|maximum local","< 0|minimum local","= 0|pas de conclusion (cas exclu dans ce cours)")}`] ]);
syn("3. Vision graphique", [
 ["Tangence",1,`<p>À l’optimum, la courbe de contrainte est <b>tangente</b> à une courbe de niveau de F.</p>`, [{ xy:1, t:"U = x·y sous 2x + 4y = 80", x:[0,42], y:[0,24], xl:"x", yl:"y", grid:[10,5], items:[["c","M",(x, y) => x * y,[80,200,350]],["l","R","budget",[[0,20],[40,0]]],["p",20,10,"optimum",1]] }]],
 ["Maximum ou minimum ?",1,`<p>Déplace-toi sur la contrainte de part et d’autre du point de tangence. Niveaux décroissants : maximum. Niveaux croissants : minimum.</p>`],
 ["Cas particulier",0,`<p>Si la contrainte passe par le centre des courbes concentriques, l’optimum sans contrainte est aussi l’optimum sous contrainte ($λ = 0$).</p>`] ]);
syn("4. Lien avec la micro", [
 ["Consommateur",1,`<p>Maximiser $U(x ; y)$ sous $p_x x + p_y y = B$. Les deux premières conditions donnent $U_x/U_y = p_x/p_y$ : TMS = rapport des prix.</p>`],
 ["Producteur",0,`<p>Minimiser $r K + w L$ sous $Q = "constante"$ : TMST = rapport des prix des facteurs.</p>`] ]);

_c.EXAMS = [ { s:"Interro de novembre", on:"Aucune question", pts:"0", d:"Matière non vue.", v:0 } ];
_c.PATTERNS = [ { t:"Fonction linéaire sur un cercle ou une ellipse", n:"4 exercices", d:"Toujours deux solutions, λ positif et λ négatif.", ex:["x8-s3","x8-r1","x8-s7"] }, { t:"Contrainte linéaire", n:"6 exercices", d:"Substitution possible : vérifie ta réponse avec l’autre méthode.", ex:["x8-s0","x8-s5","x8-r3"] }, { t:"Utilité sous contrainte de budget", n:"3 exercices", d:"Le même problème que dans ton cours de micro, traité par le calcul.", ex:["x8-s4","x8-p6"] } ];
_c.TRAPS = [ ["Signe","dét HL > 0 lu comme un minimum","C’est un <b>maximum</b> : l’inverse de f″."],["Calcul","Oublier de revenir à la contrainte","Elle donne les valeurs et élimine des solutions."],["Calcul","Diviser par $x_1$ sans envisager $x_1 = 0$","Traite les deux cas."],["Calcul","$x^2 = 4$, donc $x = 2$","Et − 2."],["Énoncé","Oublier « sous la contrainte » dans la conclusion","Le syllabus le demande explicitement."],["Calcul","Donner $x_2$ et oublier $x_1$","Après une substitution, calcule la deuxième variable."],["Raisonnement","Croire que λ dépend seulement de F","Si tu divises la contrainte par 2, λ double."] ];
_c.FORMULAS = [ ["Lagrangien","$L = F(x_1 ; x_2) - λ [G(x_1 ; x_2) - c]$","Contrainte $G = c$"],["Conditions du premier ordre","$(∂L)/(∂λ) = 0$, $(∂L)/(∂x_1) = 0$, $(∂L)/(∂x_2) = 0$",""],["Maximum sous contrainte","$dét HL > 0$","En un point stationnaire de L"],["Minimum sous contrainte","$dét HL < 0$","En un point stationnaire de L"],["Tangence","$F_1/F_2 = G_1/G_2$","$F_2 != 0$, $G_2 != 0$"] ];
_c.COMPARE = [ { t:"Substitution ou Lagrange", h:["","Substitution","Lagrange"], r:[["Contrainte","une variable s’isole","n’importe laquelle"],["Inconnues","1","3 (λ, x₁, x₂)"],["Test final","signe de f″","signe de dét HL"]] }, { t:"Signe et conclusion", h:["Test","> 0","< 0"], r:[["$f''$","minimum","maximum"],["dét HL (bordée)","maximum","minimum"]] } ];
_c.REFLEXES = ["Contrainte = 0, puis lagrangien.","J’élimine λ en premier.","Je reviens à la contrainte.","dét HL positif : maximum.","« Sous la contrainte … » dans la conclusion."];
_c.CARDS = [ ["Écris le lagrangien.","$L = F - λ (G - c)$"],["Que redonne $(∂L)/(∂λ) = 0$ ?","La contrainte."],["Hessienne bordée, dét HL > 0 : maximum ou minimum ?","Maximum local sous contrainte."],["Hessienne bordée, dét HL < 0 : maximum ou minimum ?","Minimum local sous contrainte."],["Optimum sous contrainte : quand utiliser la substitution ?","Quand la contrainte exprime globalement une variable en fonction de l’autre."],["Optimum sous contrainte : que voit-on sur le graphique ?","La contrainte est tangente à une courbe de niveau."],["Que vaut le coin supérieur gauche de la hessienne bordée ?","0"],["Optimum sous contrainte du consommateur : quelle égalité retrouve-t-on ?","TMS = rapport des prix."] ];
