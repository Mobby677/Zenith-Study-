/* ===== MATHÉMATIQUES, CHAPITRE 4 ===== */
chapter({ id:"x4", course:"math", n:"4", t:"Notion de dérivation",
  themes:{ der:"Règles de dérivation", tan:"Tangente et approximation linéaire", ext:"Extrema", ela:"Taux de variation et élasticité", par:"Dérivées partielles", lin:"Approximation à plusieurs variables" },
  prof:{
    intro:"C’est le dernier chapitre du 1er quadrimestre : la séance 10 de TP se termine par « Fin du 1er quadrimestre ». Il est donc très probable à l’examen de janvier, alors qu’il n’était pas dans l’interro de novembre. C’est ici que tu as le plus à gagner.",
    base:"Base : aucune annale. L’analyse vient des séances 8 et 10, du syllabus de TP et de la remédiation. Le cours théorique de ce chapitre n’était pas dans tes fichiers.",
    absent:"Rien n’est encore tombé dans tes documents. Priorité : dériver sans faute (30 fonctions ci-dessous), écrire une approximation linéaire, puis les dérivées partielles du 2e ordre." } });

const XT4 = (n, k) => XS + "Ch. 4, " + n + (k ? "|Correctif de séance" : XO), XY4 = n => XR + "Ch. 4, " + n + XO;

/* ---------- DÉRIVER (syllabus de TP) ---------- */
calc("s1a", XT4("ex. 1, n° 1 à 5", 1), "der", 8, `Dérivées premières.`,
 [["1) $f(x) = x (x^3 + 2)$", [["f′(x) =", "4x^3+2"]], `Développe d’abord : $x^4 + 2x$. Ou produit : $1*(x^3+2) + x*3x^2$.`],
  ["2) $g(x) = 3x^2 + sqrt(x)$", [["g′(x) =", "6x+1/(2sqrt(x))"]], `$sqrt(x) = x^(1/2)$, donc $1/2 x^(-1/2) = 1/(2 sqrt(x))$.`],
  ["3) $h(x) = (5x^2 + 1)^3$", [["h′(x) =", "30x(5x^2+1)^2"]], `$(F^m)' = m F^(m-1) F'$ : $3(5x^2+1)^2 * 10x$.`],
  ["4) $f(x) = x^2 ln(x)$", [["f′(x) =", "2x*ln(x)+x"]], `Produit : $2x ln(x) + x^2*1/x$.`],
  ["5) $R(y) = ln(3y)$", [["R′(y) =", "1/y"]], `$3/(3y)$. Ou $ln(3) + ln(y)$ : la constante $ln(3)$ disparaît.`]],
 "Avant de dériver, demande-toi : somme, produit, quotient ou composée ?");
calc("s1b", XT4("ex. 1, n° 6 à 10", 1), "der", 10, `Dérivées premières.`,
 [["6) $F(y) = ln^3(y)$", [["F′(y) =", "3ln(y)^2/y"]], `C’est $(ln(y))^3$ : $3 ln^2(y) * 1/y$.`],
  ["7) $G(y) = ln(y^3)$", [["G′(y) =", "3/y"]], `C’est $3 ln(y)$. Rien à voir avec le n° 6.`],
  ["8) $f(x) = ln(x sqrt(x^2+1))$", [["f′(x) =", "1/x+x/(x^2+1)"]], `Simplifie d’abord : $ln(x) + 1/2 ln(x^2+1)$. Puis $1/x + 1/2*(2x)/(x^2+1)$.`],
  ["9) $f(x) = ln^3(1 - 2x)$", [["f′(x) =", "-6ln(1-2x)^2/(1-2x)"]], `Trois couches : $3 ln^2(1-2x) * 1/(1-2x) * (-2)$.`],
  ["10) $f(x) = e^((4-x)^2)$", [["f′(x) =", "(2x-8)*e^((4-x)^2)"]], `$(e^F)' = e^F F'$, avec $F' = 2(4-x)*(-1) = 2x - 8$.`]],
 "Dérivée d’une composée : dérive de l’extérieur vers l’intérieur et <b>multiplie</b> à chaque couche.");
calc("s1c", XT4("ex. 1, n° 11 à 15", 1), "der", 11, `Dérivées premières.`,
 [["11) $g(x) = (e^x)^3$", [["g′(x) =", "3e^(3x)"]], `$(e^x)^3 = e^(3x)$, donc $3 e^(3x)$.`],
  ["12) $F(X) = X * 2^(X-3) * ln(X)$ (tape x)", [["F′ =", "2^(x-3)*ln(x)+x*2^(x-3)*ln(2)*ln(x)+2^(x-3)"]], `$(f g h)' = f' g h + f g' h + f g h'$. Et $(2^(X-3))' = 2^(X-3) ln(2)$.`],
  ["13) $f(z_2) = k ln(z_2)$", [["f′(z₂) =", "k/z2"]], `$k$ est une constante.`],
  ["14) $h(z_1) = z_1^2 ln(k)$", [["h′(z₁) =", "2z1*ln(k)"]], `$ln(k)$ est une <b>constante</b> : on ne la dérive pas.`],
  ["15) $F(y) = (k sqrt(y^3 + 2y))^3$", [["F′(y) =", "k^3*3/2*sqrt(y^3+2y)*(3y^2+2)"]], `$F = k^3 (y^3+2y)^(3/2)$, donc $k^3 * 3/2 (y^3+2y)^(1/2) (3y^2+2)$.`]],
 "Repère d’abord <b>la</b> variable. Toutes les autres lettres sont des nombres.");

/* ---------- DÉRIVER (remédiation) ---------- */
calc("r0", XR + "Rappels 0.4.1, n° 45 à 50" + XO, "der", 10, `Dérivées de base.`,
 [["45) $4x^3 - 5x^2 + 6x - 81$", [["Dérivée", "12x^2-10x+6"]], `Terme à terme.`],
  ["46) $(4x^3)/3 - (5x^2)/2 + 81/4$", [["Dérivée", "4x^2-5x"]], `Les coefficients se simplifient, la constante disparaît.`],
  ["47) $(x^4 - 16)^3 (2 - 3x)$", [["Dérivée", "-3(x^4-16)^2*(13x^4-8x^3-16)"]], `$3(x^4-16)^2 * 4x^3 (2-3x) - 3(x^4-16)^3$. Mets $3(x^4-16)^2$ en évidence.`],
  ["49) $ln(x^2 - 1)$ et 50) $e^(x^3)$", [["49)", "2x/(x^2-1)"], ["50)", "3x^2*e^(x^3)"]], `$F'/F$, puis $e^F F'$.`]],
 "Une constante ajoutée disparaît, une constante multipliée reste.");
