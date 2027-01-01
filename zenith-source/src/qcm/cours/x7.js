/* ===== MATHÉMATIQUES, CHAPITRE 7 ===== */
chapter({ id:"x7", course:"math", n:"7", t:"Optimisation libre d’une fonction de plusieurs variables",
  themes:{ def:"Matrice définie", sta:"Points stationnaires", hes:"Hessienne et nature du point", eco:"Applications économiques", niv:"Courbes de niveau" },
  prof:{ intro:XQi, base:XQ2, absent:"La même démarche en 4 étapes revient dans 20 exercices sur 25 : dérivées partielles, système, hessienne, conclusion. Le reste demande de lire des courbes de niveau." } });

const XT7 = n => XS + "Ch. 7, " + n + XO, XY7 = n => XR + "Ch. 7, " + n + XO;
const DF = v => ({ opt:["définie positive","définie négative","ni l’une ni l’autre"], v }), NAT = v => ({ opt:["minimum","maximum","point de selle"], v });
const niv = (t, x, y, F, L, items = [], g = [1,1]) => ({ xy:1, t, x, y, xl:"x₁", yl:"x₂", grid:g, items:[["c","M",F,L], ...items] });
const F7 = (x, y) => 2 * x ** 3 + 2 * y ** 3 - 9 * x * x - 18 * y * y + 12 * x + 48 * y;

/* ---------- MATRICES DÉFINIES ---------- */
calc("s0", XT7("exemples 7.1"), "def", 8, `Calcule les déterminants successifs $dét A^((1))$, $dét A^((2))$, $dét A^((3))$ (coins supérieurs gauches).`,
 [["$A = mat(4,1,0;1,2,1;0,1,2)$", [["dét A⁽¹⁾", 4], ["dét A⁽²⁾", 7], ["dét A⁽³⁾", 10], ["A est", DF(0)]], `Tous positifs : définie positive.`],
  ["$B = mat(-5,1,1;1,-1,0;1,0,-1)$", [["dét B⁽¹⁾", -5], ["dét B⁽²⁾", 4], ["dét B⁽³⁾", -3], ["B est", DF(1)]], `Signes −, +, − : définie négative.`]],
 "Tous + : définie positive. Alternance qui commence par − : définie négative.");
calc("s1", XT7("ex. 1"), "def", 13, `Définie positive, négative, ou ni l’une ni l’autre ?`,
 [["a) $mat(2,-2,2;-2,4,0;2,0,8)$", [["dét A⁽³⁾", 16], ["Elle est", DF(0)]], `2, 4, 16.`],
  ["b) $mat(-6,0,6;0,-2,0;6,0,-12)$", [["dét A⁽³⁾", -72], ["Elle est", DF(1)]], `− 6, 12, − 72.`],
  ["c) $mat(1,0,2;0,1,0;2,0,a)$ : pour quelles valeurs de $a$ est-elle définie positive ? $a >$ …", [["a >", 4]], `1, 1, puis $a - 4 > 0$.`],
  ["d) $mat(1,0,0;0,1,0;0,0,1)$ et e) $mat(-3,2;2,-1)$", [["d)", DF(0)], ["e)", DF(2)]], `d) 1, 1, 1. e) − 3 puis $3 - 4 = -1 < 0$ : ni l’une ni l’autre. (Le syllabus écrit deux fois « ni définie positive » : c’est une coquille.)`],
  ["f) $mat(2,-2,2;-2,5,1;2,1,5)$", [["dét A⁽³⁾", 0], ["Elle est", DF(2)]], `2, 6, 0 : semi-définie positive, donc pas définie.`]],
 "Un déterminant d’ordre 2 négatif suffit pour conclure « ni l’une ni l’autre ».");
calc("r1", XY7("ex. 1 et 2"), "def", 11, `Définie positive, négative, ou ni l’une ni l’autre ?`,
 [["$mat(12,0;0,6)$, $mat(-12,0;0,-6)$ et $mat(6,0;0,-12)$", [["1re", DF(0)], ["2e", DF(1)], ["3e", DF(2)]], `Matrice diagonale : regarde les signes de la diagonale.`],
  ["$mat(2,1,2;1,1,0;2,0,6)$", [["dét", 2], ["Elle est", DF(0)]], `2, 1, 2.`],
  ["$mat(-2,1,2;1,-1,0;2,0,6)$", [["dét", 10], ["Elle est", DF(2)]], `− 2, 1, + 10 : le troisième devrait être négatif.`],
  ["$mat(-2,1,-2;1,-1,0;-2,0,-6)$", [["dét", -2], ["Elle est", DF(1)]], `− 2, 1, − 2.`]],
 "Diagonale tout en + : définie positive. Tout en − : définie négative. Mélange : ni l’une ni l’autre.");

