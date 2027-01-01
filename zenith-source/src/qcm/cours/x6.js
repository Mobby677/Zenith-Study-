/* ===== MATHÉMATIQUES, CHAPITRE 6 ===== */
chapter({ id:"x6", course:"math", n:"6", t:"Optimisation libre d’une fonction d’une variable",
  themes:{ sta:"Points stationnaires", glo:"Local ou global", int:"Sur un intervalle", eco:"Applications économiques", inf:"Points d’inflexion" },
  prof:{ intro:XQi, base:XQ2, absent:"Les deux syllabus posent les mêmes trois questions : trouver les points stationnaires, dire s’ils sont locaux ou globaux, recommencer sur un intervalle fermé ou ouvert. Les problèmes économiques (bénéfice, coût moyen) font le lien avec la micro." } });

const XT6 = n => XS + "Ch. 6, " + n + XO, XY6 = n => XR + "Ch. 6, " + n + XO, S1 = L => ({ set:L.map(v => [v]), n:["x"] });
const F60 = x => x ** 4 / 20 - x ** 3 / 15 - 3 * x * x / 5 + 2, X61 = [{ xy:1, t:"x⁴/20 − x³/15 − 3x²/5 + 2", x:[-3.6,4.8], y:[-2,6], xl:"x", yl:"y", grid:[1,2], items:[["f","D","",F60,-3.6,4.8],["p",-2,.9333,"min",0,[-6,16]],["p",0,2,"max",0],["p",3,-1.15,"min",0,[-6,16]]] }];

calc("s0", XT6("exercice résolu 6.1"), "sta glo", 9, `$f(x) = x^4/20 - x^3/15 - (3x^2)/5 + 2$ sur ℝ.`,
 [["Points stationnaires ?", [["x", S1([-2,0,3])]], `$f'(x) = 1/5 x (x^2 - x - 6) = 1/5 x (x+2)(x-3)$.`],
  ["Minimum global, minimum local non global, maximum local ?", [["Min. global : x =", 3], ["Min. local : x =", -2], ["Max. local : x =", 0]], `$f''(x) = 1/5 (3x^2 - 2x - 6)$ : 2, − 6/5 et 3. $f(-2) ≈ 0,93$ et $f(3) = -1,15$. Le maximum n’est pas global : $f(1000)$ est bien plus grand que $f(0)$.`, X61]],
 "Local : le signe de f″. Global : compare les valeurs de f, et regarde aux infinis.");
calc("s0i", XT6("exercice résolu 6.2"), "int glo", 9, `Même fonction : $f(x) = x^4/20 - x^3/15 - (3x^2)/5 + 2$, sur différents intervalles.`,
 [["Sur $[-2 ; 0]$ ?", [["Min. global : x =", -2], ["Max. global : x =", 0]], `Entre − 2 et 0, la fonction ne fait que croître.`, X61],
  ["Sur $]-2 ; 0[$ ? (ensemble des extrema)", [["Extrema", S1([])]], `Les bornes ne peuvent pas être atteintes : <b>aucun</b> extremum.`],
  ["Sur $[-1 ; 1]$ ?", [["Max. global : x =", 0], ["Min. global : x =", 1], ["Min. local : x =", -1]], `$f(-1) = 91/60$ et $f(1) = 83/60$ : le plus petit est en 1.`],
  ["Sur $]-1 ; 1[$ ?", [["Max. global : x =", 0], ["Minima", S1([])]], `Les bornes sont exclues : il ne reste que le maximum.`]],
 "Borne incluse : candidate. Borne exclue : elle disparaît.");