calc("r1a", XY4("ex. 1, n° 1 à 5"), "der", 10, `Dérive, avec $α, β != 0$ des constantes. (Les boutons sous le champ donnent α et β.)`,
 [["1) $sqrt(2) x^3 - 4/3 x - 8x^2$", [["f′(x) =", "3sqrt(2)x^2-4/3-16x"]], `$sqrt(2)$ est un simple coefficient.`],
  ["2) $1/α x^3 - 1/β x^2 + x + 3α^2 - 2β^3$", [["f′(x) =", "3x^2/α-2x/β+1"]], `$3α^2 - 2β^3$ ne contient pas $x$ : dérivée 0.`],
  ["3) $(1 - 2x)(x^3 - 1)*5x^2$", [["f′(x) =", "-60x^5+25x^4+30x^2-10x"]], `Développe : $-10x^6 + 5x^5 + 10x^3 - 5x^2$.`],
  ["4) $(1 - α x^2)(β x^2 - α x + 1)$", [["f′(x) =", "-4αβx^3+3α^2x^2+2(β-α)x-α"]], `Développe : $-α β x^4 + α^2 x^3 + (β - α) x^2 - α x + 1$.`],
  ["5) $(x^2 - 2x)/(1 - 2x)$", [["f′(x) =", "(-2x^2+2x-2)/(1-2x)^2"]], `$((2x-2)(1-2x) - (x^2-2x)(-2))/((1-2x)^2)$. Attention au signe : $-(-2) = +2$.`]],
 "Polynôme : développer est souvent plus sûr que la règle du produit.");
calc("r1b", XY4("ex. 1, n° 6 à 10"), "der", 9, `Dérive, avec $α, β != 0$ des constantes.`,
 [["6) $(x^2 - 5x + 6)/75$", [["f′(x) =", "(2x-5)/75"]], `Diviser par 75, c’est multiplier par $1/75$ : pas besoin de la règle du quotient.`],
  ["7) $5/(x^2 - 1)$", [["f′(x) =", "-10x/(x^2-1)^2"]], `$(c/G)' = -(c G')/G^2$.`],
  ["8) $(3x - 1)^(α + β)$", [["f′(x) =", "3(α+β)*(3x-1)^(α+β-1)"]], `L’exposant est constant : règle de la puissance.`],
  ["9) $sqrt(α - β x)$", [["f′(x) =", "-β/(2sqrt(α-βx))"]], `$(sqrt(F))' = F'/(2 sqrt(F))$, avec $F' = -β$.`],
  ["10) $root(3)(4x^2 - 5x)$", [["f′(x) =", "(8x-5)/3*(4x^2-5x)^(-2/3)"]], `$(4x^2-5x)^(1/3)$, donc $1/3 (4x^2-5x)^(-2/3) (8x-5)$.`]],
 "Racine = puissance fractionnaire. Écris-la en exposant avant de dériver.");
calc("r2a", XY4("ex. 2, n° 1 à 5"), "der", 9, `Logarithmes et exponentielles. (log = base 10 ; tape log2(x) pour $log_2(x)$.)`,
 [["1) $log_5(3x)$", [["f′(x) =", "1/(x*ln(5))"]], `$log_5(3) + log_5(x)$, et $(log_a(x))' = 1/(x ln(a))$.`],
  ["2) $log(x^3)$", [["f′(x) =", "3/(x*ln(10))"]], `$3 log(x)$.`],
  ["3) $log^2(x)$", [["f′(x) =", "2log(x)/(x*ln(10))"]], `$(log(x))^2$ : $2 log(x) * 1/(x ln(10))$.`],
  ["4) $log_2(e^x x^2)$", [["f′(x) =", "1/ln(2)+2/(x*ln(2))"]], `$x log_2(e) + 2 log_2(x)$, et $log_2(e) = 1/(ln(2))$.`],
  ["5) $10^(sqrt(x))$", [["f′(x) =", "10^(sqrt(x))*ln(10)/(2sqrt(x))"]], `$(a^F)' = a^F ln(a) F'$.`]],
 "Base autre que e : un facteur $ln(a)$ apparaît. Au dénominateur pour un log, au numérateur pour une exponentielle.");
calc("r2b", XY4("ex. 2, n° 6 à 10"), "der", 9, `Logarithmes et exponentielles.`,
 [["6) $2^x x^2$", [["f′(x) =", "2^x*ln(2)*x^2+2^x*2x"]], `Produit.`],
  ["7) $(log(α))/x^2$", [["f′(x) =", "-2log(α)/x^3"]], `$log(α)$ est une constante : $log(α) x^(-2)$.`],
  ["8) $(log(x))/(2 α^3)$", [["f′(x) =", "1/(2α^3*x*ln(10))"]], `$1/(2α^3)$ est un coefficient.`],
  ["9) $(log_α(x))/x$", [["f′(x) =", "(1-ln(x))/(x^2*ln(α))"]], `$1/(ln(α)) * (ln(x))/x$, puis quotient : $(1/x*x - ln(x))/x^2$.`],
  ["10) $(log(α))/(2 e^3)$", [["f′(x) =", 0]], `Aucun $x$ : c’est une constante.`]],
 "Pas de $x$ dans l’expression : dérivée nulle, aussi compliquée soit-elle.");

/* ---------- TANGENTE ET APPROXIMATION ---------- */
calc("s2a", XT4("exemples 4.1.2 et 4.1.4", 1), "tan der", 10, `Tangente au graphe et fonction approximation linéaire.`,
 [["$F(x) = x^2 + 6x + 5$ en $x^\"*\" = 2$ : nombre dérivé et équation de la tangente ?", [["F′(2)", 10], ["y =", "10x+1"]], `$F(2) = 21$, $F'(x) = 2x + 6$. $y = 21 + 10(x-2) = 10x + 1$.`],
  ["$f(x) = x^2 ln(x)$ en $x^\"*\" = 1$ : $f_(lin)(x)$ ?", [["f_lin(x) =", "x-1"]], `$f(1) = 0$, $f'(1) = 1$ : $0 + 1(x-1)$.`, [{ xy:1, t:"x² ln(x) et sa tangente en 1", x:[-.2,3], y:[-1.2,4], xl:"x", yl:"y", grid:[1,1], items:[["f","D","",x => x * x * Math.log(x),.01,3],["f","O","y = x − 1",x => x - 1,-.2,3],["p",1,0,"",0]] }]],
  ["Compare $f(1,1)$ et $f_(lin)(1,1)$.", [["f(1,1)", 0.1153], ["f_lin(1,1)", 0.1]], `Près de $x^"*"$, la tangente donne une bonne approximation.`],
  ["Pour aller plus loin : l’approximation <b>quadratique</b> $f(x^\"*\") + f'(x^\"*\")(x - x^\"*\") + 1/2 f''(x^\"*\") (x - x^\"*\")^2$ ?", [["f_quad(x) =", "3/2*x^2-2x+1/2"]], `$f''(x) = 2 ln(x) + 3$, donc $f''(1) = 3$. En 1,1 elle vaut 0,115 : bien meilleure.`]],
 `Tangente et approximation linéaire : même formule, $F(x^"*") + F'(x^"*")(x - x^"*")$.`);
calc("s2", XT4("ex. 2 et 3", 1), "tan der", 11, `Droites tangentes.`,
 [["$f(x) = (3x + 4)/(x^2 + 1)$ : équation de la tangente en $x^\"*\" = 1$ ?", [["y =", "11/2-2x"]], `$f(1) = 7/2$. $f'(x) = (-3x^2 - 8x + 3)/((x^2+1)^2)$, donc $f'(1) = -8/4 = -2$.`, [{ xy:1, t:"f et sa tangente en 1", x:[-4,8], y:[-1.5,6], xl:"x", yl:"y", grid:[2,1], items:[["f","D","",x => (3 * x + 4) / (x * x + 1),-4,8],["f","O","y = 5,5 − 2x",x => 5.5 - 2 * x,-.2,3.5],["p",1,3.5,"",0]] }]],
  ["Même fonction, en $x^\"*\" = 0$ ?", [["y =", "3x+4"]], `$f(0) = 4$, $f'(0) = 3$.`],
  ["$F(X) = X * 2^(X-3) ln(X)$ : pente de la tangente au point d’abscisse 4 ?", [["Pente", "4ln(2)+16ln(2)^2+2"]], `$F'(4) = 2 ln(4) + 8 ln(2) ln(4) + 2$, avec $ln(4) = 2 ln(2)$. Environ 12,46.`]],
 "On te demande la <b>pente</b> ou l’<b>équation</b> ? La pente seule, c’est juste $f'(x^\"*\")$.");
