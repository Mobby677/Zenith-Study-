/* ===== MATHÉMATIQUES, CHAPITRE 8 (suite) : exercices des syllabus ===== */
suite("x8");
const F9 = (x, y) => x ** 4 + y * y / 2 - x * x / 2 - y + 111, F83 = (x, y) => 2 * x * x * y + x * x + 4;

apres("s3");
calc("s3b", XT8("ex. 3, λ, et ex. 6, tangence"), "lag gra hes", 12,
 `$F(x_1 ; x_2) = 6x_1 + 8x_2 - 8$ sous $(x_1 - 4)^2 + (x_2 - 3)^2 = 25$. Maximum en $(7 ; 7)$, minimum en $(1 ; -1)$.`,
 [["Valeur de $λ$ en chaque point ?", [["Au maximum", 1], ["Au minimum", -1]], `$6 - 2λ(x_1 - 4) = 0$ : en $(7 ; 7)$, $6 = 6λ$ ; en $(1 ; -1)$, $6 = -6λ$.`],
  ["Déterminant de la hessienne bordée en chaque point ?", [["En (7 ; 7)", 200], ["En (1 ; −1)", -200]], `$HL = mat(0,-2(x_1-4),-2(x_2-3);-2(x_1-4),-2λ,0;-2(x_2-3),0,-2λ)$. En $(7 ; 7)$ : $mat(0,-6,-8;-6,-2,0;-8,0,-2)$, de déterminant $200 > 0$, maximum. En $(1 ; -1)$ : $-200 < 0$, minimum.`],
  ["Vérifie que la contrainte et la courbe de niveau optimal ont la même tangente. Écris-la sous la forme $3x_1 + 4x_2 = c$.", [["c en (7 ; 7)", 49], ["c en (1 ; −1)", -1]], `<p>En $(7 ; 7)$, courbe de niveau : $6(x_1 - 7) + 8(x_2 - 7) = 0$. Contrainte : $2*3(x_1 - 7) + 2*4(x_2 - 7) = 0$. C’est la même droite, $3x_1 + 4x_2 = 49$.</p><p>En $(1 ; -1)$, courbe de niveau : $6(x_1 - 1) + 8(x_2 + 1) = 0$. Contrainte : $-6(x_1 - 1) - 8(x_2 + 1) = 0$. Même droite, $3x_1 + 4x_2 = -1$.</p>`]],
 "Même tangente = dérivées partielles proportionnelles, et le coefficient de proportion est $λ$.");

apres("s5");
calc("s5b", XT8("ex. 5 et exercice résolu 8.3, tangentes"), "gra", 9,
 `Vérifie analytiquement que la courbe de contrainte et la courbe de niveau optimal sont tangentes.`,
 [["Exercice résolu : $F = (x-1)^2 + (y-1)^2$ sous $x - y = 1$, en $(1,5 ; 0,5)$. Dérivées partielles de F, et tangente $x - y = c$ ?", [["∂F/∂x", 1], ["∂F/∂y", -1], ["c", 1]], `$2(1,5 - 1) = 1$ et $2(0,5 - 1) = -1$. Tangente : $1(x - 1,5) - 1(y - 0,5) = 0$, soit $x - y = 1$ : c’est la contrainte elle-même.`],
  ["Ex. 5 : $F = x_1 x_2$ sous $x_1 + x_2 = 3$, en $(3/2 ; 3/2)$. Niveau optimal, et tangente $x_1 + x_2 = c$ ?", [["Niveau", "9/4"], ["c", 3]], `$(∂F)/(∂x_1) = x_2 = 3/2$ et $(∂F)/(∂x_2) = x_1 = 3/2$. Tangente : $3/2 (x_1 - 3/2) + 3/2 (x_2 - 3/2) = 0$, soit $x_1 + x_2 = 3$.`, [niv("La droite touche l’hyperbole de niveau 2,25 sans la traverser", [-4,5], [-3,4.5], (x, y) => x * y, [.25,1,2.25,5], [["l","R","x₁ + x₂ = 3",[[-1.5,4.5],[5,-2]]],["p",1.5,1.5,"max",0]])]]],
 "Contrainte linéaire : sa tangente, c’est elle-même. Il suffit de vérifier celle de la courbe de niveau.");