calc("s1", XT6("ex. 1, 2 et 3"), "sta inf glo", 12, `Extrema éventuels.`,
 [["1) $f(x) = (x-1)^3 (x+1)$", [["Min. global : x =", "-1/2"], ["Points d’inflexion", S1([0,1])]], `$f'(x) = (x-1)^2 (4x+2)$. $f''(x) = 12x(x-1)$. En $x = 1$, $f' = 0$ mais $f''$ s’annule et change de signe : inflexion, pas extremum.`],
  ["2) $f(x) = x^3 - 1$", [["Extrema", S1([])], ["Point d’inflexion : x =", 0]], `$f'(0) = 0$, mais $f''(x) = 6x$ change de signe en 0.`],
  ["3) $f(x) = x^3 + x^2 - 1$", [["Min. local : x =", 0], ["Max. local : x =", "-2/3"]], `$x(3x+2) = 0$ ; $f'' = 6x + 2$ vaut 2 puis − 2. Un polynôme de degré 3 n’a pas d’extremum global sur ℝ.`]],
 "$f' = 0$ et $f'' = 0$ : regarde si f″ change de signe.");
calc("s4", XT6("ex. 4, 5 et 7"), "sta glo", 9, `Extrema éventuels.`,
 [["4) $f(q) = q^2 - 5q + 8$, $q > 0$", [["Min. global : q =", 2.5]], `$2q - 5 = 0$, $f'' = 2$.`],
  ["5) $g(x) = 2x + 8/x$, $x > 0$", [["Min. global : x =", 2], ["Valeur minimale", 8]], `$2 - 8/x^2 = 0$ : $x = +-2$, mais $-2$ n’est pas dans le domaine.`],
  ["7) $j(x) = (x-1) e^x$", [["Min. global : x =", 0], ["Valeur minimale", -1]], `$j'(x) = x e^x$. $j''(x) = (x+1) e^x$, donc $j''(0) = 1$.`]],
 "Relis le domaine avant de donner ta réponse.");
calc("s6", XT6("ex. 6 et 8"), "int glo", 14, `Extrema sur un intervalle.`,
 [["$h(x) = 1/6 (x^3 - 6x^2 + 9x + 6)$ sur ℝ ?", [["Max. local : x =", 1], ["Min. local : x =", 3]], `$h'(x) = 1/2 (x-1)(x-3)$.`],
  ["Sur $[0 ; 3]$ ?", [["Min. globaux", S1([0,3])], ["Max. global : x =", 1]], `$h(0) = h(3) = 1$ et $h(1) = 5/3$ : deux minima globaux à égalité.`],
  ["Sur $[-1 ; 5]$ ?", [["Min. global : x =", -1], ["Max. global : x =", 5]], `$h(-1) = -5/3$ et $h(5) = 13/3$. 1 et 3 redeviennent des extrema locaux.`],
  ["$F(x) = 1 + x^2 e^(-4x^2)$ sur $[-1 ; 1/2]$ ?", [["Min. global : x =", 0], ["Max. globaux", S1(["-1/2","1/2"])], ["Min. local : x =", -1]], `$F'(x) = 2x(1 - 4x^2) e^(-4x^2)$. $F(0) = 1$, $F(+-1/2) = 1 + 1/(4e)$, $F(-1) = 1 + e^(-4)$.`]],
 "Fais un petit tableau : points stationnaires + bornes incluses, avec la valeur de f. Tout se lit dessus.");
calc("s9", XT6("ex. 9 et 10"), "eco sta", 13, `Applications économiques.`,
 [["Le revenu est $R(p) = 1500 p e^(-p/100)$. Quel prix le maximise ?", [["p", 100]], `$R'(p) = 1500 e^(-p/100) (1 - p/100)$.`],
  ["Un fabricant de lecteurs de CD a pour coût total $4q^2 + 300q + 10.000$ € par semaine. La demande est $q = 100 - 2 sqrt(p)$. Bénéfice $B(q)$ ?", [["B(q) =", "q^3/4-54q^2+2200q-10000"]], `$p = ((100 - q)/2)^2$, donc $R = q^3/4 - 50q^2 + 2500q$.`],
  ["Quelle production (entière) lui procure le bénéfice maximal ?", [["q", 25]], `$3/4 q^2 - 108q + 2200 = 0$ : $q ≈ 24,6$ (maximum) ou $119,4$ (minimum, et hors demande). $B(25) = 15.156$ contre $B(24) = 15.152$.`]],
 "Bénéfice = prix × quantité − coût. Inverse la demande pour tout écrire en q.");