calc("s5", XT4("ex. 5", 1), "tan der", 9, `Approximation linéaire.`,
 [["$f(x) = (3x^2 + 2)/(2x + 3)$ en $x^\"*\" = 2$ : $f_(lin)(x)$ ?", [["f_lin(x) =", "8/7*x-2/7"]], `$f(2) = 14/7 = 2$. $f'(x) = (6x^2 + 18x - 4)/((2x+3)^2)$, donc $f'(2) = 56/49 = 8/7$.`],
  ["$g(x) = x^2 e^(-x)$ en $x^\"*\" = 0$ : $g_(lin)(x)$ ?", [["g_lin(x) =", 0]], `$g(0) = 0$ et $g'(x) = x e^(-x) (2 - x)$, donc $g'(0) = 0$ : fonction constante nulle.`],
  ["Pour quelles valeurs de $x$ le graphe de $g$ a-t-il une tangente horizontale ?", [["x", { set:[[0],[2]], n:["x"] }]], `$x e^(-x)(2 - x) = 0$, et $e^(-x)$ n’est jamais nul.`]],
 "Tangente horizontale : dérivée nulle.");
calc("r3", XY4("ex. 3 et 5"), "tan der", 16, `Tangentes et approximations linéaires.`,
 [["1) $F(x) = x e^x - ln(x)$ en 1 : $F_(lin)(x)$ ?", [["F_lin(x) =", "(2e-1)x+1-e"]], `$F(1) = e$, $F'(x) = e^x + x e^x - 1/x$, donc $F'(1) = 2e - 1$.`],
  ["2) $F(x) = x^2/(x^2 + 2)$ en 1 : pente et $F_(lin)(x)$ ?", [["Pente", "4/9"], ["F_lin(x) =", "4/9*x-1/9"]], `$F'(x) = (4x)/((x^2+2)^2)$ ; $F(1) = 1/3$.`],
  ["3) $F(x) = 3x^2 - 4 ln(x)$ : où la tangente est-elle parallèle à $10x - y = 7$ ? Et $F_(lin)$ en ce point ?", [["x", { set:[[2]], n:["x"] }], ["F_lin(x) =", "10x-8-4ln(2)"]], `$6x - 4/x = 10$ donne $3x^2 - 5x - 2 = 0$ : $x = 2$ ou $x = -1/3$, rejeté car il faut $x > 0$.`],
  ["4) $F(x) = x^4 + 7x^3 + 5x^2 - 32x - 30$ en $-2$ : pente et $F_(lin)(x)$ ?", [["Pente", 0], ["F_lin(x) =", 14]], `$F'(-2) = -32 + 84 - 20 - 32 = 0$ : tangente horizontale $y = 14$.`],
  ["5) $F(x) = x log_3(x) 3^x$ en 1 : pente ?", [["Pente", "3/ln(3)"]], `Seul le terme où l’on dérive $log_3(x)$ survit, car $log_3(1) = 0$.`]],
 "Droites parallèles : mêmes pentes. N’oublie pas le domaine pour rejeter une solution.");

/* ---------- EXTREMA ---------- */
calc("s4a", XT4("exemple 4.1.3 et ex. 4 a) à c)", 0), "ext der", 12, `Extrema d’une fonction d’une variable.`,
 [["$F(x) = x^3 - 3x + 1$", [["Minimum : x =", 1], ["Maximum : x =", -1]], `$3x^2 - 3 = 0$. $F''(x) = 6x$ : $F''(1) = 6 > 0$ et $F''(-1) = -6 < 0$.`],
  ["a) $f(x) = x^2 + 6x + 5$", [["Minimum : x =", -3]], `$2x + 6 = 0$ et $f'' = 2 > 0$.`],
  ["b) $f(x) = x^3 - 6x^2 + 3x + 12$", [["Minimum : x =", "2+sqrt(3)"], ["Maximum : x =", "2-sqrt(3)"]], `$x^2 - 4x + 1 = 0$. $f''(x) = 6x - 12$, qui vaut $+-6 sqrt(3)$.`],
  ["c) $f(x) = x^2 e^(-x)$", [["Minimum : x =", 0], ["Maximum : x =", 2]], `$f' = x(2-x) e^(-x)$. $f'' = (x^2 - 4x + 2) e^(-x)$ : $f''(0) = 2$ et $f''(2) = -2 e^(-2)$.`]],
 "f′ = 0 donne les candidats, le signe de f″ décide.");
calc("s4b", XT4("ex. 4 d) et e)", 0), "ext der", 7, `Extrema.`,
 [["d) $f(x) = x^2 ln(x)$, avec $x > 0$", [["Minimum : x =", "e^(-1/2)"]], `$2x ln(x) + x = x(2 ln(x) + 1) = 0$. $x = 0$ est exclu, donc $ln(x) = -1/2$. $f''(x) = 2 ln(x) + 3 = 2 > 0$.`],
  ["e) $f(x) = e^(-x^2)$", [["Maximum : x =", 0]], `$f' = -2x e^(-x^2)$. $f''(0) = -2 < 0$.`]],
 "Vérifie toujours que le candidat appartient au domaine.");
calc("r4", XY4("ex. 4"), "ext der", 13, `Extrema. Donne les ensembles de solutions.`,
 [["1) $16 - x^2$", [["Maximum : x =", 0]], `$f'' = -2$.`],
  ["2) $x^4 + x^3 - 5x^2 + 1$", [["Minima", { set:[[-2],["5/4"]], n:["x"] }], ["Maximum : x =", 0]], `$x(4x^2 + 3x - 10) = 0$, $Δ = 169$. $f'' = 12x^2 + 6x - 10$ : 26 en − 2, − 10 en 0, 16,25 en 5/4.`],
  ["3) $x^2 e^(-4x^2)$", [["Maxima", { set:[["-1/2"],["1/2"]], n:["x"] }], ["Minimum : x =", 0]], `$f' = 2x(1 - 4x^2) e^(-4x^2)$.`],
  ["4) $e + ln(x)$", [["Extrema", { set:[], n:["x"] }]], `$1/x$ ne s’annule jamais : ni minimum, ni maximum.`],
  ["5) $x ln(x)$", [["Minimum : x =", "1/e"]], `$ln(x) + 1 = 0$, et $f'' = 1/x > 0$.`]],
 "Pas de solution à f′ = 0 : pas d’extremum (sur un domaine ouvert).");

