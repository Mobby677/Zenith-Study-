/* ===== MATHÉMATIQUES, CHAPITRE 6 (suite) : exercices des syllabus ===== */
suite("x6");
const SGN = v => ({ opt:["+","−"], v }), VAR = v => ({ opt:["croissante","décroissante"], v });

apres("s0i");
calc("s0j", XT6("exercice résolu 6.2, a) et b)"), "int glo", 6,
 `Même fonction : $f(x) = x^4/20 - x^3/15 - (3x^2)/5 + 2$. Que deviennent ses extrema sur ces deux intervalles ?`,
 [["a) Sur $ℝ^+$", [["Max. local : x =", 0], ["Min. global : x =", 3]], `$ℝ^+ = [0 ; +∞[$ : 0 est inclus. C’est un maximum local, non global, car $f$ monte sans limite vers la droite. $f(3) = -1,15$ reste la plus petite valeur.`, X61],
  ["b) Sur $ℝ_0^+$", [["Min. global : x =", 3], ["Maxima", S1([])]], `$ℝ_0^+ = ]0 ; +∞[$ : 0 est exclu, donc il disparaît. Il ne reste que le minimum global.`]],
 "$ℝ^+$ contient 0, $ℝ_0^+$ ne le contient pas : un seul point change, et un extremum disparaît.");

apres("s6");
calc("s6b", XT6("ex. 6 c), classement complet"), "int glo", 7,
 `Soit $h(x) = 1/6 (x^3 - 6x^2 + 9x + 6)$ sur $[-1 ; 5]$.`,
 [["Calcule $h$ aux bornes et aux points stationnaires.", [["h(−1)", "-5/3"], ["h(1)", "5/3"], ["h(3)", 1], ["h(5)", "13/3"]], `$h'(x) = 1/2 (x - 1)(x - 3)$ : les points stationnaires sont 1 et 3. Les bornes − 1 et 5 sont incluses.`],
  ["Classe ces quatre points.", [["Min. global : x =", -1], ["Max. local : x =", 1], ["Min. local : x =", 3], ["Max. global : x =", 5]], `La plus petite valeur est $-5/3$, la plus grande $13/3$. Entre les deux, 1 est un maximum local et 3 un minimum local.`, [{ xy:1, t:"h sur [− 1 ; 5]", x:[-1.8,5.8], y:[-2.4,5], xl:"x", yl:"y", grid:[1,1], items:[["f","D","",x => (x ** 3 - 6 * x * x + 9 * x + 6) / 6,-1,5],["p",-1,-5/3,"min. global",0,[8,14]],["p",1,5/3,"max. local",0],["p",3,1,"min. local",0,[4,18]],["p",5,13/3,"max. global",0,[-8,2]]] }]]],
 "Un tableau à quatre lignes suffit : point, valeur de la fonction, classement. Le graphe se dessine ensuite tout seul.");

apres("r1");
calc("r1b", XY6("exemple de la méthode, étape 4"), "sta glo", 10,
 `Soit $f(x) = x^4 + 2x^3 - 5x^2 + 2$ sur ℝ.`,
 [["Points stationnaires ?", [["x", S1(["-5/2",0,1])]], `$f'(x) = 4x^3 + 6x^2 - 10x = 2x (x - 1)(2x + 5)$.`],
  ["Nature de ces points ?", [["Min. global : x =", "-5/2"], ["Max. local : x =", 0], ["Min. local : x =", 1]], `$f''(x) = 12x^2 + 12x - 10$ vaut 35 en − 5/2, − 10 en 0 et 14 en 1. $f(-5/2) ≈ -21,44$ ; $f(0) = 2$ ; $f(1) = 0$.`, [{ xy:1, t:"x⁴ + 2x³ − 5x² + 2", x:[-3.6,2.2], y:[-24,12], xl:"x", yl:"y", grid:[1,5], items:[["f","D","",x => x ** 4 + 2 * x ** 3 - 5 * x * x + 2,-3.6,2.2],["p",-2.5,-21.4375,"min. global",0],["p",0,2,"max. local",0],["p",1,0,"min. local",0,[4,20]]] }]],
  ["Prouve que 0 n’est pas un maximum global et que 1 n’est pas un minimum global : calcule $f(1,5)$ et $f(-1)$.", [["f(1,5)", 2.5625], ["f(−1)", -4]], `$f(1,5) = 2,5625 > f(0) = 2$ : 0 n’est pas un maximum global. $f(-1) = -4 < f(1) = 0$ : 1 n’est pas un minimum global.`]],
 "Un seul contre-exemple suffit pour prouver qu’un extremum n’est pas global.");