/* ---------- EXTREMA LIBRES ---------- */
calc("s2r", XT7("exercice résolu 7.2"), "sta hes", 8, `$F(x_1 ; x_2) = 5x_1^2 + 6x_2^2 - x_1 x_2$.`,
 [["Point stationnaire ?", [["Point", st2([[0,0]])]], `$sys(10x_1 - x_2 = 0; 12x_2 - x_1 = 0)$ : $119 x_1 = 0$.`],
  ["Hessienne ? Nature du point ?", [["HF", [[10,-1],[-1,12]]], ["C’est un", NAT(0)]], `10 > 0 et 119 > 0. La hessienne est définie positive <b>partout</b> : minimum <b>global</b>.`]],
 "Hessienne constante : la conclusion est globale.");
calc("s2a", XT7("ex. 2, a) à d)"), "sta hes", 16, `Extrema et points de selle. (Laisse l’ensemble vide avec le bouton prévu s’il n’y en a pas.)`,
 [["a) $f(x ; y) = 2x^3 + 2y^3 - 3x^2 - 24y$", [["Minimum local", st2([[1,2]])], ["Maximum local", st2([[0,-2]])], ["Points de selle", st2([[0,2],[1,-2]])]], `$6x(x-1) = 0$ et $6(y^2 - 4) = 0$ : 4 points. $HF = mat(12x - 6,0;0,12y)$.`],
  ["b) $(x_1 - 5)^2 + (x_2 + 1)^2$ et c) $x_1^2 - x_2^2$", [["b) minimum global", st2([[5,-1]])], ["c) point de selle", st2([[0,0]])]], `b) $HF = mat(2,0;0,2)$. c) $HF = mat(2,0;0,-2)$.`],
  ["d) $x_1^2 + x_1 x_2 + x_2^2 + x_1 - 4x_2 + 4$", [["Minimum global", st2([[-2,3]])], ["Valeur minimale", -3]], `$sys(2x_1 + x_2 = -1; x_1 + 2x_2 = 4)$. $HF = mat(2,1;1,2)$ : 2 et 3.`]],
 "Variables séparées : croise toutes les solutions en $x$ avec toutes les solutions en $y$.");
calc("s2b", XT7("ex. 2, e) à g)"), "sta hes", 17, `Extrema et points de selle.`,
 [["e) $f = 12x_1^2 - 24x_1 x_2 + x_2^3 + 15x_2^2 - 24x_2$", [["Minimum local", st2([[2,2]])], ["Point de selle", st2([[-4,-4]])]], `$x_1 = x_2$, puis $3x_2^2 + 6x_2 - 24 = 0$ : 2 et − 4. $dét HF = 144(x_2 + 1)$ : 432 puis − 432.`],
  ["f) $f(u ; v) = u^4 + v^4 - 4 u v + 1$", [["Minima globaux", st2([[1,1],[-1,-1]])], ["Point de selle", st2([[0,0]])]], `$v = u^3$ et $u = v^3$ : $u^9 = u$. $dét HF = 144 u^2 v^2 - 16$ : − 16 en (0 ; 0), 128 ailleurs. <b>Attention :</b> le syllabus imprime « (1 ; − 1) » ; c’est une coquille, ce point n’annule pas les dérivées ($4*1 - 4*(-1) = 8$).`],
  ["g) $f(x ; y) = x^2 + y^4 - 8x - 6y^2$", [["Minima globaux", st2([[4,"sqrt(3)"],[4,"-sqrt(3)"]])], ["Point de selle", st2([[4,0]])]], `$x = 4$ et $4y(y^2 - 3) = 0$. $HF = mat(2,0;0,12y^2 - 12)$.`]],
 "Vérifie chaque point trouvé en le remplaçant dans les deux dérivées.");