calc("s11", XT6("ex. 11 et 12"), "eco sta", 13, `Applications économiques.`,
 [["La firme Channel vend $q = 100 - 2p$ télévisions par jour ; son coût est $1/4 q^2 + 35q + 25$. Quel niveau maximise le bénéfice ?", [["B(q) =", "-3/4*q^2+15q-25"], ["q", 10]], `$p = 50 - q/2$. $B' = -3/2 q + 15 = 0$.`],
  ["Pour quel niveau le coût unitaire est-il minimum ?", [["q", 10], ["Coût unitaire", 40]], `$C/q = q/4 + 35 + 25/q$ : $1/4 = 25/q^2$.`],
  ["S.E. fabrique $q = (MO^2)/25 (3 - (MO)/12)$ machines par mois. Quel effectif maximise la production ?", [["MO", 24]], `Avec $x$ travailleurs : $q = (3x^2)/25 - x^3/300$, $q' = x (24 - x)/100$. $x = 0$ est un minimum.`]],
 "Coût unitaire = coût total divisé par q. Ne le confonds pas avec le coût marginal.");
calc("r1", XY6("ex. 1 et exemple"), "sta glo inf", 16, `Extrema sur ℝ, locaux ou globaux.`,
 [["a) $x^4 + x^3 - 5x^2 + 1$", [["Min. global : x =", -2], ["Max. local : x =", 0], ["Min. local : x =", "5/4"]], `$f(-2) = -11$ et $f(5/4) ≈ -2,42$.`],
  ["b) $x^4 - 8x^2 + 4$", [["Min. globaux", S1([-2,2])], ["Max. local : x =", 0], ["Points d’inflexion", S1(["-2/sqrt(3)","2/sqrt(3)"])]], `$4x(x^2 - 4) = 0$. $f(+-2) = -12$. $f'' = 12x^2 - 16$ s’annule en $+-2/(sqrt(3))$.`, [{ xy:1, t:"x⁴ − 8x² + 4", x:[-3.2,3.2], y:[-14,14], xl:"x", yl:"y", grid:[1,5], items:[["f","D","",x => x ** 4 - 8 * x * x + 4,-3.1,3.1],["p",-2,-12,"",0],["p",2,-12,"",0],["p",0,4,"max. local",0]] }]],
  ["c) $x^4 + 2x^3 - 2x^2 + 2$", [["Min. global : x =", -2], ["Max. local : x =", 0], ["Min. local : x =", "1/2"]], `$2x(2x-1)(x+2) = 0$. $f(-2) = -6$.`],
  ["d) $6x^4 + (20x^3)/3 + 2x^2$", [["Min. local : x =", "-1/2"], ["Max. local : x =", "-1/3"], ["Min. global : x =", 0]], `$4x(3x+1)(2x+1) = 0$. $f(0) = 0$ et $f(-1/2) = 1/24$.`]],
 "Degré pair avec coefficient dominant positif : la fonction monte aux deux infinis, donc pas de maximum global.");
calc("r2", XY6("ex. 2 et 3"), "eco sta", 13, `Maximiser le profit.`,
 [["$q = 100 - p$ et $C(q) = 1/3 q^3 - 7q^2 + 111q + 50$. Quel $q$ maximise le profit ?", [["q", 11]], `$Π = -1/3 q^3 + 6q^2 - 11q - 50$. $-q^2 + 12q - 11 = 0$ : 1 (minimum) ou 11 (maximum, $Π'' = -10$).`],
  ["Une firme vend $240 - p$ tonnes d’alliage à $p$ dollars la tonne. Le coût total est $32.000/(240 - 2p) + 30$. Prix et quantité qui maximisent le bénéfice ?", [["p", 100], ["q", 140]], `$240 - 2p - 64.000/((240-2p)^2) = 0$, donc $(240 - 2p)^3 = 64.000$ et $240 - 2p = 40$.`]],
 "Pose une nouvelle variable quand un bloc se répète : $u = 240 - 2p$.");
