/* ===== MATHÉMATIQUES, CHAPITRE 1 (suite) : exemples du cours et exercices des syllabus ===== */
suite("x1");
const OUI = { opt:["oui","non"], v:0 }, NON = { opt:["oui","non"], v:1 }, XE = "|Résolu dans le syllabus";

/* ---------- COURS ---------- */
apres("in-e5");
calc("c-v0", XC + "I.3.1 et I.3.2, variation absolue et variation relative" + XK, "var", 4,
 `Une personne pèse 80 kg au départ. Soit $P$ son poids.`,
 [["Elle pèse ensuite 84 kg : variation absolue et variation relative ?", [["Absolue (kg)", 4], ["Relative (%)", 5]], `$ΔP = P_f - P_i = 84 - 80 = 4$ kg : même unité que $P$. $(ΔP)/(P_i) = 4/80 = 0,05$, soit <b>+ 5 %</b> : aucune unité.`],
  ["Et si elle pèse ensuite 76 kg ?", [["Absolue (kg)", -4], ["Relative (%)", -5]], `$76 - 80 = -4$ kg et $(-4)/80 = -0,05$, soit <b>− 5 %</b>. Une variation peut être négative.`]],
 "Absolue : on soustrait et on garde l’unité. Relative : on divise par la valeur <b>de départ</b>.");

apres("c-v2");
calc("c-e", XC + "I.4.1, le nombre e" + XK, "log var", 6,
 `On place 1 € pendant un an au taux annuel de 100 %. Quand les intérêts sont versés en plusieurs fois, ils sont aussitôt replacés.`,
 [["Combien a-t-on après un an si les intérêts sont versés en 1 fois ? En 2 fois (50 % après 6 mois, puis 50 % en fin d’année) ?", [["1 fois (€)", 2], ["2 fois (€)", 2.25]], `$1 * (1 + 1) = 2$. En deux fois : $1 * 1,5 * 1,5 = (1 + 1/2)^2 = 2,25$.`],
  ["En 4 fois (chaque trimestre) ? En 12 fois (chaque mois) ?", [["4 fois (€)", "(1+1/4)^4"], ["12 fois (€)", "(1+1/12)^12"]], `$(1 + 1/4)^4 = 2,4414$ et $(1 + 1/12)^12 = 2,6130$. Avec un versement par jour : $(1 + 1/365)^365 = 2,7146$.`],
  ["Vers quel nombre tend $(1 + 1/n)^n$ quand $n$ devient très grand ?", [["Limite", "e"]], `Heure par heure, minute par minute, le capital s’approche de <b>e ≈ 2,718</b>. C’est la définition du nombre $e$.`]],
 "$e = lim_(n→∞) (1 + 1/n)^n$ : un capital de 1 € à 100 % par an, avec des intérêts versés en continu.");
calc("c-lg", XC + "I.4.2 et I.4.4, exemples « en classe »" + XK, "log", 9,
 `Calculer sans calculatrice, puis résoudre deux équations.`,
 [["a) $log_2(8)$ ; b) $log_10(100)$ ; c) $log_2(1/4)$ ; d) $log_16(4)$", [["a)", 3], ["b)", 2], ["c)", -2], ["d)", "1/2"]], `Cherche l’exposant à donner à la base : $2^3 = 8$ ; $10^2 = 100$ ; $2^(-2) = 1/4$ ; $16^(1/2) = sqrt(16) = 4$.`],
  ["Pour tout $b > 0$ avec $b != 1$ : a) $log_b(b)$ ; b) $log_b(1)$. Puis : c) $log(1000)$ ; d) $ln(e)$", [["a)", 1], ["b)", 0], ["c)", 3], ["d)", 1]], `$b^1 = b$ et $b^0 = 1$, quelle que soit la base. $log$ est en base 10 et $10^3 = 1000$. $ln$ est en base $e$ et $e^1 = e$.`],
  ["Résoudre $e^(0,01x) = 2$, puis $ln(x) = -1/2$.", [["1re équation : x", "100ln(2)"], ["2e équation : x", "e^(-1/2)"]], `<p>On prend le $ln$ des deux membres : $0,01x = ln(2)$, donc $x = 100 ln(2) ≈ 69,31$.</p><p>On prend l’exponentielle des deux membres : $x = e^(-1/2) = 1/(sqrt(e)) ≈ 0,607$. Cette valeur est positive, comme l’exige $ln(x)$.</p>`]],
 "$log_b(x)$ répond à une seule question : à quel exposant faut-il élever $b$ pour obtenir $x$ ?");