calc("s2p", XT7("problème résolu"), "eco sta hes", 14, `Une firme produit deux biens A et B. $C = q_A^2 + 2q_B^2 + 10$, $q_A = 40 - 2p_A - p_B$ et $q_B = 35 - p_A - p_B$.`,
 [["Exprime les prix en fonction des quantités. (Tape x1 pour $q_A$ et x2 pour $q_B$.)", [["p_A =", "5-x1+x2"], ["p_B =", "30+x1-2x2"]], `$q_A - q_B = 5 - p_A$, puis $p_B = 35 - q_B - p_A$.`],
  ["Quantités qui maximisent le profit ?", [["q_A", "25/7"], ["q_B", "65/14"]], `$Π = 5q_A - 2q_A^2 + 2q_A q_B - 4q_B^2 + 30q_B - 10$. $sys(5 - 4q_A + 2q_B = 0; 2q_A - 8q_B + 30 = 0)$. $HΠ = mat(-4,2;2,-8)$, définie négative : maximum global.`],
  ["Prix correspondants ?", [["p_A", "85/14"], ["p_B", "170/7"]], `Environ 6,07 et 24,29.`]],
 "Le profit doit être écrit avec deux variables seulement : inverse le système de demandes.");
calc("s3", XT7("ex. 3"), "eco sta hes", 7, `Une entreprise vend A à 12 € et B à 18 € l’unité. $C(q_A ; q_B) = 2q_A^2 + q_A q_B + 2q_B^2$ (quantités en milliers).`,
 [["Niveau de production qui maximise le profit ?", [["q_A", 2], ["q_B", 4]], `$sys(12 - 4q_A - q_B = 0; 18 - q_A - 4q_B = 0)$. $HΠ = mat(-4,-1;-1,-4)$ : − 4 et 15, maximum.`]],
 "Prix fixes : pas de demande à inverser.");
calc("r3", XY7("ex. 3"), "sta hes", 18, `Extrema et points de selle.`,
 [["a) $2x_1^4 + x_2^2 - x_1^2 - 2x_2 + 2$", [["Minima", st2([["1/2",1],["-1/2",1]])], ["Point de selle", st2([[0,1]])]], `$2x_1(4x_1^2 - 1) = 0$ et $x_2 = 1$. $HF = mat(24x_1^2 - 2,0;0,2)$.`],
  ["b) $2x_1^3 + 2x_2^3 - 9x_1^2 - 18x_2^2 + 12x_1 + 48x_2$", [["Minimum local", st2([[2,4]])], ["Maximum local", st2([[1,2]])], ["Points de selle", st2([[1,4],[2,2]])]], `$6(x_1-1)(x_1-2) = 0$ et $6(x_2-2)(x_2-4) = 0$. $HF = mat(12x_1 - 18,0;0,12x_2 - 36)$. L’exercice c) donne les mêmes points.`],
  ["d) $x_1^4 + x_2^2 - 2x_1^2 - 2x_2 + 2$", [["Minima", st2([[1,1],[-1,1]])], ["Point de selle", st2([[0,1]])]], `$4x_1(x_1^2 - 1) = 0$.`],
  ["e) $x_1^3 + x_2^3 - 9x_1^2 - 3x_2^2 + 24x_1 - 9x_2 + 15$", [["Minimum local", st2([[4,3]])], ["Maximum local", st2([[2,-1]])], ["Points de selle", st2([[2,3],[4,-1]])]], `$3(x_1-2)(x_1-4) = 0$ et $3(x_2-3)(x_2+1) = 0$.`],
  ["f) $2^(x_1) x_2$ : points stationnaires ?", [["Points", st2([])]], `$(∂f)/(∂x_2) = 2^(x_1)$ n’est jamais nul.`]],
 "Hessienne diagonale : deux + minimum, deux − maximum, un de chaque point de selle.");
calc("r4", XY7("ex. 4"), "sta hes", 12, `Extrema, avec leur caractère global quand on peut le dire.`,
 [["a) $x_1 x_2 - x_1^2 - x_2^2$", [["Maximum global", st2([[0,0]])]], `$HF = mat(-2,1;1,-2)$ : − 2 et 3, définie négative partout.`],
  ["b) $2x_1^2 + 2x_1 + x_2^2 - 4x_2$", [["Minimum global", st2([["-1/2",2]])]], `$HF = mat(4,0;0,2)$, définie positive partout.`],
  ["c) $x_1^3/3 + x_2^2 + 4x_1 + 3x_2$", [["Points stationnaires", st2([])]], `$x_1^2 + 4 = 0$ n’a pas de solution réelle.`],
  ["d) $x_1^3/3 + x_2^2/2 - 4x_1 - x_2$", [["Minimum local", st2([[2,1]])], ["Point de selle", st2([[-2,1]])]], `$HF = mat(2x_1,0;0,1)$ dépend de $x_1$ : on ne peut conclure que localement.`]],
 "Global seulement si la hessienne garde le même caractère <b>partout</b>.");