/* ---------- ÉLASTICITÉ ---------- */
calc("s6", XT4("ex. 6 et 7", 0), "ela", 11, `Élasticité-arc et élasticité-point.`,
 [["$z = v^2 - v$, $v^\"*\" = 10$ : élasticité-arc pour $Δv = 1$ ; 0,1 ; 0,01 ?", [["Δv = 1", "20/9"], ["Δv = 0,1", "191/90"], ["Δv = 0,01", "1901/900"]], `$z^"*" = 90$. Par exemple, $(20/90)/(1/10) = 20/9 ≈ 2,222$.`],
  ["Élasticité-point en 10 ?", [["ε", "19/9"]], `$F'(10)*10/90 = 19*10/90 = 2,111…$ : la limite des trois valeurs précédentes.`],
  ["$y = 1,25 x^4$, $x^\"*\" = 20$ : élasticité-arc pour $Δx = 0,2$, puis élasticité-point ?", [["Arc", 4.0604], ["Point", 4]], `$(1,01^4 - 1)/(0,01)$ ; et l’exposant, 4, pour un modèle puissance.`]],
 `Élasticité-point : $F'(x^"*") * x^"*"/(F(x^"*"))$. C’est la formule que tu utilises en micro.`);
calc("r6", XY4("ex. 6"), "ela", 13, `Élasticité de type point.`,
 [["1) $y = e + 2t^3$ en $t^\"*\" = 4$", [["ε", "384/(e+128)"]], `$6*16 = 96$, puis $96*4/(e+128) ≈ 2,94$.`],
  ["2) $z = log(x) + β^2$ en $x^\"*\" = 10$", [["ε =", "1/(ln(10)*(1+β^2))"]], `$1/(10 ln(10)) * 10/(1 + β^2)$.`],
  ["3) $z = α t^5$ en 1 et 4) $y = 1/(root(3)(x))$ en 1", [["3)", 5], ["4)", "-1/3"]], `Modèles puissance : l’élasticité est l’exposant.`],
  ["5) $y = 4^x$ en $x^\"*\" = -2$", [["ε", "-2ln(4)"]], `$4^x ln(4) * x/4^x = x ln(4)$.`],
  ["6) $z = e + β s$ en $s^\"*\" = e$", [["ε =", "β/(1+β)"]], `$β*e/(e + β e)$ : simplifie par $e$.`]],
 "Modèle puissance : élasticité = exposant, sans calcul. Sinon, applique la formule.");

/* ---------- DÉRIVÉES PARTIELLES ---------- */
const X2o = ["∂²f/∂x₁² =", "∂²f/∂x₂∂x₁ =", "∂²f/∂x₂² ="];
calc("s8a", XT4("ex. 8, n° 1 et 2", 1), "par der", 11, `Dérivées partielles du 1er et du 2e ordre.`,
 [["1) $f = x_1^3 + x_2^3 - 3x_1 x_2 + 5$, premier ordre", [["∂f/∂x₁ =", "3x1^2-3x2"], ["∂f/∂x₂ =", "3x2^2-3x1"]], `Pour $x_1$, on traite $x_2$ comme un nombre : $x_2^3$ disparaît, $-3x_1 x_2$ donne $-3x_2$.`],
  ["1) deuxième ordre", [[X2o[0], "6x1"], [X2o[1], -3], [X2o[2], "6x2"]], `La dérivée croisée est la même dans les deux ordres.`],
  ["2) $f = e^(x_1^2 + x_2^2)$, premier ordre", [["∂f/∂x₁ =", "2x1*e^(x1^2+x2^2)"], ["∂f/∂x₂ =", "2x2*e^(x1^2+x2^2)"]], `$(e^F)' = e^F F'$.`],
  ["2) deuxième ordre", [[X2o[0], "(4x1^2+2)*e^(x1^2+x2^2)"], [X2o[1], "4x1*x2*e^(x1^2+x2^2)"], [X2o[2], "(4x2^2+2)*e^(x1^2+x2^2)"]], `Pour la première, c’est un produit : $2x_1 * e^F$.`]],
 "Dérivée partielle : une seule variable bouge, les autres sont des constantes.");
calc("s8b", XT4("ex. 8, n° 3 et 4", 1), "par der", 10, `Dérivées partielles du 1er et du 2e ordre.`,
 [["3) $f = x_1/x_2 + x_2 ln(x_1)$, premier ordre", [["∂f/∂x₁ =", "1/x2+x2/x1"], ["∂f/∂x₂ =", "-x1/x2^2+ln(x1)"]], `$x_1/x_2 = x_1 x_2^(-1)$ : par rapport à $x_2$, on obtient $-x_1 x_2^(-2)$.`],
  ["3) deuxième ordre", [[X2o[0], "-x2/x1^2"], [X2o[1], "-1/x2^2+1/x1"], [X2o[2], "2x1/x2^3"]], `Dérive les résultats précédents.`],
  ["4) $f = ln(x_1 x_2)$ : premier et deuxième ordre", [["∂f/∂x₁ =", "1/x1"], ["∂f/∂x₂ =", "1/x2"], [X2o[0], "-1/x1^2"], [X2o[1], 0]], `$ln(x_1) + ln(x_2)$ : chaque terme ne dépend que d’une variable, donc la croisée est nulle.`]],
 "Simplifie les logs avant de dériver.");
calc("s8c", XT4("ex. 8, n° 5, et ex. 9", 1), "par der", 14, `Dérivées partielles.`,
 [["5) $f = e^(x_1 x_2^2) + x_1 ln(x_2 x_3^3)$, premier ordre", [["∂f/∂x₁ =", "x2^2*e^(x1*x2^2)+ln(x2)+3ln(x3)"], ["∂f/∂x₂ =", "2x1*x2*e^(x1*x2^2)+x1/x2"], ["∂f/∂x₃ =", "3x1/x3"]], `$ln(x_2 x_3^3) = ln(x_2) + 3 ln(x_3)$.`],
  ["5) deuxième ordre (choix)", [["∂²f/∂x₁² =", "x2^4*e^(x1*x2^2)"], ["∂²f/∂x₂∂x₁ =", "2x1*x2^3*e^(x1*x2^2)+2x2*e^(x1*x2^2)+1/x2"], ["∂²f/∂x₂² =", "4x1^2*x2^2*e^(x1*x2^2)+2x1*e^(x1*x2^2)-x1/x2^2"], ["∂²f/∂x₃∂x₁ =", "3/x3"], ["∂²f/∂x₃² =", "-3x1/x3^2"], ["∂²f/∂x₃∂x₂ =", 0]], `Pour la croisée, dérive $x_2^2 e^(x_1 x_2^2)$ comme un produit.`],
  ["Ex. 9 : $F(x ; s) = s/x sqrt(s^2 + 1)$. Dérivée croisée ?", [["∂²F/∂x∂s =", "-(2s^2+1)/(x^2*sqrt(s^2+1))"]], `$(∂F)/(∂s) = 1/x (sqrt(s^2+1) + s^2/(sqrt(s^2+1))) = (2s^2+1)/(x sqrt(s^2+1))$, puis on dérive $1/x$.`]],
 "Trois variables : 3 dérivées premières, 9 secondes, mais seulement 6 différentes.");