apres("c-e1");
calc("c-sol", XC + "I.6.1 à I.6.3, solutions et équations équivalentes" + XK, "equ", 8,
 `Reconnaître une solution, reconnaître deux équations équivalentes.`,
 [["Soit $2x_1 - 3x_2 + x_3 = 6$. Ces triplets sont-ils des solutions ?", [["(4 ; 2 ; 4)", OUI], ["(3 ; 0 ; 0)", OUI], ["(2 ; 4 ; 4)", NON]], `On remplace : $8 - 6 + 4 = 6$, oui. $6 - 0 + 0 = 6$, oui. $4 - 12 + 4 = -4$, non.`],
  ["Soit $x - 2y + z^2 + 3t = 1$. Que vaut le membre de gauche pour $(x ; y ; z ; t) = (-2 ; 2 ; 2 ; 1)$ ? Est-ce une solution ?", [["Valeur", 1], ["Solution ?", OUI]], `$-2 - 4 + 4 + 3 = 1$ : l’égalité est vérifiée.`],
  ["$2x - y = 1$ et $2y - 4x + 2 = 0$ sont-elles équivalentes ?", [["Équivalentes ?", OUI]], `La première multipliée par − 2 donne $-4x + 2y = -2$, donc $2y - 4x + 2 = 0$. Le facteur n’est pas nul : elles ont les mêmes solutions.`],
  ["On part de $2x = x^2 + 1$. L’équation obtenue est-elle équivalente si on multiplie les deux membres par $x^2 + 2$ ? Et si on les multiplie par $x$ ?", [["Par x² + 2", OUI], ["Par x", NON]], `$x^2 + 2$ n’est jamais nul : équivalente. En revanche $2x^2 = x^3 + x$ admet la solution 0, que l’équation de départ n’a pas ($0 != 1$).`]],
 "On peut multiplier les deux membres par une expression à condition qu’elle ne soit <b>jamais nulle</b>.");
calc("c-pl", XC + "I.6.5, représentation graphique d’une équation à 3 variables" + XK, "equ", 4,
 `Dans l’espace, soit le plan d’équation $x + 2y + 2z = 4$.`,
 [["En quelle valeur coupe-t-il chacun des trois axes ?", [["Axe des x", 4], ["Axe des y", 2], ["Axe des z", 2]], `Sur un axe, les deux autres variables sont nulles : $x = 4$, puis $2y = 4$, puis $2z = 4$. Le plan passe par (4 ; 0 ; 0), (0 ; 2 ; 0) et (0 ; 0 ; 2).`],
  ["Exprime $z$ en fonction de $x$ et $y$.", [["z =", "2-x/2-y"]], `$2z = 4 - x - 2y$, puis on divise par 2. À chaque couple $(x ; y)$ correspond un seul point du plan.`]],
 "Équation linéaire à 3 variables : un plan. Trois points suffisent, ceux où il coupe les axes.");