/* ---------- COURBES DE NIVEAU ---------- */
calc("s7g", XT7("exercice résolu 7.3"), "niv", 9, `$F(x ; y) = (x-1)^2 + (y-1)^2$. Minimum global en $(1 ; 1)$, au niveau 0.`,
 [["Sous $0 <= x <= 3$ et $0 <= y <= 4$ : maximum global, et sa valeur ?", [["Point", st2([[3,4]])], ["Niveau", 13]], `Maxima locaux aux 4 coins : niveaux 2, 10, 5 et 13.`, [niv("Rectangle 0 ≤ x ≤ 3, 0 ≤ y ≤ 4", [-1.5,5], [-1.5,5.5], (x, y) => (x - 1) ** 2 + (y - 1) ** 2, [1,2,5,10,13], [["l","O","",[[0,0],[3,0],[3,4],[0,4],[0,0]]],["p",3,4,"max",0],["p",1,1,"min",0]])]],
  ["Sous $x >= 0$, $y >= 0$ et $x + 2y <= 4$ ?", [["Point", st2([[4,0]])], ["Niveau", 10]], `Coins du triangle : (0 ; 0) au niveau 2, (0 ; 2) au niveau 2, (4 ; 0) au niveau 10.`]],
 "Zone fermée et bornée : il y a toujours un maximum et un minimum globaux. Teste les coins.");
qcm("s5", XT7("ex. 4 et 5"), "niv",
 `Le graphe montre des courbes de niveau de $F(x ; y)$ : $-12$ au centre A, puis des valeurs qui augmentent vers l’extérieur. Quel est le signe de $(∂F)/(∂x)$ en B ?`,
 ["Positif","Négatif","Nul","On ne peut pas savoir"], 1,
 `<p>En B, si $x$ augmente, on se dirige vers le centre : les niveaux <b>diminuent</b>, donc $(∂F)/(∂x) < 0$.</p><p>Les autres réponses du syllabus : en A, les deux dérivées sont nulles (minimum) ; en C, $(∂F)/(∂x) > 0$ ; $(∂F)/(∂y)$ est positive en B et négative en C.</p><p>Exercice 4 : les courbes de niveau de $6x_1 + 8x_2 - 8$ sont les droites $6x_1 + 8x_2 - 8 = k$.</p>`,
 ["Ce serait vrai en C.","Bonne réponse.","Seulement en A.","Les niveaux indiqués suffisent."],
 "Marche dans la direction de l’axe et regarde si les niveaux montent.", { qfig:[niv("Courbes de niveau de F (redessinées)", [-3,7], [-1.2,3], (x, y) => (x - 2) ** 2 - 4 * (x - 2) * (y - 1) + 8 * (y - 1) ** 2 - 12, [-11.5,-10,-7,-3,2], [["p",2,1,"A",0],["p",-.45,.95,"",0]].slice(0, 1).concat([["p",0,1.5,"B",0,[-14,-6]],["p",0,-.55,"C",0,[-14,14]]]))] });
calc("s6", XT7("ex. 6 et 8"), "niv sta", 10, `Lis les courbes de niveau.`,
 [["Extrema et points de selle ?", [["Minima", st2([["1/2",1],["-1/2",1]])], ["Point de selle", st2([[0,1]])]], `Courbes fermées qui descendent vers deux centres : deux minima. La courbe en forme de 8 se croise au point de selle.`, [niv("Exercice 6", [-1.8,1.8], [-1.5,3.5], (x, y) => x ** 4 + y * y / 2 - x * x / 2 - y, [-.55,-.5,-.2,.5,1,2], [], [.5,1])]],
  ["$F(s ; v) = 2s^4 + v^4 + 3s^2 - 2v^2 + 3$ : recherche analytique ?", [["Minima globaux (s ; v)", st2([[0,1],[0,-1]])], ["Point de selle", st2([[0,0]])]], `$2s(4s^2 + 3) = 0$ : $s = 0$. $4v(v^2-1) = 0$. $HF = mat(24s^2 + 6,0;0,12v^2 - 4)$.`, [niv("Exercice 8", [-2.2,2.2], [-2.4,2.4], (x, y) => 2 * x ** 4 + y ** 4 + 3 * x * x - 2 * y * y + 3, [2.2,2.6,3,5,10])]]],
 "Courbes concentriques : extremum au centre. Courbes qui se croisent : point de selle.");