calc("r7", XY4("ex. 7, 8 et 9"), "par der", 15, `Dérivées partielles.`,
 [["$f = 2x_1^2 x_2$", [["∂f/∂x₁ =", "4x1*x2"], ["∂f/∂x₂ =", "2x1^2"], [X2o[0], "4x2"], [X2o[1], "4x1"], [X2o[2], 0]], `$2x_1^2$ ne contient pas $x_2$ : la dernière est nulle.`],
  ["$f = (x_1^2 + 2x_2)^5$", [["∂f/∂x₁ =", "10x1*(x1^2+2x2)^4"], ["∂f/∂x₂ =", "10(x1^2+2x2)^4"], [X2o[0], "10(x1^2+2x2)^4+80x1^2*(x1^2+2x2)^3"], [X2o[1], "80x1*(x1^2+2x2)^3"], [X2o[2], "80(x1^2+2x2)^3"]], `$5(…)^4 * 2x_1$ et $5(…)^4 * 2$.`],
  ["$f = ln((x_1^2 + 2x_2)^5)$", [["∂f/∂x₁ =", "10x1/(x1^2+2x2)"], ["∂f/∂x₂ =", "10/(x1^2+2x2)"], [X2o[0], "(20x2-10x1^2)/(x1^2+2x2)^2"], [X2o[1], "-20x1/(x1^2+2x2)^2"], [X2o[2], "-20/(x1^2+2x2)^2"]], `Commence par $5 ln(x_1^2 + 2x_2)$.`],
  ["$f = e^(7 - 4x_2) + x_1$", [["∂f/∂x₁ =", 1], ["∂f/∂x₂ =", "-4e^(7-4x2)"], [X2o[2], "16e^(7-4x2)"], [X2o[1], 0]], `Les deux variables sont séparées : croisée nulle.`]],
 "Contrôle gratuit : calcule la dérivée croisée dans les deux ordres, elle doit être identique.");
calc("r10", XY4("ex. 10"), "par der", 14, `Dérivées croisées.`,
 [["1) $f(x ; u) = u^x sqrt(x^2 + 1)$ : $(∂^2 f)/(∂x ∂u)$ ?", [["=", "u^(x-1)*sqrt(x^2+1)+x*u^(x-1)*ln(u)*sqrt(x^2+1)+u^(x-1)*x^2/sqrt(x^2+1)"]], `D’abord $u$ : $x u^(x-1) sqrt(x^2+1)$ (puissance). Puis $x$ : produit de trois facteurs.`],
  ["2) $f(s ; u) = s^2 ln(u) + s ln(s) e^(s u)$ : $(∂^2 f)/(∂s ∂u)$ ?", [["=", "2s/u+2s*ln(s)*e^(s*u)+s*e^(s*u)+s^2*ln(s)*u*e^(s*u)"]], `D’abord $u$ : $s^2/u + s^2 ln(s) e^(s u)$.`],
  ["3) $f(x ; u) = log(x^2) 10^u$ : $(∂^2 f)/(∂x ∂u)$ ?", [["=", "2*10^u/x"]], `$2 log(x) 10^u$ : les facteurs $ln(10)$ se simplifient.`],
  ["4) $f(t ; s) = ln(2^t + 3^s)$ : $(∂^2 f)/(∂t ∂s)$ ?", [["=", "-2^t*3^s*ln(2)*ln(3)/(2^t+3^s)^2"]], `$(∂f)/(∂s) = (3^s ln(3))/(2^t + 3^s)$, puis règle $-(c G')/G^2$.`]],
 "$∂^2 f // (∂x ∂u)$ : on commence par la variable la plus à droite, $u$. L’ordre ne change pas le résultat, mais il peut simplifier le calcul.");

/* ---------- APPROXIMATION À PLUSIEURS VARIABLES ---------- */
calc("s10", XT4("exercice résolu, ex. 10 et 11", 1), "lin par", 18, `Fonction approximation linéaire (plan tangent).`,
 [["$F = x_2^2 e^(2x_1 + x_2) + x_1^3 x_2$ en $(1 ; -2)$", [["∂F/∂x₁", 2], ["∂F/∂x₂", 1], ["F_lin =", "2x1+x2+2"]], `$F(1 ; -2) = 4 - 2 = 2$. $(∂F)/(∂x_1) = 2x_2^2 e^(…) + 3x_1^2 x_2 = 8 - 6$. $(∂F)/(∂x_2) = 2x_2 e^(…) + x_2^2 e^(…) + x_1^3 = -4 + 4 + 1$.`],
  ["a) $G = (z_1^2 + z_2^3) e^(z_3)$ en $(2 ; 1 ; 0)$", [["G_lin =", "4z1+3z2+5z3-6"]], `$G = 5$ ; dérivées 4, 3 et 5 : $5 + 4(z_1-2) + 3(z_2-1) + 5z_3$.`],
  ["b) $H = x_1^3 ln(x_2^2) + x_1 x_2 x_3^3$ en $(3 ; e ; 1)$ : les trois dérivées partielles ?", [["∂H/∂x₁", "54+e"], ["∂H/∂x₂", "54/e+3"], ["∂H/∂x₃", "9e"]], `$H = 54 + 3e$. $H_(lin) = (54+e) x_1 + (54/e + 3) x_2 + 9e x_3 - 162 - 12e$.`],
  ["Ex. 11 : $F(s ; t) = s (ln(s t^2 + 1))/t^3$ en $(1 ; 1)$", [["F(1 ; 1)", "ln(2)"], ["∂F/∂s", "ln(2)+1/2"], ["∂F/∂t", "1-3ln(2)"]], `$F_(lin) = 3 ln(2) - 3/2 + (ln(2) + 1/2) s + (1 - 3 ln(2)) t$.`]],
 "Trois ingrédients : la valeur, les dérivées au point, les écarts $(x_i - x_i^\"*\")$.");
calc("r11", XY4("ex. 11"), "lin par", 15, `Fonctions approximation linéaire.`,
 [["1) $s/t^3$ en $(1 ; 1)$", [["f_lin =", "s-3t+3"]], `Valeur 1, dérivées 1 et − 3.`],
  ["2) $(ln(s))/t$ en $(e ; 1)$", [["f_lin =", "s/e-t+1"]], `Valeur 1, dérivées $1/e$ et $-1$.`],
  ["3) $x^2 ln(x + y 2^y)$ en $(e ; 0)$", [["f_lin =", "3e*x+e*y-2e^2"]], `Valeur $e^2$. $(∂f)/(∂x) = 2x ln(…) + x^2/(…) = 3e$. $(∂f)/(∂y) = x^2 (2^y + y 2^y ln(2))/(…) = e$.`],
  ["4) $ln(2^x + 3^s)$ en $(1 ; 2)$ : dérivées partielles ?", [["∂f/∂x", "2ln(2)/11"], ["∂f/∂s", "9ln(3)/11"]], `Valeur $ln(11)$, car $2 + 9 = 11$.`],
  ["5) $x^3 2^y log_3(z)$ en $(1 ; 2 ; 3)$ : dérivées partielles ?", [["∂f/∂x", 12], ["∂f/∂y", "4ln(2)"], ["∂f/∂z", "4/(3ln(3))"]], `Valeur $1*4*1 = 4$. $f_(lin) = 12x + 4 ln(2) y + 4/(3 ln(3)) z - (8 + 8 ln(2) + 4/(ln(3)))$.`]],
 "Remplace d’abord dans la fonction, dérive ensuite, remplace enfin dans les dérivées.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Puissance d’un logarithme", "der",
 `Quelle est la dérivée de $ln^3(x)$ ?`,
 ["$3/x$","$3 ln^2(x)$","$(3 ln^2(x))/x$","$(3 ln(x))/x$","$1/x^3$"], 2,
 `$(F^3)' = 3F^2 F'$ avec $F = ln(x)$ et $F' = 1/x$.`,
 ["C’est la dérivée de $ln(x^3)$.","Il manque le facteur $F' = 1/x$.","Bonne réponse.","L’exposant doit descendre à 2, pas à 1.","On ne met pas l’argument au cube."],
 "$ln^3(x) = (ln(x))^3$, alors que $ln(x^3) = 3 ln(x)$.");