calc("r5", XY6("ex. 5 et 6"), "int glo", 13, `Extrema sur un intervalle.`,
 [["$x^4 + x^3 - 5x^2 + 1$ sur $[-2 ; 2]$ ?", [["Min. global : x =", -2], ["Max. global : x =", 2]], `$f(2) = 5$, $f(0) = 1$, $f(-2) = -11$. Locaux : 0 (maximum) et 5/4 (minimum).`],
  ["Sur $[-1 ; 0]$ ?", [["Min. global : x =", -1], ["Max. global : x =", 0]], `$f(-1) = -4$.`],
  ["Sur $[-3 ; 0]$ ?", [["Max. global : x =", -3], ["Min. global : x =", -2], ["Max. local : x =", 0]], `$f(-3) = 10$.`],
  ["$x^4 - 8x^2 + 4$ sur $[-2 ; 3]$ ?", [["Min. globaux", S1([-2,2])], ["Max. global : x =", 3], ["Max. local : x =", 0]], `$f(3) = 13$, $f(0) = 4$, $f(+-2) = -12$.`]],
 "Restreindre l’intervalle peut transformer un extremum local en extremum global.");
calc("r7", XY6("ex. 7 et 8"), "int glo", 13, `Bornes incluses ou exclues.`,
 [["$x^4 + 2x^3 - 2x^2 + 2$ sur $[-4 ; 2]$ ?", [["Max. global : x =", -4], ["Min. global : x =", -2], ["Maxima locaux", S1([0,2])], ["Min. local : x =", "1/2"]], `$f(-4) = 98$, $f(2) = 26$, $f(0) = 2$.`],
  ["Sur $]-4 ; 2]$ : maximum global ?", [["Max. globaux", S1([])]], `La fonction s’approche de 98 sans l’atteindre. 2 reste un maximum <b>local</b> : des valeurs plus grandes existent près de − 4.`],
  ["$6x^4 + (20x^3)/3 + 2x^2$ sur $[-1/4 ; 1/4]$ ?", [["Min. global : x =", 0], ["Max. global : x =", "1/4"], ["Max. local : x =", "-1/4"]], `$f(1/4) ≈ 0,253$ et $f(-1/4) ≈ 0,044$. Sur $]-1/4 ; 1/4[$, il ne reste que le minimum global en 0.`]],
 "Exclure une borne n’améliore jamais le classement des autres points.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Candidats sur un intervalle fermé", "int",
 `Où chercher les extrema globaux d’une fonction dérivable sur $[a ; b]$ ?`,
 ["Aux points stationnaires seulement","Aux bornes seulement","Là où $f''$ s’annule","Aux points stationnaires et aux bornes","Là où $f$ s’annule"], 3,
 `Une borne peut être un extremum sans que la dérivée y soit nulle.`,
 ["On oublierait les bornes.","On oublierait l’intérieur.","Ce sont des points d’inflexion possibles.","Bonne réponse.","Ce sont les racines."],
 "Intervalle fermé : tableau des valeurs aux points stationnaires <b>et</b> aux bornes.");
qcm("p2", "P|Point d’inflexion", "inf",
 `$f'(x^"*") = 0$, $f''(x^"*") = 0$, et $f''$ change de signe en $x^"*"$. Que vaut $x^"*"$ ?`,
 ["Un minimum local","Un maximum local","Un point d’inflexion","Un minimum global","Une borne"], 2,
 `La concavité change : la courbe a une tangente horizontale, mais continue dans le même sens.`,
 ["Il faudrait $f'' > 0$.","Il faudrait $f'' < 0$.","Bonne réponse.","Pas d’extremum ici.","Aucun rapport."],
 "Exemple à garder en tête : $x^3$ en 0.");