calc("s7", XT7("ex. 7"), "niv", 9, `Voici des courbes de niveau de F.`,
 [["Extrema et points de selle ?", [["Maximum local", st2([[1,2]])], ["Minimum local", st2([[2,4]])], ["Points de selle", st2([[1,4],[2,2]])]], `Les niveaux montent jusqu’à 45 autour de (1 ; 2) et descendent jusqu’à 36 autour de (2 ; 4).`, [niv("Exercice 7", [-.5,4], [0,6], F7, [36.3,37,38,40,42,44,44.6], [["t",1.05,1.7,"45"],["t",2.05,3.7,"36"]])]],
  ["Sous $0,5 <= x <= 2$ et $1,5 <= y <= 4$ : maximum global et minima globaux ?", [["Maximum global", st2([[1,2]])], ["Minima globaux", st2([[.5,4],[2,4]])]], `Aux coins : 42,25 en (0,5 ; 1,5) et (2 ; 1,5), qui sont des minima locaux ; 36 en (0,5 ; 4) et (2 ; 4).`]],
 "Un graphe ne permet pas de garantir le caractère global sans vue d’ensemble.");
calc("r5", XY7("ex. 5 et 6, 9 et 10"), "niv", 8, `Équation d’une courbe de niveau.`,
 [["$f = 2^(x_1) x_2^2 - 5x_1 x_2$ : quel est le niveau de la courbe qui passe par $(2 ; 3)$ ?", [["k", 6]], `$4*9 - 30 = 6$. Équation : $2^(x_1) x_2^2 - 5x_1 x_2 = 6$.`],
  ["$f = e^(x_1) x_2^2 - 5x_1 ln(x_2)$, par $(-1 ; 1)$ ?", [["k", "1/e"]], `$e^(-1)*1 + 5*ln(1) = 1/e$.`],
  ["$f = x_1 x_2 - x_1^2 - x_2^2$ : les niveaux montent jusqu’à 0 au centre $(0 ; 0)$. Nature ?", [["C’est un", NAT(1)]], `Maximum, et global car la hessienne est définie négative partout. (Exercice 10 : aucune courbe fermée, aucun croisement, donc aucun extremum.)`, [niv("Exercice 9", [-2.6,2.6], [-2.4,2.4], (x, y) => x * y - x * x - y * y, [-3,-2,-1,-.5,-.1])]]],
 "Courbe de niveau par un point : calcule f en ce point, c’est k.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Définie négative", "def",
 `Que peut-on dire de $mat(-3,1;1,-2)$ ?`,
 ["Elle est définie positive","Elle est définie négative","Elle est semi-définie positive","Elle n’est pas symétrique","Elle n’est pas définie"], 1,
 `$-3 < 0$ et $6 - 1 = 5 > 0$ : signes −, +.`,
 ["Le premier déterminant est négatif.","Bonne réponse.","Aucun déterminant n’est nul.","$a_12 = a_21 = 1$.","Le déterminant d’ordre 2 est positif : elle l’est."],
 "Ordre 2 : dét > 0 obligatoire. Le signe de $a_11$ choisit entre positive et négative.");
qcm("p2", "P|Déterminant négatif", "hes",
 `En un point stationnaire d’une fonction de deux variables, $dét HF = -7$. Quelle est la nature du point ?`,
 ["Un minimum local","Un maximum local","Un minimum global","Un point de selle","Impossible à dire"], 3,
 `Le déterminant d’ordre 2 est négatif : ni définie positive, ni définie négative, et $dét != 0$.`,
 ["Il faudrait dét > 0.","Il faudrait dét > 0.","Il faudrait dét > 0 partout.","Bonne réponse.","On peut conclure, car dét ≠ 0."],
 "Deux variables : dét < 0 veut dire selle, sans regarder $a_11$.");