qcm("p2", "P|Constante cachée", "der",
 `Soit $h(z) = z^2 ln(k)$, où $k > 0$ est un paramètre. Que vaut $h'(z)$ ?`,
 ["$2z ln(k)$","$z^2/k$","$(2z)/k$","$2z ln(k) + z^2/k$","$2 ln(k)$"], 0,
 `$ln(k)$ est une constante : elle reste en facteur.`,
 ["Bonne réponse.","On a dérivé par rapport à $k$.","On a dérivé les deux facteurs.","Règle du produit inutile : $k$ n’est pas la variable.","C’est la dérivée seconde."],
 "Le nom de la fonction te dit la variable : $h(z)$, donc z.");
qcm("p3", "P|Dérivée nulle", "ext tan",
 `$f'(x^"*") = 0$. Que peut-on affirmer à coup sûr ?`,
 ["$x^\"*\"$ est un maximum local","$x^\"*\"$ est un minimum local","$f$ s’annule en $x^\"*\"$","La tangente est horizontale","$f$ est constante partout"], 3,
 `La dérivée est la pente de la tangente. Pour conclure à un extremum, il faut le signe de $f''$ : avec $f(x) = x^3$, $f'(0) = 0$ sans extremum.`,
 ["Il faut encore $f'' < 0$.","Il faut encore $f'' > 0$.","C’est $f'$ qui s’annule, pas $f$.","Bonne réponse.","Il faudrait $f' = 0$ partout."],
 "f′ = 0 est nécessaire, pas suffisant.");
qcm("p4", "P|Élasticité d’un modèle puissance", "ela",
 `La demande est $Q = 5 P^(-2)$. Que vaut l’élasticité-prix au point $P = 3$ ?`,
 ["$-10/27$","$-2/3$","$-6$","$5$","$-2$"], 4,
 `$Q' * P/Q = -10 P^(-3) * P/(5 P^(-2)) = -2$, quel que soit P.`,
 ["C’est la dérivée $Q'(3)$.","Il ne reste aucun P dans le résultat.","On a multiplié par P sans diviser par Q.","C’est le coefficient.","Bonne réponse."],
 "Modèle puissance : l’élasticité est l’exposant.");
qcm("p5", "P|Dérivée croisée", "par",
 `Soit $f(x_1 ; x_2) = x_1^3 x_2^2$. Que vaut $(∂^2 f)/(∂x_1 ∂x_2)$ ?`,
 ["$3x_1^2 x_2^2$","$6 x_1^2 x_2$","$2x_1^3 x_2$","$6 x_1 x_2^2$","$5 x_1^2 x_2$"], 1,
 `$(∂f)/(∂x_2) = 2x_1^3 x_2$, puis on dérive par rapport à $x_1$ : $6x_1^2 x_2$.`,
 ["C’est $∂f // ∂x_1$.","Bonne réponse.","C’est $∂f // ∂x_2$.","C’est la dérivée seconde par rapport à $x_1$.","On multiplie les exposants, on ne les additionne pas."],
 "Croisée : dérive une fois par rapport à chaque variable.");
qcm("p6", "P|Taux de variation", "ela",
 `Que représente $F'(x^"*")$ pour le modèle $y = F(x)$ ?`,
 ["Le taux de variation instantané","Le taux de variation moyen","L’élasticité-arc","L’élasticité-point","La variation absolue de y"], 0,
 `C’est la limite de $(Δy)/(Δx)$ quand $Δx$ tend vers 0.`,
 ["Bonne réponse.","C’est $(Δy)/(Δx)$, sans limite.","C’est un rapport de variations relatives.","Il faut encore multiplier par $x^\"*\"//y^\"*\"$.","C’est $F(x^\"*\"+Δx) - F(x^\"*\")$."],
 "Moyen : entre deux points. Instantané : en un point.");
qcm("p7", "P|Exponentielle de base quelconque", "der",
 `Quelle est la dérivée de $2^(3x)$ ?`,
 ["$3x * 2^(3x-1)$","$2^(3x) ln(2)$","$3 * 2^(3x)$","$3 * 2^(3x) ln(2)$","$2^(3x) ln(3)$"], 3,
 `$(a^F)' = a^F ln(a) F'$, avec $a = 2$ et $F' = 3$.`,
 ["Règle de la puissance : fausse quand la variable est dans l’exposant.","Il manque $F' = 3$.","Il manque $ln(2)$.","Bonne réponse.","C’est $ln$ de la base, pas de 3."],
 "Variable en exposant : jamais la règle $m x^(m-1)$.");
qcm("p8", "P|Quelle règle ?", "der",
 `Pour dériver $f(x) = 7/(x^2+1)$, quelle expression est correcte ?`,
 ["$7/(2x)$","$(14x)/((x^2+1)^2)$","$(-14x)/((x^2+1)^2)$","$(-7)/((x^2+1)^2)$","$(-14x)/(x^2+1)$"], 2,
 `$(c/G)' = -(c G')/G^2$ : $-(7*2x)/((x^2+1)^2)$.`,
 ["On ne dérive pas numérateur et dénominateur séparément.","Le signe moins est oublié.","Bonne réponse.","Il manque $G' = 2x$.","Le dénominateur doit être au carré."],
 "Constante sur fonction : signe moins, dénominateur au carré.");
calc("p9", "P|Élasticité d’une demande linéaire", "ela der", 6,
 `La demande est $Q = 120 - 3P$.`,
 [["Élasticité-prix au point $P = 10$ ?", [["ε", "-1/3"]], `$Q = 90$ et $Q' = -3$ : $-3*10/90$.`],
  ["À quel prix l’élasticité vaut-elle $-1$ ?", [["P", 20]], `$-3P/(120 - 3P) = -1$ donne $3P = 120 - 3P$.`]],
 "Sur une droite, l’élasticité change en chaque point ; elle vaut − 1 au milieu.");
calc("p10", "P|Tangente et maximum", "tan ext der", 9,
 `Soit $f(x) = (ln(x))/x$, avec $x > 0$.`,
 [["Équation de la tangente en $x^\"*\" = 1$ ?", [["y =", "x-1"]], `$f'(x) = (1 - ln(x))/x^2$ ; $f(1) = 0$, $f'(1) = 1$.`],
  ["Abscisse du maximum et valeur maximale ?", [["x", "e"], ["f(x)", "1/e"]], `$ln(x) = 1$. $f''(x) = (2 ln(x) - 3)/x^3$, donc $f''(e) = -1/e^3 < 0$.`]],
 "Quotient : (haut dérivé × bas) − (haut × bas dérivé), sur bas au carré.");