apres("c-s1");
calc("c-s0", XC + "I.7 et I.8, systèmes résolus par substitution, combinaison et Gauss-Jordan" + XK, "lin sub", 12,
 `Résoudre les systèmes suivants.`,
 [["En $(x ; y)$ :$$sys(x - 2y = 1; 4x + y = 4)$$", [["x", 1], ["y", 0]], `<p><b>Substitution</b> : $x = 2y + 1$, puis $4(2y + 1) + y = 4$, donc $9y = 0$.</p><p><b>Combinaison</b> : $E_2 → E_2 - 4E_1$ donne aussi $9y = 0$, puis $E_1 → 9E_1 + 2E_2$ donne $9x = 9$.</p>`, [{ xy:1, mini:1, t:"Deux droites sécantes", x:[-2,4], y:[-3,4], xl:"x", yl:"y", grid:[1,1], items:[["l","D","x − 2y = 1",[[-2,-1.5],[4,1.5]]],["l","O","4x + y = 4",[[0,4],[1.75,-3]]],["p",1,0,"(1 ; 0)",0]] }]],
  ["En $(x ; y)$ :$$sys(3x + y = 5; 5x + 2y = 9)$$", [["x", 1], ["y", 2]], `<p>Par Gauss-Jordan :</p><ol><li>$aug(3,1|5;5,2|9)$</li><li>$L_2 → 3L_2 - 5L_1$ : $aug(3,1|5;0,1|2)$</li><li>$L_1 → L_1 - L_2$ : $aug(3,0|3;0,1|2)$</li><li>$L_1 → 1/3 L_1$ : $aug(1,0|1;0,1|2)$</li></ol><p>Par substitution : $y = 5 - 3x$, puis $5x + 10 - 6x = 9$, donc $x = 1$.</p>`],
  ["2 équations, 3 variables. Exprime $x$ et $y$ en fonction de $z$ :$$sys(x + y - 2z = 0; x + 2y - z = 1)$$", [["x =", "3z-1"], ["y =", "1-z"]], `$E_2 - E_1$ : $y + z = 1$, donc $y = 1 - z$. Puis $x = 2z - y = 3z - 1$. Une infinité de solutions : $z = 1$ donne (2 ; 0 ; 1), $z = 0$ donne (− 1 ; 1 ; 0).`]],
 "Substitution, combinaison ou Gauss-Jordan : même réponse. Gauss-Jordan ne marche que pour les systèmes <b>linéaires</b>.");

/* ---------- SYLLABUS DE TP ---------- */
apres("c-m");
calc("s0", XS + "Ch. 1, exercice résolu 1.1" + XE, "sub", 7,
 `Résoudre en $(x ; y)$ :$$sys(x + y^2 = 6; x + 2y = 3)$$`,
 [["", [["Solutions", st2([[-3,3],[5,-1]])]], `<ol><li>La seconde équation est linéaire : $x = 3 - 2y$.</li><li>Dans la première : $3 - 2y + y^2 = 6$, donc $y^2 - 2y - 3 = 0$.</li><li>$Δ = 4 + 12 = 16$ : $y = 3$ ou $y = -1$.</li><li>$y = 3$ donne $x = -3$ ; $y = -1$ donne $x = 5$.</li></ol><p>Solutions : <b>(− 3 ; 3)</b> et <b>(5 ; − 1)</b>.</p>`, [{ xy:1, t:"La droite coupe la parabole couchée en deux points", x:[-6,8], y:[-3.5,4.5], xl:"x", yl:"y", grid:[1,1], items:[["l","D","x + y² = 6",Array.from({ length:73 }, (_, i) => { const y = -3.3 + i * .0925; return [6 - y * y, y]; })],["l","O","x + 2y = 3",[[-5.6,4.3],[8,-2.5]]],["p",-3,3,"(− 3 ; 3)",1],["p",5,-1,"(5 ; − 1)",1]] }]]],
 "Isole la variable du premier degré. Une variable au carré laisse souvent deux solutions : n’en oublie aucune.");