qcm("p3", "P|Signes à l’ordre 3", "def",
 `Une matrice symétrique d’ordre 3 est définie négative. Quels sont les signes de ses trois déterminants successifs ?`,
 ["$+$, $+$, $+$","$-$, $-$, $-$","$-$, $+$, $-$","$+$, $-$, $+$","$-$, $+$, $+$"], 2,
 `$(-1)^j dét A^((j)) > 0$ : négatif pour $j = 1$ et 3, positif pour $j = 2$.`,
 ["Définie positive.","Piège : ce n’est pas « tout négatif ».","Bonne réponse.","Aucun des deux cas.","Le troisième doit être négatif."],
 "Teste avec $-I$ : − 1, + 1, − 1.");
qcm("p4", "P|Caractère global", "hes",
 `La hessienne de F est définie positive en tout point de ℝ², et F a un point stationnaire. Que vaut-il ?`,
 ["Un minimum global","Un maximum global","Un point de selle","Un minimum local non global","Un point d’inflexion"], 0,
 `F est convexe sur tout son domaine.`,
 ["Bonne réponse.","Il faudrait définie négative.","La hessienne serait non définie.","Convexe partout : il est global.","Notion des fonctions d’une variable."],
 "Convexe partout : minimum global. Concave partout : maximum global.");
calc("p5", "P|Matrice avec paramètre", "def", 5,
 `$A = mat(a,2;2,4)$.`,
 [["À partir de quelle valeur de $a$ est-elle définie positive ? $a >$ …", [["a >", 1]], `$a > 0$ et $4a - 4 > 0$ : la deuxième condition est la plus forte.`]],
 "Garde la condition la plus restrictive.");
calc("p6", "P|Un minimum tout simple", "sta hes", 6,
 `$f(x ; y) = x^2 + y^2 - 4x + 6y + 15$.`,
 [["Minimum et valeur minimale ?", [["Point", st2([[2,-3]])], ["Valeur", 2]], `$2x - 4 = 0$, $2y + 6 = 0$. $4 + 9 - 8 - 18 + 15 = 2$.`]],
 "Donne le point <b>et</b> la valeur si on te demande les deux.");
calc("p7", "P|Variables liées", "sta hes", 9,
 `$f(x ; y) = x^3 + y^3 - 3 x y$.`,
 [["Points stationnaires et nature ?", [["Minimum local", st2([[1,1]])], ["Point de selle", st2([[0,0]])]], `$y = x^2$ et $x = y^2$ : $x^4 = x$, donc $x = 0$ ou 1. $dét HF = 36 x y - 9$ : 27 en (1 ; 1), − 9 en (0 ; 0).`]],
 "Substitue une équation dans l’autre, puis mets en évidence : ne divise jamais par x.");
calc("p8", "P|Monopole à deux produits", "eco sta hes", 10,
 `$P_1 = 40 - 2Q_1$, $P_2 = 30 - Q_2$ et $C = (Q_1 + Q_2)^2$.`,
 [["Quantités et profit maximal ?", [["Q₁", 5], ["Q₂", 5], ["Profit", 175]], `$sys(6Q_1 + 2Q_2 = 40; 2Q_1 + 4Q_2 = 30)$. $HΠ = mat(-6,-2;-2,-4)$ : − 6 et 20. $30*5 + 25*5 - 100$.`]],
 "Coût commun : les deux conditions se mélangent, il faut résoudre un vrai système.");
calc("p9", "P|Deux facteurs de production", "eco sta", 7,
 `Le profit est $Π(K ; L) = 8 sqrt(K) + 12 sqrt(L) - 2K - 3L$.`,
 [["Quantités optimales et profit ?", [["K", 4], ["L", 4], ["Profit", 20]], `$4/(sqrt(K)) = 2$ et $6/(sqrt(L)) = 3$. $16 + 24 - 8 - 12$.`]],
 "Chaque dérivée partielle nulle : productivité en valeur = coût du facteur.");
qcm("p10", "P|Lire des courbes de niveau", "niv",
 `Des courbes de niveau sont concentriques et leurs valeurs augmentent vers le centre. Que trouve-t-on au centre ?`,
 ["Un minimum","Un point de selle","Un point d’inflexion","Rien de particulier","Un maximum"], 4,
 `On monte de tous les côtés en allant vers le centre : c’est un sommet.`,
 ["Les valeurs diminueraient vers le centre.","Les courbes se croiseraient.","Notion à une variable.","Un centre est toujours un extremum.","Bonne réponse."],
 "Pense à une carte de randonnée.");
