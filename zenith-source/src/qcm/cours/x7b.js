/* ===== MATHÉMATIQUES, CHAPITRE 7 (suite) : exercices des syllabus ===== */
suite("x7");
const SPN = v => ({ opt:["positif","négatif","nul"], v }), nxy = (...a) => ({ ...niv(...a), xl:"x", yl:"y" });
const F5 = (x, y) => (x - 2) ** 2 - 4 * (x - 2) * (y - 1) + 8 * (y - 1) ** 2 - 12, F8 = (x, y) => x ** 3 / 3 + y ** 3 / 3 - 1.5 * x * x - 3 * y * y + 2 * x + 8 * y;

apres("r1");
calc("r1b", XY7("ex. 1 a), b), c), f), g) et ex. 2 b), c)"), "def", 9, `Définie positive, négative, ou ni l’une ni l’autre ?`,
 [["1 a) $mat(2,0;0,2)$ ; b) $mat(2,0;0,-2)$ ; c) $mat(-12,0;0,6)$", [["a)", DF(0)], ["b)", DF(2)], ["c)", DF(2)]], `a) 2 et 4. b) 2 puis − 4. c) − 12 puis − 72. Un déterminant d’ordre 2 négatif : ni l’une ni l’autre.`],
  ["1 f) $mat(12,0;0,-6)$ ; g) $mat(-6,0;0,12)$", [["f)", DF(2)], ["g)", DF(2)]], `Les deux déterminants d’ordre 2 valent − 72.`],
  ["2 b) $mat(2,1,2;1,-1,0;2,0,6)$", [["dét A⁽²⁾", -3], ["dét A⁽³⁾", -14], ["Elle est", DF(2)]], `2, − 3, − 14. On pouvait s’arrêter au − 3.`],
  ["2 c) $mat(-2,1,2;1,1,0;2,0,6)$", [["dét A⁽²⁾", -3], ["dét A⁽³⁾", -22], ["Elle est", DF(2)]], `− 2, − 3, − 22. Trois signes « − » ne font <b>pas</b> une matrice définie négative : le deuxième doit être positif.`]],
 "Regarde d’abord le déterminant d’ordre 2 : s’il est négatif, c’est fini.");

apres("r3");
calc("r3b", XY7("ex. 3 c)"), "sta hes", 8,
 `Extrema et points de selle de $f(x_1 ; x_2) = x_1^3/3 + x_2^3/3 - (3x_1^2)/2 - 3x_2^2 + 2x_1 + 8x_2$.`,
 [["Matrice hessienne ? (Tape x1 et x2.)", [["HF", [["2x1-3",0],[0,"2x2-6"]]]], `$(∂f)/(∂x_1) = x_1^2 - 3x_1 + 2$ et $(∂f)/(∂x_2) = x_2^2 - 6x_2 + 8$. Les variables sont séparées : les dérivées croisées sont nulles.`],
  ["Extrema et points de selle ?", [["Minimum local", st2([[2,4]])], ["Maximum local", st2([[1,2]])], ["Points de selle", st2([[1,4],[2,2]])]], `$(x_1 - 1)(x_1 - 2) = 0$ et $(x_2 - 2)(x_2 - 4) = 0$ : 4 points. Diagonales de HF : $(1 ; 2)$ en $(2 ; 4)$ ; $(-1 ; -2)$ en $(1 ; 2)$ ; signes contraires en $(1 ; 4)$ et $(2 ; 2)$.`]],
 "Ce sont les mêmes points que pour 3 b) : les dérivées de b) sont celles de c) multipliées par 6.");