calc("r1c", XY6("exemple de la méthode, étape 5"), "sta inf", 10,
 `Tableau de signes de $f(x) = x^4 - 8x^2 + 4$. Ses points stationnaires sont − 2, 0 et 2.`,
 [["Signe de $f'$ sur chaque intervalle ?", [["]−∞ ; −2[", SGN(1)], ["]−2 ; 0[", SGN(0)], ["]0 ; 2[", SGN(1)], ["]2 ; +∞[", SGN(0)]], `$f'(x) = 4x (x^2 - 4)$. Avant un minimum, la pente est négative ; après, elle est positive. Avant un maximum, c’est l’inverse.`],
  ["Points d’inflexion, puis signe de $f''$ ?", [["Points d’inflexion", S1(["-2/sqrt(3)","2/sqrt(3)"])], ["À gauche du premier", SGN(0)], ["Entre les deux", SGN(1)], ["À droite du second", SGN(0)]], `$f''(x) = 12x^2 - 16$ s’annule en $+-2/(sqrt(3)) ≈ +-1,15$. Courbe convexe : signe +. Courbe concave : signe −.`],
  ["Le maximum en 0 est-il global ? Compare $f(0) = 4$ à $f(5)$. Et compare les deux minima.", [["f(5)", 429], ["f(−2)", -12], ["f(2)", -12]], `$f(5) = 429 > 4$ : 0 est un maximum local, non global. $f(-2) = f(2) = -12$ : les deux minima sont globaux.`, [{ xy:1, t:"Convexe, puis concave, puis convexe", x:[-3.2,3.2], y:[-14,14], xl:"x", yl:"y", grid:[1,5], items:[["f","D","",x => x ** 4 - 8 * x * x + 4,-3.1,3.1],["p",-2,-12,"min",0,[-6,-8]],["p",2,-12,"min",0,[6,-8]],["p",0,4,"max",0],["p",-2 / Math.sqrt(3),-44 / 9,"PI",0],["p",2 / Math.sqrt(3),-44 / 9,"PI",0]] }]]],
 "Entre un minimum et un maximum qui se suivent, il y a toujours un point d’inflexion.");

apres("r2");
calc("r4", XY6("ex. 4"), "sta glo", 8,
 `Prends une feuille et esquisse le graphe d’une fonction $f$ de ℝ dans ℝ qui admet un minimum global en $x^"*" = -1$, un maximum local non global en $x^"*" = 1$, un minimum local non global en $x^"*" = 2$, et telle que $f(0) = 0$. Contrôle ensuite ton dessin.`,
 [["Comment la fonction varie-t-elle sur chaque intervalle ?", [["]−∞ ; −1[", VAR(1)], ["]−1 ; 1[", VAR(0)], ["]1 ; 2[", VAR(1)], ["]2 ; +∞[", VAR(0)]], `On descend vers chaque minimum et on monte vers chaque maximum. La courbe passe par l’origine, et le creux en 2 reste plus haut que celui en − 1.`, [{ xy:1, t:"Une esquisse correcte", x:[-2.4,3.4], y:[-2.4,3.8], xl:"x", yl:"y", grid:[1,1], items:[["f","D","",x => x ** 4 / 4 - 2 * x ** 3 / 3 - x * x / 2 + 2 * x,-2.1,3],["p",-1,-19/12,"min. global",0,[-40,18]],["p",1,13/12,"max. local",0],["p",2,2/3,"min. local",0,[4,20]],["p",0,0,"",0]] }]],
  ["La fonction $f(x) = x^4/4 - (2x^3)/3 - x^2/2 + 2x$ convient. Calcule ses valeurs aux trois points.", [["f(−1)", "-19/12"], ["f(1)", "13/12"], ["f(2)", "2/3"]], `$f'(x) = x^3 - 2x^2 - x + 2 = (x + 1)(x - 1)(x - 2)$. Comme $-19/12 < 2/3$, le minimum en − 1 est bien le minimum global.`]],
 "Pour inventer une fonction, pars de sa dérivée : $f'(x) = (x + 1)(x - 1)(x - 2)$ s’annule exactement où tu veux.");

apres("r7");
calc("r7b", XY6("ex. 7 b), c), d) et 8 b)"), "int glo", 10,
 `Soit $f(x) = x^4 + 2x^3 - 2x^2 + 2$. Points stationnaires : − 2, 0 et 1/2. $f(-4) = 98$, $f(-2) = -6$, $f(0) = 2$, $f(1/2) ≈ 1,81$ et $f(2) = 26$.`,
 [["7 b) Sur $]-4 ; 2]$", [["Min. global : x =", -2], ["Maxima locaux", S1([0,2])], ["Min. local : x =", "1/2"], ["Maximum global", S1([])]], `− 4 est exclu : $f$ s’approche de 98 sans jamais l’atteindre. Le point 2 est inclus, mais il n’est que local.`],
  ["7 c) Sur $[-4 ; 2[$", [["Max. global : x =", -4], ["Min. global : x =", -2], ["Max. local : x =", 0], ["Min. local : x =", "1/2"]], `− 4 est inclus : il redevient le maximum global. 2 est exclu : il disparaît.`],
  ["7 d) Sur $]-4 ; 2[$", [["Min. global : x =", -2], ["Max. local : x =", 0], ["Min. local : x =", "1/2"], ["Maximum global", S1([])]], `Les deux bornes sont exclues : il ne reste que les points stationnaires.`],
  ["8 b) $6x^4 + (20x^3)/3 + 2x^2$ sur $]-1/4 ; 1/4[$", [["Min. global : x =", 0], ["Maxima", S1([])]], `Les autres points stationnaires, − 1/2 et − 1/3, sont hors de l’intervalle, et les bornes sont exclues.`]],
 "Raye d’abord les bornes exclues et les points stationnaires hors de l’intervalle. Compare seulement ce qui reste.");