calc("p11", "P|Suivre une courbe de niveau", "niv", 5,
 `$f(x_1 ; x_2) = x_1 x_2^2$.`,
 [["Niveau de la courbe qui passe par $(4 ; 3)$ ? Sur cette courbe, que vaut $x_1$ quand $x_2 = 6$ ?", [["Niveau", 36], ["x₁", 1]], `$4*9 = 36$ ; $x_1 = 36/36$.`]],
 "Même niveau : même valeur de f.");
qcm("p12", "P|La selle de cheval", "hes niv",
 `Pour $f(x_1 ; x_2) = x_1^2 - x_2^2$, que se passe-t-il en $(0 ; 0)$ ?`,
 ["Un minimum selon $x_1$, un maximum selon $x_2$","Un maximum selon $x_1$, un minimum selon $x_2$","Un minimum selon les deux variables","Un maximum selon les deux variables","La fonction n’y est pas dérivable"], 0,
 `Sur l’axe $x_1$, $f = x_1^2$ : creux. Sur l’axe $x_2$, $f = -x_2^2$ : bosse.`,
 ["Bonne réponse.","C’est l’inverse.","Le long de $x_2$, f descend.","Le long de $x_1$, f monte.","C’est un polynôme."],
 "Point de selle : creux dans une direction, bosse dans l’autre.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Matrice définie", [
 ["Déterminants à calculer",1,`<p>Ceux des coins supérieurs gauches : $A^((1)) = (a_11)$, $A^((2))$, …, $A^((n)) = A$. La matrice doit être symétrique.</p>`],
 ["Critère",1,`${tb("Matrice|Signes de $dét A^((1))$, $dét A^((2))$, $dét A^((3))$","définie positive|+, +, +","définie négative|−, +, −","ni l’une ni l’autre|tout autre cas")}`],
 ["Semi-définie",0,`<p>Même chose avec $>= 0$. C’est le cas quand un déterminant est nul.</p>`] ]);
syn("2. Extrema libres : la méthode", [
 ["4 étapes",1,`<ol><li>Dérivées partielles d’ordre 1.</li><li>Système : toutes nulles. Solutions = <b>points stationnaires</b>.</li><li>Dérivées d’ordre 2 : matrice <b>hessienne</b>.</li><li>En chaque point : définie positive → minimum local ; définie négative → maximum local ; sinon, si dét ≠ 0 → <b>point de selle</b>.</li></ol>`],
 ["Hessienne",1,`$$HF = mat((∂^2 F)/(∂x_1^2),(∂^2 F)/(∂x_2 ∂x_1);(∂^2 F)/(∂x_1 ∂x_2),(∂^2 F)/(∂x_2^2))$$<p>Toujours symétrique.</p>`],
 ["Global",1,`<p>Définie positive <b>partout</b> (fonction convexe) : minimum global. Définie négative partout (concave) : maximum global.</p>`],
 ["Raccourci à deux variables",0,`<p>dét < 0 : selle. dét > 0 : extremum, et le signe de $a_11$ dit lequel.</p>`] ]);
syn("3. Courbes de niveau", [
 ["Définition",1,`<p>Courbe de niveau $k$ : les couples du plan tels que $f(x ; y) = k$.</p>`],
 ["Lecture",1,`<ul><li>Concentriques, valeurs qui montent vers le centre : <b>maximum</b>.</li><li>Concentriques, valeurs qui descendent : <b>minimum</b>.</li><li>Courbes qui se croisent : <b>point de selle</b>.</li></ul>`, [niv("x₁² + x₂² : des cercles autour du minimum", [-3,3], [-3,3], (x, y) => x * x + y * y, [.3,1,2,4,7]), niv("x₁·x₂ : une selle en (0 ; 0)", [-3,3], [-3,3], (x, y) => x * y, [-4,-2,-.5,0,.5,2,4])]],
 ["Zone délimitée par des inégalités",0,`<p>Si la zone est fermée et bornée, F y admet un maximum et un minimum globaux : regarde les points stationnaires intérieurs, les bords et les coins.</p>`] ]);