calc("p11", "P|Coût marginal minimal", "ext der", 8,
 `Le coût total est $C(Q) = Q^3 - 6Q^2 + 15Q + 8$.`,
 [["Coût marginal $C'(Q)$ et quantité qui le minimise ?", [["C′(Q) =", "3q^2-12q+15"], ["Q", 2]], `$C''(Q) = 6Q - 12 = 0$, et $C'''(Q) = 6 > 0$.`],
  ["Valeur du coût marginal minimal ?", [["Cm", 3]], `$12 - 24 + 15 = 3$.`]],
 "Le minimum du coût marginal est l’extremum de $C'$ : on annule $C''$.");
calc("p12", "P|Productivités marginales", "par", 9,
 `$Q = 10 K^(1/2) L^(1/2)$, avec $K = 16$ et $L = 25$.`,
 [["Productivités marginales du capital et du travail ?", [["∂Q/∂K", 6.25], ["∂Q/∂L", 4]], `$5 sqrt(L/K) = 5*5/4$ et $5 sqrt(K/L) = 5*4/5$.`],
  ["De combien Q augmente-t-elle, environ, si L passe de 25 à 25,5 ?", [["ΔQ ≈", 2]], `$4*0,5 = 2$. (Exactement : 1,99.)`]],
 "Productivité marginale = dérivée partielle de la production.");
calc("p13", "P|Approcher une racine sans calculatrice", "tan", 5,
 `Utilise l’approximation linéaire de $f(x) = sqrt(x)$ en $x^"*" = 100$.`,
 [["Valeur approchée de $sqrt(102)$ ?", [["≈", 10.1]], `$10 + 1/20*2 = 10,1$. Valeur exacte : 10,0995.`]],
 "Choisis $x^\"*\"$ proche et facile à calculer.");
calc("p14", "P|Retrouver des paramètres", "tan der", 7,
 `La tangente au graphe de $f(x) = α x^2 + β x$ en $x^"*" = 1$ est $y = 5x - 3$.`,
 [["Que valent $α$ et $β$ ?", [["α", 3], ["β", -1]], `$f(1) = α + β = 2$ (la droite passe par (1 ; 2)) et $f'(1) = 2α + β = 5$.`]],
 "Une tangente donne deux informations : la valeur et la pente.");
calc("p15", "P|Approximation à deux variables", "lin par", 8,
 `Soit $f(x_1 ; x_2) = x_1^2 x_2$, au départ de $(3 ; 2)$.`,
 [["$f_(lin)(x_1 ; x_2)$ ?", [["f_lin =", "12x1+9x2-36"]], `$18 + 12(x_1 - 3) + 9(x_2 - 2)$.`],
  ["Compare $f_(lin)(3,1 ; 1,9)$ à la valeur exacte.", [["f_lin", 18.3], ["f exact", 18.259]], `$18 + 1,2 - 0,9 = 18,3$ ; $9,61*1,9 = 18,259$.`]],
 "Évalue l’approximation sous la forme « valeur + dérivée × écart » : c’est plus rapide que la forme développée.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Dériver", [
 ["Fonctions de base",1,`${tb("Fonction|Dérivée","$c$|$0$","$x^m$|$m x^(m-1)$","$e^x$|$e^x$","$a^x$|$a^x ln(a)$","$ln(x)$|$1/x$","$log_a(x)$|$1/(x ln(a))$","$sqrt(x)$|$1/(2 sqrt(x))$")}`],
 ["Règles générales",1,`${tb("Forme|Dérivée","$F + G$|$F' + G'$","$c F$|$c F'$","$F G$|$F' G + F G'$","$F/G$|$(F' G - F G')/G^2$","$F^m$|$m F^(m-1) F'$","$e^F$|$e^F F'$","$a^F$|$a^F ln(a) F'$","$ln(F)$|$F'/F$","$log_a(F)$|$F'/(F ln(a))$","$c/G$|$-(c G')/G^2$")}`],
 ["Composée",1,`<p>$(G ∘ F)'(x) = G'(F(x)) * F'(x)$. On dérive couche par couche, de l’extérieur vers l’intérieur, et on multiplie.</p>`],
 ["Simplifier d’abord",1,`<ul><li>Racine : passe en exposant.</li><li>Logarithme : développe ($ln(a b)$, $ln(a^n)$).</li><li>Polynôme : développe si c’est court.</li><li>Constante au dénominateur : c’est un coefficient.</li></ul>`] ]);
syn("2. Tangente et approximation linéaire", [
 ["Nombre dérivé",1,`<p>$F'(x^"*") = lim_(Δx->0) (F(x^"*"+Δx) - F(x^"*"))/(Δx)$ : la <b>pente</b> de la tangente en $(x^"*" ; F(x^"*"))$.</p>`],
 ["Équation de la tangente",1,`$$y = F(x^"*") + F'(x^"*") (x - x^"*")$$<p>C’est aussi le graphe de la <b>fonction approximation linéaire</b> $F_(lin)$.</p>`,[{ xy:1, t:"La tangente touche la courbe au point x*", x:[0,4], y:[0,5], xl:"x", yl:"y", noTick:1, tx:[[2,"x*"]], ty:[[2,"F(x*)"]], items:[["f","D","F",x => .5 * x * x,0,3.2],["f","O","tangente",x => 2 * x - 2,1,3.5],["p",2,2,"",1]] }]],
 ["À quoi ça sert",0,`<p>Près de $x^"*"$, $F(x) ≈ F_(lin)(x)$. Plus on s’éloigne, plus l’erreur grandit.</p><p>Approximation quadratique (séance 8) : on ajoute $1/2 F''(x^"*") (x - x^"*")^2$.</p>`] ]);
syn("3. Extrema", [
 ["Méthode",1,`<ol><li>Calcule $F'$, résous $F'(x) = 0$ dans le domaine.</li><li>Calcule $F''$ en chaque candidat.</li><li>$F'' > 0$ : <b>minimum</b> local. $F'' < 0$ : <b>maximum</b> local.</li></ol>`],
 ["Et si F″ = 0 ?",0,`<p>Ton syllabus de remédiation écrit « ni maximum, ni minimum (point d’inflexion) ». C’est la règle du cours. En toute rigueur, il existe des exceptions ($x^4$ en 0 a un minimum) : regarde alors le signe de $F'$ autour du point.</p>`],
 ["Concavité",0,`<p>$F'' > 0$ : courbe tournée vers le haut. $F'' < 0$ : vers le bas.</p>`] ]);
syn("4. Taux de variation et élasticité", [
 ["Quatre notions à distinguer",1,`${tb("Notion|Formule","Taux de variation moyen|$(Δy)/(Δx)$","Taux de variation instantané|$F'(x^\"*\")$","Élasticité-arc|$((Δy)/(y^\"*\"))/((Δx)/(x^\"*\"))$","Élasticité-point|$F'(x^\"*\") * x^\"*\"/(F(x^\"*\"))$")}`],
 ["Lien",0,`<p>Quand $Δx$ devient très petit, l’arc tend vers le point. Modèle puissance $y = b x^a$ : l’élasticité-point vaut toujours $a$.</p>`] ]);