qcm("p3", "P|Intervalle ouvert", "int",
 `$f(x) = 2x$ sur $]0 ; 3[$. Combien d’extrema ?`,
 ["Aucun","Un","Deux","Trois","Une infinité"], 0,
 `Pas de point stationnaire, et les bornes 0 et 3 sont exclues.`,
 ["Bonne réponse.","Aucune des bornes n’est atteinte.","Ce serait le cas sur $[0 ; 3]$.","Impossible pour une droite.","Ce serait une fonction constante."],
 "Crochet vers l’extérieur : borne exclue, donc pas d’extremum là.");
qcm("p4", "P|Convexité", "inf",
 `Sur un intervalle, $f''(x) > 0$. Comment est la courbe ?`,
 ["Croissante","Convexe","Concave","Décroissante","Constante"], 1,
 `Signe + : <b>convexe</b>, tournée vers le haut.`,
 ["C’est le signe de $f'$ qui le dit.","Bonne réponse.","Signe −.","C’est le signe de $f'$ qui le dit.","$f''$ serait nulle."],
 "f′ : monte ou descend. f″ : creux ou bosse.");
qcm("p5", "P|Local ou global", "glo",
 `$f(x) = x^4 - 2x^2$ sur ℝ. Que se passe-t-il en $x = 0$ ?`,
 ["Un minimum global","Un maximum global","Un point d’inflexion","Un minimum local non global","Un maximum local non global"], 4,
 `$f'(x) = 4x(x^2 - 1)$, $f''(0) = -4 < 0$. Mais $f(2) = 8 > f(0) = 0$.`,
 ["Les minima sont en $+-1$.","La fonction tend vers l’infini.","$f''(0) != 0$.","$f'' < 0$ : c’est un maximum.","Bonne réponse."],
 "Pour un maximum global, aucune valeur de f ne doit dépasser.");
calc("p6", "P|Profit d’un monopole", "eco", 8,
 `La demande est $P = 60 - Q$ et le coût total $C = Q^2 + 4Q + 10$.`,
 [["Quantité, prix et profit maximal ?", [["Q", 14], ["P", 46], ["Profit", 382]], `$Π = -2Q^2 + 56Q - 10$, $Π' = -4Q + 56 = 0$, $Π'' = -4$.`]],
 "Prix : reporte Q dans la demande, jamais dans le coût.");
calc("p7", "P|Coût moyen et coût marginal", "eco", 8,
 `Le coût total est $C(Q) = Q^3 - 8Q^2 + 30Q$, avec $Q > 0$.`,
 [["Quantité qui minimise le coût moyen, et sa valeur ?", [["Q", 4], ["CM", 14]], `$C/Q = Q^2 - 8Q + 30$, donc $2Q - 8 = 0$.`],
  ["Coût marginal en cette quantité ?", [["Cm", 14]], `$3Q^2 - 16Q + 30 = 48 - 64 + 30 = 14$ : au minimum du coût moyen, le coût marginal lui est <b>égal</b>.`]],
 "Le coût marginal coupe le coût moyen en son minimum : tu peux t’en servir pour vérifier.");
calc("p8", "P|Quatre candidats à égalité", "int glo", 8,
 `$f(x) = x^3 - 3x^2$ sur $[-1 ; 3]$.`,
 [["Minima globaux et maxima globaux ?", [["Min. globaux", S1([-1,2])], ["Max. globaux", S1([0,3])]], `$f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$.`]],
 "Un extremum global peut être atteint en plusieurs points : donne-les tous.");
calc("p9", "P|Maximum et inflexion", "sta inf", 8,
 `$f(x) = x e^(-x/2)$ sur ℝ.`,
 [["Maximum (abscisse et valeur) et point d’inflexion ?", [["Max. : x =", 2], ["f(x)", "2/e"], ["Inflexion : x =", 4]], `$f' = e^(-x/2) (1 - x/2)$ ; $f'' = e^(-x/2) (x/4 - 1)$.`]],
 "Une exponentielle ne s’annule jamais : mets-la en évidence et oublie-la.");