/* ---------- SYLLABUS DE REMÉDIATION : 0.4, prérequis ---------- */
apres("r0b");
calc("r0e", XR + "0.4.1, sommes et logarithmes à la calculatrice, n° 16 à 22" + XO, "pre log", 8,
 `Utiliser le symbole de sommation, puis la calculatrice.`,
 [["n° 16. Réécris $1 + 3 + 5 + 7 + 9$ avec le symbole de sommation. Que faut-il écrire après $∑_(i=0)^4$ ? Et après $∑_(i=1)^5$ ?", [["De i = 0 à 4", "2i+1"], ["De i = 1 à 5", "2i-1"]], `$$∑_(i=0)^4 (2i + 1) = 1 + 3 + 5 + 7 + 9 = ∑_(i=1)^5 (2i - 1) = 25$$<p>Vérifie toujours le premier et le dernier terme.</p>`],
  ["Avec la calculatrice : 17) $log(5)$ ; 18) $log(1/5)$ ; 19) $ln(100/3)$ ; 20) $(ln(100))/3$", [["17)", "log(5)"], ["18)", "log(1/5)"], ["19)", "ln(100/3)"], ["20)", "ln(100)/3"]], `$log(1/5) = -log(5)$ : les deux premiers sont opposés. Les deux derniers diffèrent : $ln(100/3) = ln(100) - ln(3)$, ce n’est pas $(ln(100))/3$.`],
  ["21) $(log(4/3))/(log(1/3))$ ; 22) $(ln(4/3))/(ln(1/3))$", [["21)", "ln(4/3)/ln(1/3)"], ["22)", "ln(4/3)/ln(1/3)"]], `Même résultat, environ − 0,262. C’est la formule de changement de base : les deux quotients valent $log_(1/3)(4/3)$, quelle que soit la base utilisée.`]],
 "Un quotient de logarithmes ne dépend pas de la base. Le logarithme d’un quotient est une différence.");
calc("r0f", XR + "0.4.1, logarithmes sans calculatrice, n° 23 à 36" + XO, "pre log", 9,
 `Calculer sans calculatrice.`,
 [["23) $log(1)$ ; 24) $log(10)$ ; 25) $log(100)$ ; 26) $log(0,1)$ ; 27) $log(root(3)(10000))$ ; 28) $10^(log(10))$ ; 29) $10^(log(7))$", [["23)", 0], ["24)", 1], ["25)", 2], ["26)", -1], ["27)", "4/3"], ["28)", 10], ["29)", 7]], `Écris chaque nombre comme une puissance de 10 : $1 = 10^0$ ; $0,1 = 10^(-1)$ ; $root(3)(10^4) = 10^(4/3)$. Enfin, $10^(log(a)) = a$ : les deux fonctions s’annulent.`],
  ["30) $ln(1)$ ; 31) $ln(e)$ ; 32) $ln(e^2)$ ; 33) $ln(1/e)$ ; 34) $ln(root(3)(e^2))$ ; 35) $e^(ln(e))$ ; 36) $e^(ln(7))$", [["30)", 0], ["31)", 1], ["32)", 2], ["33)", -1], ["34)", "2/3"], ["35)", "e"], ["36)", 7]], `Même méthode avec des puissances de $e$ : $1/e = e^(-1)$ ; $root(3)(e^2) = e^(2/3)$ ; $e^(ln(a)) = a$.`]],
 "$log(10^k) = k$ et $ln(e^k) = k$ : ramène tout à une puissance de la base.");
calc("r0g", XR + "0.4.1, équations avec un logarithme, n° 37 à 41" + XO, "pre log equ", 8,
 `Résoudre dans l’ensemble des réels. Tu peux taper la valeur exacte, par exemple <b>1+e</b>.`,
 [["37) $ln(x - e) = 0$ ; 38) $ln(x + e) = -1$", [["37) x", "1+e"], ["38) x", "1/e-e"]], `37) $x - e = e^0 = 1$, donc $x = 1 + e ≈ 3,718$. 38) $x + e = e^(-1)$, donc $x = 1/e - e ≈ -2,350$. Une solution négative est permise : c’est $x + e$ qui doit être positif.`],
  ["39) $ln(x) = log(5)$ ; 40) $log(x) = e$ ; 41) $log(10 - x) = 1$", [["39) x", "e^(log(5))"], ["40) x", "10^e"], ["41) x", 0]], `39) $x = e^(log(5)) ≈ 2,012$. 40) $x = 10^e ≈ 522,735$. 41) $10 - x = 10^1$, donc $x = 0$.`]],
 "Un seul logarithme : applique l’exponentielle de la <b>même base</b> aux deux membres.");