calc("s7b", XT8("ex. 7 a) et c)"), "gra", 11,
 `$F(x_1 ; x_2) = 2x_1^3 + 2x_2^3 - 9x_1^2 - 18x_2^2 + 12x_1 + 48x_2$.`,
 [["a) Sans contrainte : extrema locaux et points de selle ?", [["Maximum local", st2([[1,2]])], ["Minimum local", st2([[2,4]])], ["Points de selle", st2([[1,4],[2,2]])]], `$6(x_1 - 1)(x_1 - 2) = 0$ et $6(x_2 - 2)(x_2 - 4) = 0$. $HF = mat(12x_1 - 18,0;0,12x_2 - 36)$.`],
  ["c) Graphiquement, sous $0,5 <= x_1 <= 2$ et $1,5 <= x_2 <= 4$ ?", [["Maximum", st2([[1,2]])], ["Minima", st2([[.5,1.5],[2,1.5],[.5,4],[2,4]])]], `$(1 ; 2)$ est dans la zone, au niveau 45. Les minima sont aux 4 coins : 42,25 en bas, 36 en haut. $(2 ; 4)$, le minimum libre, est lui-même un coin.`, [niv("Contraintes : le rectangle", [-.5,4], [0,6], F7, [36.3,37,38,40,42.25,44,44.6], [["l","R","",[[.5,1.5],[2,1.5],[2,4],[.5,4],[.5,1.5]]],["l","G2","2x₁ − x₂ = 0",[[0,0],[2.9,5.8]]],["p",1,2,"",0],["p",2,4,"",0]])]]],
 "Trois questions différentes sur la même fonction : libre, sur une droite, sur un rectangle. Relis toujours laquelle on te pose.");

apres("s9");
calc("s9b", XT8("ex. 9 b), les huit points"), "lag gra", 9,
 `$F(x ; y) = x^4 + y^2/2 - x^2/2 - y + 111$ sous la contrainte $x^2 + (y - 1)^2 = 1$.`,
 [["Coordonnées des maxima sous la contrainte ?", [["Maxima", st2([[0,0],[0,2],[1,1],[-1,1]])], ["Valeur de F", 111]], `<p>$sys(4x^3 - x - 2λ x = 0; (y - 1)(1 - 2λ) = 0; x^2 + (y-1)^2 = 1)$</p><p>Cas $y = 1$ : $x = +-1$. Cas $λ = 1/2$ : $4x^3 - 2x = 0$, et $x = 0$ donne $y = 0$ ou $y = 2$.</p><p>Sur la contrainte, $F = x^4 - x^2 + 111$ : 111 en ces quatre points.</p>`],
  ["Coordonnées des minima sous la contrainte ?", [["Minima", st2([["1/sqrt(2)","1+1/sqrt(2)"],["1/sqrt(2)","1-1/sqrt(2)"],["-1/sqrt(2)","1+1/sqrt(2)"],["-1/sqrt(2)","1-1/sqrt(2)"]])], ["Valeur de F", 110.75]], `Cas $λ = 1/2$ avec $x^2 = 1/2$ : $(y - 1)^2 = 1/2$. $F = 1/4 - 1/2 + 111 = 110,75$.`, [{ ...niv("Le cercle traverse 4 vallées et 4 crêtes", [-1.7,1.7], [-.5,2.5], F9, [110.47,110.5,110.6,110.75,111,111.5], [["l","R","",cer(0,1,1)],["p",0,0,"max",0],["p",0,2,"max",0],["p",1,1,"max",0],["p",-1,1,"max",0],["p",Math.SQRT1_2,1 + Math.SQRT1_2,"min",0],["p",Math.SQRT1_2,1 - Math.SQRT1_2,"min",0],["p",-Math.SQRT1_2,1 + Math.SQRT1_2,"min",0],["p",-Math.SQRT1_2,1 - Math.SQRT1_2,"min",0]], [.5,.5]), xl:"x", yl:"y" }]]],
 "Utilise la contrainte pour simplifier F : ici $(y-1)^2 = 1 - x^2$ ramène tout à une seule variable.");

apres("r3");
calc("r1b", XY8("ex. 2 à 5, λ et hessienne bordée"), "lag hes", 16,
 `Pour chaque exercice, complète $λ$ et le déterminant de la hessienne bordée $HL$.`,
 [["2) $F = 3x_1 + 4x_2 - 4$ sous $(x_1-1)^2 + (x_2+1)^2 = 1$, minimum en $(2/5 ; -9/5)$", [["λ", -2.5], ["dét HL", -20]], `$3 - 2λ (x_1 - 1) = 0$ avec $x_1 - 1 = -3/5$ : $λ = -5/2$. $HL = mat(0,6/5,8/5;6/5,5,0;8/5,0,5)$. Au maximum, $λ = 5/2$ et $dét HL = 20$.`],
  ["3) $F = 2x_1^2 x_2 + x_1^2 + 4$ sous $x_1 = 2x_2 + 4$, maximum en $(0 ; -2)$", [["λ", 0], ["dét HL", 24]], `$HL = mat(0,-1,2;-1,4x_2+2,4x_1;2,4x_1,0)$. En $(0 ; -2)$ : $mat(0,-1,2;-1,-6,0;2,0,0)$. Au minimum $(2 ; -1)$ : $λ = -4$ et $dét HL = -24$.`],
  ["4) $F = x_1^2 + x_2$ sous $x_1^3 + x_2 = 0$, maximum en $(2/3 ; -8/27)$", [["λ", 1], ["dét HL", 2]], `$HL = mat(0,-3x_1^2,-1;-3x_1^2,2-6λ x_1,0;-1,0,0)$, de déterminant $-(2 - 6λ x_1)$ : $2$ en $x_1 = 2/3$, et $-2$ au minimum $(0 ; 0)$.`],
  ["5) $F = (x_1-1)^2 + (x_2-1)^2$ sous $x_1^2 + x_2^2 = 8$, maximum en $(-2 ; -2)$ et minimum en $(2 ; 2)$", [["λ au maximum", 1.5], ["dét HL au maximum", 32], ["λ au minimum", 0.5], ["dét HL au minimum", -32]], `$2(x_1 - 1) = 2λ x_1$ : en − 2, $-3 = -2λ$ ; en 2, $1 = 2λ$. $HL = mat(0,-2x_1,-2x_2;-2x_1,2-2λ,0;-2x_2,0,2-2λ)$.`]],
 "$λ = 0$ : le point est déjà stationnaire pour F sans contrainte. La contrainte ne gêne pas.");