calc("p10", "P|Recette maximale et élasticité", "eco", 9,
 `La demande est $Q = 200 e^(-P/50)$.`,
 [["Prix qui maximise la recette, et recette maximale ?", [["P", 50], ["Recette", "10000/e"]], `$R = 200 P e^(-P/50)$, $R' = 200 e^(-P/50) (1 - P/50)$.`],
  ["Élasticité-prix à ce prix ?", [["ε", -1]], `$ε = -P/50 = -1$ : la recette est maximale quand l’élasticité vaut $-1$.`]],
 "Même résultat que dans ton cours de micro : recette maximale, élasticité unitaire.");
calc("p11", "P|Aire maximale", "eco sta", 6,
 `Tu clôtures un terrain rectangulaire avec 100 m de clôture.`,
 [["Dimensions et aire maximale ?", [["Côté (m)", 25], ["Aire (m²)", 625]], `$A = x(50 - x)$, $A' = 50 - 2x = 0$ : un carré.`]],
 "Deux inconnues, une contrainte : élimine une inconnue (c’est la méthode de substitution du chapitre 8).");
calc("p12", "P|Un paramètre dans l’optimum", "sta", 7,
 `$f(x) = -x^2 + 2 a x + 5$, où $a$ est un paramètre positif.`,
 [["Abscisse et valeur du maximum ?", [["x =", "a"], ["f(x) =", "a^2+5"]], `$-2x + 2a = 0$ ; $-a^2 + 2a^2 + 5$.`]],
 "Un paramètre se traite comme un nombre jusqu’au bout.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Trouver les extrema", [
 ["La méthode en 5 étapes",1,`<ol><li>Calcule $f'(x)$.</li><li>Résous $f'(x) = 0$ dans le domaine : ce sont les <b>points stationnaires</b>.</li><li>Calcule $f''(x)$.</li><li>Signe de $f''$ en chaque point : + minimum, − maximum, 0 avec changement de signe : point d’inflexion.</li><li>Compare les valeurs de $f$ pour dire local ou global.</li></ol>`],
 ["Local ou global",1,`<ul><li><b>Global</b> : la plus grande (ou la plus petite) valeur sur <b>tout</b> le domaine considéré.</li><li><b>Local</b> : seulement au voisinage.</li></ul><p>Sur ℝ, regarde ce que fait $f$ aux infinis.</p>`],
 ["Point d’inflexion",0,`<p>La concavité change de sens. Entre deux extrema successifs, il y en a toujours un.</p>`] ]);
syn("2. Tableau de signes", [
 ["Règles",1,`${tb("Signe|Ce que fait la courbe","$f' > 0$|elle monte","$f' < 0$|elle descend","$f'' > 0$|convexe, en creux","$f'' < 0$|concave, en bosse")}<p>Avant un maximum la pente est positive, après elle est négative. Pour un minimum, l’inverse.</p>`],
 ["Un seul maximum trouvé",0,`<p>Il n’est pas forcément global : $x^4 + 2x^3 - 5x^2 + 2$ a un maximum en 0, avec $f(0) = 2$, mais $f(1,5) = 2,5625$.</p>`] ]);
syn("3. Sur un intervalle", [
 ["Candidats",1,`<p>Points stationnaires <b>dans</b> l’intervalle + bornes <b>incluses</b>. Calcule $f$ partout et classe.</p>`],
 ["Crochets",1,`<p>$[a ; b]$ : bornes candidates. $]a ; b[$ : bornes exclues, donc jamais extremum. Une fonction peut n’avoir aucun extremum sur un intervalle ouvert.</p>`] ]);
syn("4. Applications économiques", [
 ["Bénéfice",1,`<p>$B(q) = p(q) q - C(q)$. Inverse la demande pour exprimer $p$ en fonction de $q$.</p>`],
 ["Coût unitaire",1,`<p>$C(q)/q$. En son minimum, il est égal au coût marginal.</p>`],
 ["Cohérence",0,`<p>Rejette une quantité négative, ou une quantité pour laquelle le prix serait négatif. Arrondis à l’entier en comparant les deux voisins.</p>`] ]);