calc("r0h", XR + "0.4.1, équations avec plusieurs logarithmes, n° 42 à 44" + XO, "pre log equ", 12,
 `Résoudre dans l’ensemble des réels.`,
 [["42) $log(2 - x) + log(x + 4) = log(5)$", [["Solutions", { set:[[-3],[1]], n:["x"] }]], `<p>Conditions : $2 - x > 0$ et $x + 4 > 0$, donc $-4 < x < 2$.</p><p>$(2 - x)(x + 4) = 5$ donne $x^2 + 2x - 3 = 0$, $Δ = 16$ : <b>$x = 1$ ou $x = -3$</b>. Les deux respectent les conditions.</p>`],
  ["43) $log(2x - 3) - log(x - 4) = 2log(5)$", [["Solutions", { set:[["97/23"]], n:["x"] }]], `<p>Conditions : $x > 3/2$ et $x > 4$, donc $x > 4$.</p><p>$(2x - 3)/(x - 4) = 5^2 = 25$ donne $2x - 3 = 25x - 100$, donc $x = 97/23 ≈ 4,217$. Cette valeur dépasse 4 : elle convient.</p>`],
  ["44) $log((x - 1)/(x + 1)) - log(x - 1) = 1$", [["Solutions", { set:[], n:["x"] }]], `<p>Conditions : $x - 1 > 0$ et $(x - 1)/(x + 1) > 0$, donc $x > 1$.</p><p>Le membre de gauche vaut $log(1/(x + 1))$ : $1/(x + 1) = 10$, donc $x = -9/10$. Cette valeur est <b>rejetée</b> : aucune solution.</p>`]],
 "D’abord les conditions, ensuite le calcul, enfin le tri des solutions.");