calc("r6", XY8("ex. 6, méthode graphique"), "gra", 7,
 `Voici des courbes de niveau de $F(x ; y) = (x+2)(y+1)$. Représente la contrainte $2x + 3y - 65 = 0$, puis optimise graphiquement.`,
 [["Pour tracer la droite, il faut deux points. Où coupe-t-elle les axes ?", [["Si x = 0, y =", "65/3"], ["Si y = 0, x =", "65/2"]], `$3y = 65$, puis $2x = 65$. On relie $(0 ; 21,7)$ et $(32,5 ; 0)$.`],
  ["Point optimal, niveau et nature ?", [["Point", st2([[16,11]])], ["Niveau", 216], ["C’est un", { opt:["minimum","maximum"], v:1 }]], `La droite touche la courbe de niveau 216 : $(16+2)(11+1) = 216$. En s’éloignant de ce point sur la droite, on rencontre des niveaux de plus en plus bas : c’est un maximum sous la contrainte.`, [{ ...niv("La droite est tangente à la courbe de niveau 216", [-24,36], [-24,40], (x, y) => (x + 2) * (y + 1), [20,100,216], [["l","R","contrainte",[[-24,37.667],[36,-2.333]]],["p",16,11,"(16 ; 11)",0]], [10,10]), xl:"x", yl:"y" }]]],
 "Méthode graphique : trace la contrainte, cherche où elle touche une courbe de niveau, puis regarde les niveaux voisins.", { qfig:[{ ...niv("Niveaux 20, 100 et 216", [-24,36], [-24,40], (x, y) => (x + 2) * (y + 1), [20,100,216], [], [10,10]), xl:"x", yl:"y" }] });
calc("r8", XY8("ex. 8, méthode graphique"), "gra", 8,
 `Voici des courbes de niveau de $F(x_1 ; x_2) = 2x_1^2 x_2 + x_1^2 + 4$. Représente la contrainte $x_1 = 2x_2 + 4$, puis optimise graphiquement.`,
 [["Où la droite coupe-t-elle les axes ?", [["Si x₁ = 0, x₂ =", -2], ["Si x₂ = 0, x₁ =", 4]], `$0 = 2x_2 + 4$, puis $x_1 = 4$.`],
  ["Minimum sous la contrainte, et son niveau ?", [["Point", st2([[2,-1]])], ["Niveau", 0]], `La droite touche la courbe de niveau 0 en $(2 ; -1)$ : $2*4*(-1) + 4 + 4 = 0$. De part et d’autre, les niveaux montent : 2, puis 4.`, [niv("La droite est tangente à la courbe de niveau 0", [-3.4,4.2], [-2.3,1.2], F83, [-4,0,2,4,5,10], [["l","R","contrainte",[[-.6,-2.3],[4.2,.1]]],["p",2,-1,"min",0],["p",0,-2,"max",0]], [1,.5])],
  ],
  ["Il y a aussi un maximum local, plus difficile à voir. Lequel ?", [["Point", st2([[0,-2]])], ["Niveau", 4]], `En $x_1 = 0$, F vaut toujours 4 : l’axe vertical appartient au niveau 4. De part et d’autre de $(0 ; -2)$, sur la droite, F est plus petite que 4. Ici $λ = 0$ : la courbe de niveau n’est pas tangente, c’est F elle-même qui est stationnaire.`]],
 "Contrôle le dessin par substitution : $x_2 = (x_1 - 4)/2$ donne $f(x_1) = x_1^3 - 3x_1^2 + 4$, stationnaire en 0 et en 2.", { qfig:[niv("Niveaux − 4 à 10", [-3.4,4.2], [-2.3,1.2], F83, [-4,0,2,4,5,10], [], [1,.5])] });