syn("5. Plusieurs variables", [
 ["Dérivée partielle",1,`<p>$(∂F)/(∂x_i)$ : on dérive par rapport à $x_i$, toutes les autres variables étant des constantes.</p>`],
 ["Deuxième ordre",1,`<p>$(∂^2 F)/(∂x_k ∂x_i) = ∂/(∂x_k) ((∂F)/(∂x_i))$. Les dérivées croisées sont <b>égales</b>.</p>`],
 ["Approximation linéaire",1,`$$F_(lin)(x_1 ; x_2) = F(x^"*") + (∂F)/(∂x_1)(x^"*") (x_1 - x_1^"*") + (∂F)/(∂x_2)(x^"*") (x_2 - x_2^"*")$$<p>Son graphe est le <b>plan tangent</b> (un hyperplan au-delà de deux variables).</p>`] ]);

_c.EXAMS = [ { s:"Interro de novembre", on:"Aucune question", pts:"0", d:"L’interro a eu lieu avant ce chapitre.", v:0 }, { s:"Examen de janvier", on:"À prévoir", pts:"?", d:"Dernière matière vue en TP avant la fin du 1er quadrimestre.", v:0 } ];
_c.PATTERNS = [
 { t:"Dériver une composée à plusieurs couches", n:"Syllabus de TP, séance 8, remédiation", d:"Logarithme d’une racine, puissance d’un logarithme, exponentielle d’un carré : la moitié des fonctions proposées sont de ce type.", ex:["x4-s1b","x4-s1c","x4-r2a"] },
 { t:"Écrire l’approximation linéaire en un point", n:"Séances 8 et 10", d:"Une ou plusieurs variables, avec un point choisi pour que l’exponentielle ou le logarithme se simplifie ($e^0$, $ln(1)$, $ln(e)$).", ex:["x4-s2","x4-s10","x4-r11"] },
 { t:"Toutes les dérivées partielles du 2e ordre", n:"Séance 10", d:"C’est la préparation directe des problèmes d’optimisation du 2e quadrimestre.", ex:["x4-s8a","x4-s8b","x4-s8c"] },
 { t:"Paramètres dans la fonction", n:"Remédiation", d:"α, β ou k se glissent dans l’énoncé pour vérifier que tu sais qui est la variable.", ex:["x4-r1a","x4-r2b","x4-p2"] } ];
_c.TRAPS = [
 ["Calcul","$ln^3(x)$ confondu avec $ln(x^3)$","Le premier est une puissance, le second vaut $3 ln(x)$."],
 ["Calcul","Oublier la dérivée intérieure","Chaque couche ajoute un facteur."],
 ["Calcul","$(2^x)' = x 2^(x-1)$","Variable en exposant : $2^x ln(2)$."],
 ["Signe","$(F' G - F G')$ inversé","Commence toujours par dériver le numérateur."],
 ["Signe","$(1 - 2x)' = 2$","$-2$."],
 ["Énoncé","« Pente » ou « équation de la tangente »","Un nombre dans un cas, une droite dans l’autre."],
 ["Énoncé","Paramètre dérivé par erreur","Seule la lettre entre parenthèses après le nom de la fonction est la variable."],
 ["Raisonnement","f′ = 0, donc extremum","Vérifie le signe de f″."],
 ["Raisonnement","Garder $x = 0$ quand il y a un $ln(x)$","Vérifie le domaine."],
 ["Notation","Écrire $f'$ pour une fonction de deux variables","Écris $∂f // ∂x_1$ : ton correctif barre la notation $f'$."],
 ["Calcul","Élasticité sans diviser par F(x*)","$F'(x^\"*\") * x^\"*\"/(F(x^\"*\"))$."] ];
_c.FORMULAS = [
 ["Dérivée d’un produit","$(F G)' = F' G + F G'$",""],
 ["Dérivée d’un quotient","$(F/G)' = (F' G - F G')/G^2$","$G != 0$"],
 ["Dérivée d’une puissance","$(F^m)' = m F^(m-1) F'$","$m$ constante"],
 ["Dérivée d’une exponentielle","$(a^F)' = a^F ln(a) F'$","$a > 0$, $a != 1$"],
 ["Dérivée d’un logarithme","$(log_a(F))' = F'/(F ln(a))$","$F > 0$"],
 ["Tangente, approximation linéaire","$y = F(x^\"*\") + F'(x^\"*\")(x - x^\"*\")$","F dérivable en x*"],
 ["Minimum local","$F'(x^\"*\") = 0$ et $F''(x^\"*\") > 0$",""],
 ["Maximum local","$F'(x^\"*\") = 0$ et $F''(x^\"*\") < 0$",""],
 ["Élasticité-point","$F'(x^\"*\") * x^\"*\"/(F(x^\"*\"))$","$F(x^\"*\") != 0$"],
 ["Plan tangent","$F(x^\"*\") + (∂F)/(∂x_1)(x_1 - x_1^\"*\") + (∂F)/(∂x_2)(x_2 - x_2^\"*\")$","Dérivées prises au point x*"] ];
_c.COMPARE = [
 { t:"Ne confonds pas", h:["Fonction","Dérivée"], r:[["$ln(x^3)$","$3/x$"],["$ln^3(x)$","$(3 ln^2(x))/x$"],["$x^2$","$2x$"],["$2^x$","$2^x ln(2)$"],["$e^(x^2)$","$2x e^(x^2)$"],["$(e^x)^2$","$2 e^(2x)$"]] },
 { t:"Arc ou point ?", h:["","Arc","Point"], r:[["Entre","deux points","en un point"],["Outil","$Δ$","dérivée"],["Modèle puissance","proche de a","exactement a"]] },
 { t:"Une ou plusieurs variables", h:["","1 variable","2 variables"], r:[["Dérivée","$F'(x)$","$(∂F)/(∂x_1)$ et $(∂F)/(∂x_2)$"],["Objet tangent","droite","plan"],["Dérivées secondes","1","4, dont 3 différentes"]] } ];
_c.REFLEXES = ["Je repère la variable, tout le reste est constant.","Je simplifie avant de dériver.","Une couche = un facteur.","Tangente : valeur + pente × écart.","f′ = 0, puis signe de f″, puis domaine.","Croisées égales : je vérifie."];
_c.CARDS = [
 ["Dérivée de $ln(F)$ ?","$F'/F$"],
 ["Dérivée de $a^x$ ?","$a^x ln(a)$"],
 ["Dérivée de $log_a(x)$ ?","$1/(x ln(a))$"],
 ["Dérivée de $sqrt(F)$ ?","$F'/(2 sqrt(F))$"],
 ["Dérivée de $F/G$ ?","$(F' G - F G')/G^2$"],
 ["Dérivée de $c/G$ ?","$-(c G')/G^2$"],
 ["Équation de la tangente en x* ?","$y = F(x^\"*\") + F'(x^\"*\")(x - x^\"*\")$"],
 ["Que représente F′(x*) sur le graphe ?","La pente de la tangente en x*."],
 ["f′ = 0 et f″ > 0 ?","Minimum local."],
 ["f′ = 0 et f″ < 0 ?","Maximum local."],
 ["Élasticité-point de y par rapport à x ?","$F'(x^\"*\") * x^\"*\"/(F(x^\"*\"))$"],
 ["Élasticité-point de $y = b x^a$ ?","$a$, partout."],
 ["Que deviennent les autres variables dans une dérivée partielle ?","Des constantes."],
 ["Que sait-on des dérivées croisées ?","Elles sont égales."],
 ["Graphe de l’approximation linéaire d’une fonction de 2 variables ?","Le plan tangent."] ];