apres("r4");
calc("s0b", XT7("7.3, exemples 1 et 2"), "niv", 9, `Lire une fonction de deux variables dans le plan, grâce à ses courbes de niveau.`,
 [["$f(x ; y) = x^2 + y^2$ : la courbe de niveau 4 est un cercle. Centre ? Rayon ? Et que vaut $(0 ; 0)$ ?", [["Centre", st2([[0,0]])], ["Rayon", 2], ["(0 ; 0) est un", NAT(0)]], `$x^2 + y^2 = 4$ : cercle de rayon $sqrt(4) = 2$. En s’éloignant de l’origine, on ne coupe que des niveaux supérieurs à 0 : minimum <b>global</b>.`, [nxy("Niveaux 1 à 5 de x² + y²", [-3,3], [-2.6,2.6], (x, y) => x * x + y * y, [1,2,3,4,5], [["p",0,0,"0",0]])]],
  ["$f(x ; y) = x y$ : les courbes de niveau sont des branches d’hyperbole. Que vaut $(0 ; 0)$ si on marche sur la droite $y = x$ ? Sur la droite $y = -x$ ? Et en général ?", [["Sur y = x", { opt:["un minimum","un maximum"], v:0 }], ["Sur y = − x", { opt:["un minimum","un maximum"], v:1 }], ["(0 ; 0) est un", NAT(2)]], `Sur $y = x$, $f = x^2$ : les niveaux montent quand on s’éloigne. Sur $y = -x$, $f = -x^2$ : ils descendent. Un point qui est minimum dans une direction et maximum dans une autre est un <b>point de selle</b>, ou point col.`, [{ xy:1, t:"Niveaux de x·y : positifs en bleu, négatifs en orange", x:[-5,5], y:[-4,4], xl:"x", yl:"y", grid:[1,1], noTick:1, items:[["c","D",(x, y) => x * y,[1,2,4]],["c","O",(x, y) => x * y,[-1,-2,-4]],["l","M2","y = x",[[-3.7,-3.7],[3.7,3.7]]],["l","M2","y = − x",[[-3.7,3.7],[3.7,-3.7]]],["p",0,0,"",0]] }]]],
 "Image du relief : minimum = fond de vallée, maximum = sommet, point de selle = col entre deux montagnes.");

apres("s7g");
calc("s7h", XT7("exercice résolu 7.3, maxima locaux"), "niv", 7, `$F(x ; y) = (x-1)^2 + (y-1)^2$. Cherche <b>tous</b> les maxima locaux sous les contraintes.`,
 [["a) $0 <= x <= 3$ et $0 <= y <= 4$", [["Maxima locaux", st2([[0,0],[0,4],[3,0],[3,4]])], ["Niveau en (0 ; 4)", 10], ["Niveau en (3 ; 0)", 5]], `En s’éloignant d’un coin sans sortir du rectangle, les niveaux diminuent : les 4 coins sont des maxima locaux. Niveaux : 2 en $(0 ; 0)$, 10 en $(0 ; 4)$, 5 en $(3 ; 0)$ et 13 en $(3 ; 4)$, le maximum global.`],
  ["b) $x >= 0$, $y >= 0$ et $x + 2y <= 4$", [["Maxima locaux", st2([[4,0],[0,2],[0,0]])], ["Minimum global", st2([[1,1]])]], `Niveaux : 10 en $(4 ; 0)$, le maximum global ; 2 en $(0 ; 2)$ et en $(0 ; 0)$. Le minimum libre $(1 ; 1)$ est dans le triangle, car $1 + 2 <= 4$.`, [nxy("Triangle x ≥ 0, y ≥ 0, x + 2y ≤ 4", [-1.5,6.4], [-1.5,3.5], (x, y) => (x - 1) ** 2 + (y - 1) ** 2, [.5,1,2,5,10], [["l","O","",[[0,0],[4,0],[0,2],[0,0]]],["p",4,0,"max. global",0],["p",0,2,"max. local",0,[-4,-8]],["p",0,0,"max. local",0,[-4,18]],["p",1,1,"min",0]])]]],
 "Zone à coins : calcule la fonction à chaque coin, puis vérifie si le minimum libre tombe dans la zone.");