_c.EXAMS = [ { s:"Interro de novembre", on:"Aucune question", pts:"0", d:"Matière non vue.", v:0 } ];
_c.PATTERNS = [ { t:"Polynôme de degré 4 avec trois points stationnaires", n:"Les deux syllabus", d:"Mise en évidence de x, équation du 2e degré, puis comparaison des deux minima.", ex:["x6-s0","x6-r1"] }, { t:"La même fonction sur plusieurs intervalles", n:"6 exercices", d:"Seuls les crochets changent. Tout l’intérêt est là.", ex:["x6-s0i","x6-s6","x6-r5","x6-r7"] }, { t:"Bénéfice, revenu, coût moyen", n:"6 exercices", d:"Construire la fonction à optimiser est la vraie difficulté ; la dérivée est facile.", ex:["x6-s9","x6-s11","x6-r2"] } ];
_c.TRAPS = [ ["Énoncé","$]-4 ; 2]$ lu comme $[-4 ; 2]$","Regarde le sens de chaque crochet."],["Raisonnement","« Un seul maximum, donc global »","Vérifie aux infinis ou aux bornes."],["Raisonnement","f′ = 0 et f″ = 0, donc extremum","Regarde si f″ change de signe."],["Calcul","Oublier les bornes","Elles sont candidates si elles sont incluses."],["Calcul","Garder un point hors du domaine","$-2$ quand $x > 0$."],["Énoncé","Donner la valeur de f quand on demande x","« En quel point ? » : x. « Quelle valeur ? » : f(x)."],["Raisonnement","Confondre coût unitaire et coût marginal","C/q d’un côté, C′ de l’autre."] ];
_c.FORMULAS = [ ["Point stationnaire","$f'(x^\"*\") = 0$","$x^\"*\"$ dans le domaine"],["Minimum local","$f'(x^\"*\") = 0$ et $f''(x^\"*\") > 0$",""],["Maximum local","$f'(x^\"*\") = 0$ et $f''(x^\"*\") < 0$",""],["Point d’inflexion","$f''(x^\"*\") = 0$ et changement de signe",""],["Bénéfice","$B(q) = p(q) q - C(q)$","demande inversée"],["Coût moyen minimal","$C'(q) = C(q)/q$","$q > 0$"] ];
_c.COMPARE = [ { t:"Ce que dit chaque dérivée", h:["","> 0","< 0"], r:[["$f'$","croissante","décroissante"],["$f''$","convexe","concave"]] }, { t:"Intervalle fermé ou ouvert", h:["","$[a ; b]$","$]a ; b[$"], r:[["Bornes candidates","oui","non"],["Extrema globaux","toujours, si f est continue","parfois aucun"]] } ];
_c.REFLEXES = ["f′ = 0, puis f″, puis je compare les valeurs.","Je regarde les crochets avant de commencer.","Une exponentielle ne s’annule jamais.","Bénéfice : j’inverse d’abord la demande.","Je donne tous les points à égalité."];
_c.CARDS = [ ["Qu’est-ce qu’un point stationnaire ?","Une solution de f′(x) = 0 qui appartient au domaine."],["f″ > 0 en un point stationnaire ?","Minimum local."],["f″ < 0 en un point stationnaire ?","Maximum local."],["f″ = 0 avec changement de signe : quel point ?","Point d’inflexion."],["Où chercher les extrema globaux sur [a ; b] ?","Aux points stationnaires et aux deux bornes."],["Une borne exclue peut-elle être un extremum ?","Non."],["Maximum global : définition ?","La plus grande valeur atteinte sur tout le domaine considéré."],["Au minimum du coût moyen, que vaut le coût marginal ?","Le coût moyen."],["Quand la recette est-elle maximale ?","Quand l’élasticité-prix vaut − 1."] ];