apres("r0c");
calc("r0i", XR + "0.4.3, représentations graphiques, n° 10 à 15" + XO, "pre equ", 10,
 `Représente d’abord sur papier, dans ℝ², les solutions de chaque équation. Réponds ensuite, puis compare ton dessin avec la correction.`,
 [["10) $2x + y + 4 = 0$ ; 13) $2x - y = 0$. Où la première droite coupe-t-elle les axes ? Quelle est la pente de chacune ?", [["10) sur l’axe x", -2], ["10) sur l’axe y", -4], ["10) pente", -2], ["13) pente", 2]], `$y = -2x - 4$ : pente − 2, elle passe par (− 2 ; 0) et (0 ; − 4). $y = 2x$ : pente 2, elle passe par l’<b>origine</b>, car le terme indépendant est nul.`, [{ xy:1, t:"Deux droites obliques", x:[-5,4], y:[-6,5], xl:"x", yl:"y", grid:[1,1], items:[["l","D","2x + y + 4 = 0",[[1,-6],[-4.5,5]]],["l","O","2x − y = 0",[[-3,-6],[2.5,5]]],["p",-2,0,"(− 2 ; 0)",0],["p",0,-4,"(0 ; − 4)",0]] }]],
  ["11) $2x - 10 = 0$ ; 12) $y + 3 = 0$", [["11)", { opt:["droite verticale","droite horizontale","droite oblique"], v:0 }], ["12)", { opt:["droite verticale","droite horizontale","droite oblique"], v:1 }]], `11) $x = 5$, quel que soit $y$ : droite <b>verticale</b>, parallèle à l’axe des $y$. 12) $y = -3$, quel que soit $x$ : droite <b>horizontale</b>, parallèle à l’axe des $x$.`, [{ xy:1, t:"Une seule variable dans l’équation", x:[-3,8], y:[-5,4], xl:"x", yl:"y", grid:[1,1], items:[["l","D","2x − 10 = 0",[[5,-5],[5,4]]],["l","O","y + 3 = 0",[[-3,-3],[8,-3]]]] }]],
  ["14) $y = x^2 - 4x - 5$ ; 15) $x^2 + y = 0$. Donne le sommet de chaque parabole et le sens de sa concavité.", [["14) sommet : x", 2], ["14) sommet : y", -9], ["14) concavité", { opt:["vers le haut","vers le bas"], v:0 }], ["15) sommet : y", 0], ["15) concavité", { opt:["vers le haut","vers le bas"], v:1 }]], `14) Sommet en $x = -b/(2a) = 2$, où $y = 4 - 8 - 5 = -9$. Racines : − 1 et 5. $a = 1 > 0$ : concavité vers le haut. 15) $y = -x^2$ : sommet à l’origine, $a = -1 < 0$, concavité vers le bas.`, [{ xy:1, mini:1, t:"14) $y = x^2 - 4x - 5$", x:[-3,7], y:[-10,8], xl:"x", yl:"y", grid:[2,2], items:[["f","D","",x => x * x - 4 * x - 5,-2.2,6.2],["p",-1,0,"− 1",0],["p",5,0,"5",0],["p",2,-9,"(2 ; − 9)",0]] }, { xy:1, mini:1, t:"15) $y = -x^2$", x:[-4,4], y:[-10,3], xl:"x", yl:"y", grid:[1,2], items:[["f","O","",x => -x * x,-3.1,3.1],["p",0,0,"(0 ; 0)",0]] }]]],
 "Une seule variable : droite parallèle à un axe. Un carré : parabole, tournée vers le haut si $a > 0$.");

/* ---------- SYLLABUS DE REMÉDIATION : 1.4 ---------- */
apres("r9");
calc("r9b", XR + "1.4, ex. 4 à 6" + XO, "lin", 14,
 `Utiliser la méthode de Gauss-Jordan pour résoudre chaque système en $(x ; y ; z)$. Les deux premières équations se ressemblent, la troisième change tout.`,
 [["Exercice 4 :$$sys(x - 3z = -2; y + 3z = 7; x - y = 9)$$", [["x", 7], ["y", -2], ["z", 3]], `<p>$L_3 → L_3 - L_1 + L_2$ :</p>$$aug(1,0,-3|-2;0,1,3|7;0,0,6|18)$$<p>$z = 3$, puis $x = 3z - 2 = 7$ et $y = 7 - 3z = -2$. Vérification : $7 - (-2) = 9$.</p>`],
  ["Exercice 5 :$$sys(x - 3z = -2; y - 3z = 7; x - y = 9)$$", [["Solutions", st3([])]], `<p>$L_3 → L_3 - L_1 + L_2$ :</p>$$aug(1,0,-3|-2;0,1,-3|7;0,0,0|18)$$<p>La dernière ligne se lit $0 = 18$ : système <b>impossible</b>.</p>`],
  ["Exercice 6 :$$sys(x - 3z = -2; y - 3z = 7; x + y - 6z = 5)$$Exprime $x$ et $y$ en fonction de $z$.", [["x =", "3z-2"], ["y =", "3z+7"]], `<p>$L_3 → L_3 - L_1 - L_2$ donne la ligne $0 = 0$ : la troisième équation est la somme des deux autres.</p><p>Système <b>indéterminé</b> : $x = 3z - 2$, $y = 3z + 7$, avec $z$ quelconque.</p>`]],
 "Lis la dernière ligne : $6z = 18$, une solution. $0 = 18$, aucune. $0 = 0$, une infinité.");