calc("s4", XT7("ex. 4"), "niv", 6, `Trace quelques courbes de niveau de $F(x_1 ; x_2) = 6x_1 + 8x_2 - 8$.`,
 [["Équation de la courbe de niveau $k$, sous la forme $x_2 = …$ ? (Tape x1 et k.)", [["x₂ =", "(k+8-6x1)/8"], ["Pente", "-3/4"]], `$6x_1 + 8x_2 - 8 = k$ : ce sont des droites. $x_2 = (k + 8)/8 - 3/4 x_1$. La pente ne dépend pas de $k$ : les droites sont parallèles.`, [niv("Niveaux − 20 à 30 : des droites parallèles", [-4,6], [-3,5], (x, y) => 6 * x + 8 * y - 8, [-20,-10,0,10,20,30])],
  ],
  ["Quel est le niveau de la droite qui passe par l’origine ? Et par $(2 ; 1)$ ?", [["Par (0 ; 0)", -8], ["Par (2 ; 1)", 12]], `$F(0 ; 0) = -8$ et $F(2 ; 1) = 12 + 8 - 8$.`]],
 "Fonction du premier degré : courbes de niveau droites et parallèles. Aucune courbe fermée, donc aucun extremum libre.");

apres("s5");
calc("s5b", XT7("ex. 5, a), b) et c)"), "niv", 5, `Voici quelques courbes de niveau de $F(x ; y)$. Le niveau est − 12 en A, et il augmente vers l’extérieur.`,
 [["a) Estime $(∂F)/(∂x)$ et $(∂F)/(∂y)$ au point A.", [["∂F/∂x en A", 0], ["∂F/∂y en A", 0]], `A est au centre des courbes : c’est un minimum, donc un point stationnaire.`],
  ["b) Signe de $(∂F)/(∂x)$ en B et en C ?", [["En B", SPN(1)], ["En C", SPN(0)]], `On avance vers la droite, à $y$ constant. En B, on entre vers le centre : les niveaux baissent. En C, on sort : ils montent.`],
  ["c) Signe de $(∂F)/(∂y)$ en B et en C ?", [["En B", SPN(0)], ["En C", SPN(1)]], `On avance vers le haut, à $x$ constant. En B, on sort : les niveaux montent. En C, on entre : ils baissent.`]],
 "Dérivée partielle par rapport à x : un pas à droite. Par rapport à y : un pas en haut. Le niveau monte ou descend ?", { qfig:[nxy("Courbes de niveau de F (redessinées)", [-3,7], [-1.2,3], F5, [-11.5,-10,-7,-3,2], [["p",2,1,"A",0],["p",0,1.5,"B",0,[-14,-6]],["p",0,-.55,"C",0,[-14,14]]])] });

apres("s7");
calc("s7b", XT7("ex. 7 b), classement complet"), "niv", 6, `Mêmes courbes de niveau que l’exercice précédent, sous les contraintes $0,5 <= x <= 2$ et $1,5 <= y <= 4$. Le graphe est celui de $F(x ; y) = 2x^3 + 2y^3 - 9x^2 - 18y^2 + 12x + 48y$.`,
 [["Minima locaux qui ne sont pas globaux, et leur niveau ?", [["Points", st2([[.5,1.5],[2,1.5]])], ["Niveau", 42.25]], `$F(0,5 ; 1,5) = F(2 ; 1,5) = 42,25$. Autour de ces deux coins, les niveaux augmentent, mais ils restent plus hauts que 36.`],
  ["Niveau du maximum global et des minima globaux ?", [["Maximum, en (1 ; 2)", 45], ["Minima, en (0,5 ; 4) et (2 ; 4)", 36]], `$F(1 ; 2) = 2 + 16 - 9 - 72 + 12 + 96 = 45$ et $F(2 ; 4) = 36$.`, [nxy("Zone autorisée : le rectangle", [-.5,4], [0,6], F7, [36.3,37,38,40,42.25,44,44.6], [["l","R","",[[.5,1.5],[2,1.5],[2,4],[.5,4],[.5,1.5]]],["p",1,2,"max",0],["p",.5,1.5,"",0],["p",2,1.5,"",0],["p",.5,4,"",0],["p",2,4,"",0]])]]],
 "Sur un rectangle, le tableau a au moins 4 lignes, une par coin, plus les points stationnaires qui sont à l’intérieur.");