syn("4. Applications économiques", [
 ["Profit à deux biens",1,`<p>$Π = p_A q_A + p_B q_B - C(q_A ; q_B)$. Exprime tout en quantités, puis applique la méthode. Pour un maximum, la hessienne doit être définie négative.</p>`] ]);

_c.EXAMS = [ { s:"Interro de novembre", on:"Aucune question", pts:"0", d:"Matière non vue.", v:0 } ];
_c.PATTERNS = [ { t:"Polynôme à variables séparées, 4 points stationnaires", n:"5 exercices", d:"Un minimum, un maximum, deux points de selle. La hessienne est diagonale : la conclusion se lit.", ex:["x7-s2a","x7-r3"] }, { t:"Système non linéaire à résoudre par substitution", n:"3 exercices", d:"La difficulté est l’algèbre, pas la théorie.", ex:["x7-s2b","x7-p7"] }, { t:"Profit d’une firme à deux produits", n:"2 exercices", d:"Demandes à inverser, puis maximum global.", ex:["x7-s2p","x7-s3"] }, { t:"Lire des courbes de niveau", n:"8 exercices", d:"Extrema au centre, selle au croisement, coins de la zone.", ex:["x7-s6","x7-s7","x7-s5"] } ];
_c.TRAPS = [ ["Signe","« Définie négative = tous les déterminants négatifs »","Les signes alternent : −, +, −."],["Calcul","Diviser une équation par x","Tu perds la solution x = 0 : mets en évidence."],["Raisonnement","Oublier de croiser les solutions","2 valeurs de x et 2 valeurs de y : 4 points."],["Raisonnement","Annoncer un extremum global sans argument","Il faut une hessienne définie partout."],["Énoncé","Coquille du syllabus, exercice 2-f","Les minima sont (1 ; 1) et (− 1 ; − 1)."],["Lecture","Confondre courbe de niveau et graphe","La courbe de niveau est dans le plan."],["Énoncé","Quantités en milliers","Relis l’unité avant d’interpréter."] ];
_c.FORMULAS = [ ["Point stationnaire","$(∂F)/(∂x_1) = 0$ et $(∂F)/(∂x_2) = 0$","Domaine ouvert"],["Définie positive","$dét A^((j)) > 0$ pour tout $j$","A symétrique"],["Définie négative","$(-1)^j dét A^((j)) > 0$ pour tout $j$","A symétrique"],["Minimum local","$HF$ définie positive","En un point stationnaire"],["Maximum local","$HF$ définie négative","En un point stationnaire"],["Point de selle","$HF$ ni l’une ni l’autre, $dét HF != 0$","En un point stationnaire"],["Courbe de niveau","$f(x ; y) = k$",""] ];
_c.COMPARE = [ { t:"Une ou deux variables", h:["","1 variable","2 variables"], r:[["Condition 1","$f' = 0$","les deux dérivées partielles nulles"],["Condition 2","signe de $f''$","caractère défini de la hessienne"],["Cas « ni l’un ni l’autre »","point d’inflexion","point de selle"]] }, { t:"Hessienne 2 × 2", h:["$dét HF$","$a_11$","Conclusion"], r:[["> 0","> 0","minimum"],["> 0","< 0","maximum"],["< 0","peu importe","selle"]] } ];
_c.REFLEXES = ["Dérivées, système, hessienne, conclusion.","dét < 0 : selle, je m’arrête.","Je croise toutes les solutions.","Global : hessienne définie partout.","Je remplace chaque point dans le système pour vérifier."];
_c.CARDS = [ ["Qu’est-ce que la matrice hessienne ?","La matrice des dérivées partielles du 2e ordre."],["Matrice définie positive : critère ?","Tous les déterminants des coins supérieurs gauches sont > 0."],["Matrice définie négative : critère ?","Signes alternés, en commençant par −."],["Hessienne définie positive en un point stationnaire ?","Minimum local."],["Hessienne définie négative en un point stationnaire ?","Maximum local."],["Hessienne ni définie positive ni définie négative, déterminant non nul ?","Point de selle."],["Quand un minimum est-il global ?","Quand la fonction est convexe sur tout son domaine."],["Courbes de niveau qui se croisent : quel point ?","Point de selle."],["Courbes de niveau concentriques, valeurs qui baissent vers le centre : quel point ?","Minimum."] ];