apres("r5");
calc("r7", XY7("ex. 7"), "niv", 5, `Voici des courbes de niveau de $f(x_1 ; x_2) = 2x_1^4 + x_2^2 - x_1^2 - 2x_2 + 2$. Détermine graphiquement les points de selle et les extrema.`,
 [["", [["Point de selle", st2([[0,1]])], ["Minima", st2([["1/2",1],["-1/2",1]])], ["Niveau des minima", 0.875], ["Sont-ils globaux ?", OUI]], `<p>La courbe de niveau 1 se croise en $(0 ; 1)$ : point de selle. À l’intérieur de chaque boucle, les niveaux descendent jusqu’à 0,875 : deux minima.</p><p>Ils ont la même valeur, et $f = 2(x_1^2 - 1/4)^2 + (x_2 - 1)^2 + 7/8 >= 7/8$ : ils sont globaux.</p><p class="note">Le syllabus répond « minima locaux ». C’est exact, mais on peut donc être plus précis.</p>`]],
 "Courbe en forme de 8 : le croisement est un point de selle, et il y a un extremum dans chaque boucle.", { qfig:[niv("Niveaux 0,88 à 3", [-1.4,1.4], [-.7,2.7], (x, y) => 2 * x ** 4 + y * y - x * x - 2 * y + 2, [.88,.9,.95,1,2,3], [], [.5,.5])] });
calc("r8", XY7("ex. 8"), "niv", 5, `Voici des courbes de niveau de $f(x_1 ; x_2) = x_1^3/3 + x_2^3/3 - (3x_1^2)/2 - 3x_2^2 + 2x_1 + 8x_2$. Détermine graphiquement les points de selle et les extrema.`,
 [["", [["Points de selle", st2([[1,4],[2,2]])], ["Minimum", st2([[2,4]])], ["Maximum", st2([[1,2]])], ["Sont-ils globaux ?", NON]], `Les niveaux descendent jusqu’à 6 autour de $(2 ; 4)$ et montent jusqu’à 7,5 autour de $(1 ; 2)$. Des courbes se croisent en $(1 ; 4)$, au niveau 6,17, et en $(2 ; 2)$, au niveau 7,33. Une fonction du troisième degré descend vers $-∞$ et monte vers $+∞$ : les extrema sont seulement locaux.`]],
 "Cherche d’abord les croisements (selles), puis les centres (extrema). Les niveaux disent si c’est un minimum ou un maximum.", { qfig:[niv("Niveaux 6,05 à 7,4", [-.6,4], [.2,5.8], F8, [6.05,6.2,6.5,7,7.3,7.4], [["t",2.02,3.72,"6"],["t",1.02,1.72,"7,5"]])] });
calc("r10", XY7("ex. 10"), "niv sta", 5, `Voici des courbes de niveau de $f(x_1 ; x_2) = x_1^3/3 + x_2^2 + 4x_1 + 3x_2$. Détermine graphiquement les points de selle et les extrema.`,
 [["", [["Points de selle", st2([])], ["Extrema", st2([])]], `Aucune courbe fermée, aucun croisement : ni extremum, ni point de selle. Vérification : $(∂f)/(∂x_1) = x_1^2 + 4 >= 4$ ne s’annule jamais. (Le syllabus ne donne pas de réponse pour cet exercice ; celle-ci est la mienne, et elle s’accorde avec l’ex. 4 c).)`]],
 "Des courbes ouvertes qui se suivent sans se croiser : la fonction n’a aucun point stationnaire dans la zone.", { qfig:[niv("Niveaux − 50 à 50", [-8,8], [-10,9], (x, y) => x ** 3 / 3 + y * y + 4 * x + 3 * y, [-50,-20,-10,0,10,20,50], [], [2,2])] });
