/* ===== STATISTIQUE, CHAPITRE 1 ===== */
chapter({ id:"s1", course:"stat", n:"1", t:"Niveaux de mesure, tableaux et graphiques",
  themes:{ niv:"Niveaux de mesure", tab:"Tableaux de fréquences", gra:"Graphiques", rep:"Fonction de répartition", den:"Densité de fréquence" },
  prof:{ intro:"Une petite partie des points, mais facile à prendre : choisir le bon graphique et justifier. Le mot « densité » revient dans les deux épreuves que tu as envoyées.",
    base:"Base : l’examen de janvier 2019 et l’interro d’avril 2013. Deux épreuves seulement, sans correctif dans ce que tu m’as envoyé : la fréquence des thèmes est donc à prendre avec prudence.",
    absent:"Niveaux de mesure, diagramme en escalier à construire, polygone cumulatif, formule de Sturges, classe ouverte : dans ton syllabus, jamais demandés dans ces deux épreuves." } });

/* petites fabriques de graphiques de statistique */
const hist = (t, lim, h, o = {}) => { const r = lim[lim.length - 1] - lim[0]; return { xy:1, t, x:o.x || [lim[0] - r * .06, lim[lim.length - 1] + r * .06], y:[0, Math.max(...h) * 1.18], xl:o.xl || "x", yl:o.yl || "", noTick:1, noY:1, tx:lim.map(v => [v, String(v).replace(".", ",")]), ty:o.ty || h.map(v => [v, String(+v.toFixed(4)).replace(".", ",")]), items:lim.slice(1).map((b, i) => ["B", lim[i], b, h[i]]).concat(o.items || []) }; };
const baton = (t, xs, hs, o = {}) => ({ xy:1, t, x:[Math.min(0, xs[0]) - .6, xs[xs.length - 1] + .8], y:[0, Math.max(...hs) * 1.18], xl:"x", yl:o.yl || "Fréquence", noTick:1, noY:1, tx:xs.map(v => [v, String(v)]), ty:hs.map(v => [v, String(v).replace(".", ",")]), items:xs.map((x, i) => ["b", x, hs[i]]) });
const esc = (t, xs, F, o = {}) => { const L = xs[xs.length - 1] + 1; return { xy:1, t, x:[Math.min(0, xs[0]) - .6, L + .3], y:[0, 1.12], xl:"x", yl:"F(x)", noTick:1, noY:1, tx:xs.map(v => [v, String(v)]), ty:F.map(v => [v, String(v).replace(".", ",")]), items:xs.flatMap((x, i) => [["l", "D", "", [[x, F[i]], [i + 1 < xs.length ? xs[i + 1] : L, F[i]]]], ["p", x, F[i], "", 0]]).concat(o.items || []) }; };
const poly = (t, lim, F, o = {}) => { const r = lim[lim.length - 1] - lim[0]; return { xy:1, t, x:[lim[0] - r * .08, lim[lim.length - 1] + r * .1], y:[0, 1.12], xl:"x", yl:"F(x)", noTick:1, grid:[r, .1], ty:[0, .25, .5, .75, 1].map(v => [v, String(v).replace(".", ",")]), noY:1, tx:lim.map(v => [v, String(v).replace(".", ",")]), items:[["l", "D", "", lim.map((v, i) => [v, F[i]])], ...lim.map((v, i) => ["p", v, F[i], "", 0])].concat(o.items || []) }; };
const nuage = (t, xs, ys, a, b, o = {}) => { const X = o.x || [Math.min(0, ...xs), Math.max(...xs) * 1.12], Y = o.y || [Math.min(0, ...ys), Math.max(...ys) * 1.15]; return { xy:1, t, x:X, y:Y, xl:o.xl || "x", yl:o.yl || "y", grid:o.g, items:[["o", xs.map((x, i) => [x, ys[i]])], ...(a == null ? [] : [["l", "O", o.lab || "ŷ", [[X[0], a + b * X[0]], [X[1], a + b * X[1]]]]])].concat(o.items || []) }; };
const SA19 = "A|Janvier 2019|", SA13 = "A|Interro d’avril 2013|", SNC = "|Pas de correctif dans tes fichiers : résolu par moi", SC = (n, c) => "S|Cours|" + n + "|" + (c || "Exemple résolu dans le cours, étapes rédigées par moi");
const NIV = v => ({ opt:["nominale","ordinale","d’intervalle","de rapport"], v });
const T13 = tb("#Durée (jours)|0 enfant|1 enfant|2 enfants|3 enfants","[0, 5[|212|267|314|460","[5, 10[|193|172|146|221","[10, 20[|175|149|89|102","[20, 60[|46|56|51|57");
const E13 = `<p>Une enquête sur l’absentéisme sur le marché du travail belge révèle les données suivantes, relatives à la durée des absences pour une autre raison que la maladie, exprimée en jours, et au nombre d’enfants des travailleurs, sur une période de un an :</p>${T13}`;

/* ---------- ANNALES ---------- */
open("a19-2", SA19 + "Question 2, 2 points" + SNC, "den gra", 6,
 `Combien vaut l’aire de l’« histogramme normé », encore appelé histogramme des densités de fréquences ? Expliquez.`,
 ["L’aire totale vaut 1","Base de chaque rectangle : l’intervalle de classe Δxᵢ","Hauteur : la densité de fréquence (fᵢ/n)/Δxᵢ","Aire d’un rectangle = fréquence relative de la classe","La somme des fréquences relatives vaut 1"],
 `<p>Elle vaut <b>1</b>.</p><p>Chaque rectangle a pour base $Δx_i$ et pour hauteur la densité de fréquence $(f_i // n)/(Δx_i)$. Son aire est donc</p>$$(f_i // n)/(Δx_i) * Δx_i = f_i/n$$<p>c’est-à-dire la <b>fréquence relative</b> de la classe. L’aire totale est la somme des fréquences relatives :</p>$$∑_i f_i/n = (∑_i f_i)/n = n/n = 1$$`,
 "« Expliquez » = écris l’aire d’un rectangle, puis la somme. La réponse « 1 » toute seule ne compte pas.");
calc("a13-1d", SA13 + "Question 1d, 1,5 point" + SNC, "den gra", 10, E13 + `<p>Représentez graphiquement la distribution des absences à l’aide d’un histogramme approprié. (Donne ici les hauteurs des rectangles.)</p>`,
 [["Quel histogramme est approprié ?", [["Histogramme des", { opt:["fréquences absolues","fréquences relatives","densités de fréquence"], v:2 }]], `Les classes n’ont pas la même largeur (5, 5, 10 et 40 jours) : il faut des <b>densités de fréquence</b>.`],
  ["Hauteur de chaque rectangle ?", [["[0, 5[", .0925, .0006], ["[5, 10[", .054, .0006], ["[10, 20[", .019, .0003], ["[20, 60[", .0019, .0001]], `<p>Totaux par ligne : 1253, 732, 515, 210 ; $n = 2710$.</p>${tb("Classe|$f_i$|$f_i // n$|$Δx_i$|Densité","[0, 5[|1253|0,462|5|0,0925","[5, 10[|732|0,270|5|0,0540","[10, 20[|515|0,190|10|0,0190","[20, 60[|210|0,077|40|0,0019")}`, [hist("Durée des absences : histogramme normé", [0,5,10,20,60], [.09247,.05402,.019,.00194], { xl:"jours", yl:"densité" })]]],
 "Classes de largeurs différentes : toujours des densités.");

/* ---------- EXERCICES DU COURS ---------- */
calc("s1", "S|Cours|Exercice 1, p. 12|Pas de correctif : résolu par moi", "niv", 5, `Course cycliste. L’ensemble des unités statistiques est l’ensemble des coureurs. Quel est le type des variables suivantes ?`,
 [["", [["La marque publicitaire", NIV(0)], ["Le numéro du dossard", NIV(0)], ["La place à l’arrivée", NIV(1)], ["L’écart par rapport au premier", NIV(2)], ["Le temps mis pour la course", NIV(3)]], `<p>Marque et dossard : on peut seulement dire « égal » ou « différent ». Place : on peut ranger, mais l’écart entre le 1er et le 2e n’est pas celui entre le 2e et le 3e.</p><p>Écart : c’est le temps de course mesuré avec un zéro posé <b>arbitrairement</b> au temps du premier, comme le mètre fixé à 1 m du sol dans ton cours. Temps de course : zéro naturel.</p>`]],
 "Trois questions dans l’ordre : je peux ranger ? je peux soustraire ? je peux diviser ?");
calc("s2", "S|Cours|Exercice 2, a) à d), p. 27|Pas de correctif : résolu par moi", "tab rep gra", 10, `50 familles interrogées sur le nombre de chambres de leur maison : 5 familles ont 1 chambre, 11 en ont 2, 25 en ont 3 et 9 en ont 4.`,
 [["Type de la variable ? Bon graphique pour les fréquences ?", [["Type", NIV(3)], ["Graphique", { opt:["histogramme","diagramme en bâtons","diagramme à secteurs"], v:1 }]], `Variable de rapport <b>discrète</b> : diagramme en bâtons.`, [baton("Nombre de chambres", [1,2,3,4], [5,11,25,9])]],
  ["Fréquence relative de 3 chambres ? $F(2)$, $F(3)$ et $F(2,5)$ ?", [["f/n", .5], ["F(2)", .32], ["F(3)", .82], ["F(2,5)", .32]], `$25/50$. Cumul : 0,10 ; 0,32 ; 0,82 ; 1. Entre 2 et 3, la marche est plate : $F(2,5) = F(2)$.`, [esc("Fonction de répartition", [1,2,3,4], [.1,.32,.82,1])]]],
 "F(x) se lit « part des observations inférieures <b>ou égales</b> à x ».");
calc("s3", "S|Cours|Exercice 3, a) et b), p. 27|Pas de correctif : résolu par moi", "den gra rep", 11, `<p>Une compagnie de taxis relève le kilométrage de ses véhicules pour une matinée.</p>${tb("Trajets (km)|[10; 20[|[20; 30[|[30; 40[|[40; 50[|[50; 70[","Nombre de taxis|9|13|22|10|11")}`,
 [["Quel graphique convient ? Densités de $[30 ; 40[$ et de $[50 ; 70[$ ?", [["Histogramme des", { opt:["fréquences absolues","fréquences relatives","densités de fréquence"], v:2 }], ["[30 ; 40[", .0338, .0005], ["[50 ; 70[", .0085, .0002]], `La dernière classe est deux fois plus large : densités. $22/(65*10)$ et $11/(65*20)$.`, [hist("Kilométrage des taxis", [10,20,30,40,50,70], [.01385,.02,.03385,.01538,.00846], { xl:"km", yl:"densité" })]],
  ["Fonction de répartition : $F(30)$ et $F(50)$ ?", [["F(30)", .338, .003], ["F(50)", .831, .003]], `$22/65$ et $54/65$. Variable continue : ligne brisée, le <b>polygone cumulatif</b>.`, [poly("Polygone cumulatif", [10,20,30,40,50,70], [0,.1385,.3385,.6769,.8308,1])]]],
 "Compare les largeurs de classe <b>avant</b> de choisir l’histogramme.");
calc("s4", SC("p. 17 et 18"), "rep tab", 6, `Nombre d’enfants de 50 familles : effectifs 8, 12, 15, 7, 4, 3, 1 pour 0, 1, 2, 3, 4, 5, 6 enfants.`,
 [["$F(1)$, $F(1,6)$, $F(3)$ et $F(10)$ ?", [["F(1)", .4], ["F(1,6)", .4], ["F(3)", .84], ["F(10)", 1]], `Cumul : 0,16 ; 0,40 ; 0,70 ; 0,84 ; 0,92 ; 0,98 ; 1. F est définie pour tout $x$ réel.`, [esc("Nombre d’enfants : diagramme en escalier", [0,1,2,3,4,5,6], [.16,.4,.7,.84,.92,.98,1])]]],
 "Une marche monte exactement là où il y a des observations.");
calc("s5", SC("p. 19 à 24"), "tab rep den", 10, `<p>Poids de 200 recrues, de 48 à 125 kg, groupés en classes de 8 kg.</p>${tb("Classe|46,5 à 54,5|54,5 à 62,5|62,5 à 70,5|70,5 à 78,5|78,5 à 86,5|86,5 à 94,5|94,5 à 102,5|102,5 à 110,5|110,5 à 118,5|118,5 à 126,5","$f_i$|6|15|42|58|45|15|10|6|2|1")}`,
 [["Nombre de classes conseillé par la formule de Sturges (avant arrondi) ? Amplitude si on choisit 10 classes, avant arrondi ?", [["k", 8.64, .05], ["Δx (kg)", 7.7]], `$1 + 3,322 log(200) = 8,64$. $(125 - 48)/10 = 7,7$, arrondi à 8.`],
  ["$F(70,5)$, $F(78,5)$ et, par interpolation, $F(75)$ ?", [["F(70,5)", .315], ["F(78,5)", .605], ["F(75)", .478, .002]], `$F(75) ≈ 0,315 + (0,605 - 0,315)/8 * 4,5$.`, [poly("Poids de 200 recrues", [46.5,54.5,62.5,70.5,78.5,86.5,94.5,102.5,110.5,118.5,126.5], [0,.03,.105,.315,.605,.83,.905,.955,.985,.995,1], { items:[["p",75,.478,"F(75)",1]] })]]],
 "Interpolation = règle de trois à l’intérieur d’une classe. C’est une <b>approximation</b>.");
calc("s6", SC("p. 22 et 25"), "den", 6, `${tb("Classe|[0 ; 10[|[10 ; 20[|[20 ; 50[|[50 ; 100[","$f_i$|25|25|25|25")}`,
 [["Densités de fréquence des quatre classes ?", [["[0 ; 10[", .025], ["[10 ; 20[", .025], ["[20 ; 50[", .00833, .0001], ["[50 ; 100[", .005]], `Même fréquence relative (0,25), mais des largeurs différentes : 10, 10, 30 et 50.`, [hist("Mêmes fréquences, densités différentes", [0,10,20,50,100], [.025,.025,.00833,.005], { yl:"densité" })]],
  ["Exploitations agricoles : 58.122 sur 198.704 ont de 1 à moins de 3 hectares. Densité de fréquence ?", [["Densité", .1463, .0006]], `$0,2925/2$.`]],
 "Comparer des fréquences n’a de sens que si les classes ont la même largeur.");
calc("s7", SC("p. 16"), "niv gra", 5, `Appartenance politique de 50 fonctionnaires : MR 8, CDH 12, PS 20, Ecolo 6, Autres 4.`,
 [["Type de la variable ? Bon graphique ? Part « Autres » en % ?", [["Type", NIV(0)], ["Graphique", { opt:["diagramme en bâtons","diagramme à secteurs","histogramme"], v:1 }], ["Autres (%)", 8]], `Pas de bâtons sur un axe gradué : les codes 1 à 5 ne sont pas des quantités. $4/50 = 8$ %.`]],
 "Variable nominale : secteurs ou barres verticales. Jamais de fonction de répartition.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Température", "niv", `La température en degrés Celsius est une variable…`,
 ["nominale","ordinale","d’intervalle","de rapport"], 2, `0 °C est posé par convention : 20 °C n’est pas « deux fois plus chaud » que 10 °C.`,
 ["On peut ranger et soustraire.","On peut aussi soustraire.","Bonne réponse.","Il faudrait un zéro naturel, comme en kelvins."],
 "Le zéro veut-il dire « rien du tout » ? Non : intervalle.");
qcm("p2", "P|Le code postal", "niv", `Le code postal d’une commune est une variable…`,
 ["nominale","ordinale","d’intervalle","de rapport"], 0, `Un code n’est qu’une étiquette, même si c’est un nombre.`,
 ["Bonne réponse.","Mons n’est pas « supérieure » à Bruxelles.","Soustraire deux codes n’a pas de sens.","Diviser deux codes non plus."],
 "Un nombre n’est pas toujours une quantité.");
qcm("p3", "P|Opérations permises", "niv", `Le grade vaut 1 pour Satisfaction, 2 pour Distinction, 3 pour Grande distinction. Quelle affirmation est correcte ?`,
 ["Grade 2 vaut deux fois grade 1","L’écart entre 1 et 2 égale l’écart entre 2 et 3","La moyenne des grades a un sens","On peut seulement ranger et comparer les grades"], 3, `Variable ordinale : équivalence et ordre, rien de plus.`,
 ["Un rapport demande une variable de rapport.","Aucune information sur les distances.","Il faudrait au moins une variable d’intervalle.","Bonne réponse."],
 "Ordinale : je range, je ne calcule pas.");
qcm("p4", "P|Somme des bâtons", "gra tab", `Dans un diagramme en bâtons des fréquences relatives en pour un, que vaut la somme des longueurs des bâtons ?`,
 ["$n$","$1$","$100$","Le nombre de bâtons","Cela dépend des données"], 1, `Chaque bâton a pour longueur $f_i // n$, et leur somme vaut 1.`,
 ["Ce serait avec les fréquences absolues.","Bonne réponse.","Ce serait en pour cent.","Aucun rapport.","Elle vaut toujours 1."],
 "Absolues : n. Relatives : 1. En % : 100.");
qcm("p5", "P|Aire d’un rectangle", "den", `Dans un histogramme normé, que représente l’aire d’un rectangle ?`,
 ["La densité de fréquence de la classe","L’amplitude de la classe","La fréquence relative de la classe","La fréquence absolue de la classe","La fréquence cumulée de la classe"], 2, `$(f_i // n)/(Δx_i) * Δx_i = f_i // n$.`,
 ["C’est la hauteur.","C’est la base.","Bonne réponse.","Il faudrait multiplier par n.","Il faudrait ajouter les rectangles précédents."],
 "Hauteur = densité, base = largeur, aire = fréquence.");
qcm("p6", "P|Comparer deux classes", "den", `La classe $[0 ; 10[$ contient 30 observations, la classe $[10 ; 40[$ en contient 45. Où les observations sont-elles les plus concentrées ?`,
 ["Dans $[0 ; 10[$","Dans $[10 ; 40[$","Autant dans les deux","Impossible à dire sans $n$"], 0, `Par unité de $x$ : 3 contre 1,5. Le nombre total $n$ divise les deux densités : il ne change pas l’ordre.`,
 ["Bonne réponse.","Plus d’observations, mais une classe trois fois plus large.","3 contre 1,5.","$n$ est le même pour les deux classes."],
 "Divise par la largeur avant de comparer.");
qcm("p7", "P|Lire F(x)", "rep", `Pour une variable discrète, $F(4) = 0,85$. Que signifie ce nombre ?`,
 ["85 % des observations valent 4","85 % des observations dépassent 4","85 % des observations sont strictement inférieures à 4","85 % des observations sont inférieures ou égales à 4"], 3, `$F(x)$ = fréquence relative ($X <= x$).`,
 ["Ce serait la hauteur de la marche en 4.","C’est 15 %.","Il manque les observations égales à 4.","Bonne réponse."],
 "Le « ou égal » compte pour une variable discrète.");
qcm("p8", "P|Classe ouverte", "den", `La dernière classe d’un tableau est « 100 et plus ». Que ne peut-on pas calculer pour elle ?`,
 ["Sa fréquence absolue","Sa densité de fréquence","Sa fréquence relative","Sa fréquence cumulée"], 1, `La densité demande la largeur $Δx$, inconnue ici. C’est pourquoi ton cours laisse un tiret.`,
 ["Un simple comptage suffit.","Bonne réponse.","$f_i // n$ suffit.","Elle vaut 1 pour la dernière classe."],
 "Classe ouverte : pas de largeur, pas de centre, pas de densité.");
qcm("p9", "P|Le bon graphique", "gra", `Quel graphique représente les fréquences <b>cumulées</b> d’une variable continue ?`,
 ["Un diagramme en escalier","Un histogramme normé","Un polygone cumulatif","Un diagramme en bâtons"], 2, `Ligne brisée qui joint les fréquences cumulées des limites supérieures de classe.`,
 ["Pour une variable discrète.","Il montre des densités.","Bonne réponse.","Fréquences non cumulées, variable discrète."],
 "Discrète cumulée : escalier. Continue cumulée : polygone.");
calc("p10", "P|Densité de fréquence", "den", 4, `Sur 120 observations, 30 se trouvent dans la classe $[20 ; 50[$.`,
 [["Fréquence relative et densité de fréquence ?", [["f/n", .25], ["Densité", .00833, .0001]], `$30/120$ puis $0,25/30$.`]],
 "Deux divisions : par n, puis par la largeur.");
calc("p11", "P|Remonter aux effectifs", "den tab", 4, `Une classe d’amplitude 5 a une densité de fréquence de 0,04. Il y a 150 observations.`,
 [["Combien d’observations dans la classe ?", [["fᵢ", 30]], `$0,04*5 = 0,2$ et $0,2*150 = 30$.`]],
 "Densité × largeur × n = effectif.");
calc("p12", "P|Lire une marche", "rep", 5, `Pour 80 observations d’une variable entière, $F(2) = 0,55$ et $F(3) = 0,8$.`,
 [["Combien d’observations valent 3 ? Que vaut $F(2,7)$ ? Combien dépassent 3 ?", [["Valent 3", 20], ["F(2,7)", .55], ["Dépassent 3", 16]], `$(0,8 - 0,55)*80$ ; marche plate ; $(1 - 0,8)*80$.`]],
 "Hauteur d’une marche = fréquence relative de la valeur.");
calc("p13", "P|Interpoler", "rep", 4, `Variable continue : $F(30) = 0,35$ et $F(50) = 0,75$, sans autre limite entre les deux.`,
 [["$F(40)$ et $F(35)$ ?", [["F(40)", .55], ["F(35)", .45]], `$0,35 + 0,4*10/20$ et $0,35 + 0,4*5/20$.`]],
 "On suppose les observations réparties uniformément dans la classe.");
calc("p14", "P|Formule de Sturges", "tab", 3, `Tu dois grouper 1.000 observations qui vont de 12 à 188.`,
 [["Nombre de classes (arrondi à l’entier) et amplitude ?", [["k", 11], ["Δx", 16]], `$1 + 3,322*3 = 10,97$. $(188 - 12)/11 = 16$.`]],
 "C’est un log en base 10, pas un ln.");

/* ---------- SYNTHÈSE ---------- */
syn("1. La statistique et ses trois parties", [
 ["Trois parties",0,`<p>Statistique <b>descriptive</b> (décrire des données), calcul des <b>probabilités</b> (population connue, échantillon inconnu), <b>inférence</b> (échantillon connu, population inconnue).</p>`],
 ["Vocabulaire",1,`<p>Unité statistique : un élément observé. <b>Variable</b> : fonction à valeurs réelles définie sur les unités. <b>Caractère</b> : les valeurs ne sont pas des nombres. Un code transforme toujours un caractère en variable.</p>`] ]);
syn("2. Niveaux de mesure", [
 ["Les quatre niveaux",1,`${tb("Type|Permet|Exemple","nominale|= ou ≠|nationalité, parti","ordinale|+ ranger|grade, place à l’arrivée","d’intervalle|+ soustraire|température en °C","de rapport|+ diviser|taille, salaire, nombre d’enfants")}`],
 ["Cumulatif",1,`<p>On peut traiter une variable de rapport comme une ordinale (on perd de l’information). L’inverse est une <b>erreur</b>.</p>`],
 ["Discrète ou continue",1,`<p>Discrète : valeurs séparées. Continue : toutes les valeurs d’un intervalle.</p>`] ]);
syn("3. Tableaux de fréquences", [
 ["Trois fréquences",1,`<p>Absolue $f_i$ (somme $n$), relative $f_i // n$ (somme 1), cumulée (dernière valeur $n$ ou 1).</p>`],
 ["Grouper en classes",0,`<p>5 à 20 classes, amplitude en général constante. Sturges : $k ≈ 1 + 3,322 log(n)$. Donne des limites plus précises que les observations pour éviter les ambiguïtés.</p>`],
 ["Densité de fréquence",1,`$$"densité" = (f_i // n)/(Δx_i)$$<p>Obligatoire dès que les classes n’ont pas la même largeur.</p>`] ]);
syn("4. Graphiques", [
 ["Lequel choisir ?",1,`${tb("Variable|Fréquences|Fréquences cumulées","nominale, ordinale|secteurs ou barres|—","discrète|bâtons|escalier","continue, classes égales|histogramme des fréquences|polygone cumulatif","continue, classes inégales|histogramme des <b>densités</b>|polygone cumulatif")}`],
 ["Histogramme normé",1,`<p>Hauteur = densité, donc aire d’un rectangle = fréquence relative et <b>aire totale = 1</b>. $F(x)$ est l’aire à gauche de $x$.</p>`],
 ["Fonction de répartition",1,`<p>$F(x)$ = part des observations $<= x$. Définie pour tout réel, croissante, de 0 à 1. Pas de sens pour une variable nominale ou ordinale.</p>`] ]);

_c.EXAMS = [ { s:"Janvier 2019", on:"Aire de l’histogramme normé", pts:"2", d:"Question de cours à expliquer.", v:2 }, { s:"Avril 2013", on:"Histogramme approprié, classes inégales", pts:"1,5", d:"Dernière sous-question du premier exercice.", v:1.5 } ];
_c.PATTERNS = [ { t:"Tout tourne autour de la densité de fréquence", n:"2 épreuves sur 2", d:"En 2013, il fallait la calculer pour dessiner ; en 2019, expliquer pourquoi l’aire vaut 1. C’est la même idée.", ex:["s1-a19-2","s1-a13-1d"] }, { t:"Classes de largeurs inégales données sans prévenir", n:"Avril 2013 et exercice 3 du cours", d:"Le professeur écrit « approprié » : à toi de remarquer que les largeurs changent.", ex:["s1-a13-1d","s1-s3"] } ];
_c.TRAPS = [ ["Énoncé","La dernière classe est plus large","Densités, pas fréquences."],["Hypothèses","Moyenne ou bâtons pour une variable codée","Un code n’est pas une quantité."],["Calcul","Densité = $f_i // Δx$","Il faut la fréquence <b>relative</b> : divise aussi par n."],["Vocabulaire","Escalier et polygone confondus","Discrète : escalier. Continue : polygone."],["Énoncé","« Expliquez » pris pour « donnez »","Sans raisonnement, la réponse n’est pas prise en compte."],["Lecture","$F(1,6)$ cherché par interpolation pour une variable discrète","La marche est plate : $F(1,6) = F(1)$."] ];
_c.FORMULAS = [ ["Fréquence relative","$f_i/n$","Somme = 1"],["Densité de fréquence","$(f_i // n)/(Δx_i)$","Classe fermée"],["Formule de Sturges","$k ≈ 1 + 3,322 log(n)$","log en base 10"],["Fonction de répartition","$F(x)$ = fréquence relative ($X <= x$)","Variable d’intervalle ou de rapport"],["Interpolation","$F(x) ≈ F(a) + (F(b) - F(a))/(b-a) * (x-a)$","$x$ dans la classe $[a ; b[$"],["Aire de l’histogramme normé","$∑_i (f_i // n)/(Δx_i) * Δx_i = 1$",""] ];
_c.COMPARE = [ { t:"Intervalle ou rapport", h:["","Intervalle","Rapport"], r:[["Zéro","arbitraire","naturel"],["« Deux fois plus »","aucun sens","a un sens"],["Exemple","température en °C","revenu"]] }, { t:"Histogramme des fréquences ou normé", h:["","Fréquences","Densités"], r:[["Condition","classes de même largeur","toujours valable"],["Aire totale","quelconque","1"]] } ];
_c.REFLEXES = ["Je regarde la largeur des classes en premier.","Zéro naturel ? Rapport.","F(x) : inférieur ou égal.","Discrète : escalier. Continue : polygone.","À l’examen, j’écris toujours la formule avant le résultat."];
_c.CARDS = [ ["Quels sont les quatre niveaux de mesure ?","Nominale, ordinale, d’intervalle, de rapport."],["Différence entre intervalle et rapport ?","Le zéro est arbitraire dans le premier cas, naturel dans le second."],["Densité de fréquence ?","Fréquence relative divisée par l’amplitude de la classe."],["Aire totale de l’histogramme normé ?","1"],["Graphique des fréquences cumulées d’une variable discrète ?","Le diagramme en escalier, ou fonction de répartition."],["Graphique des fréquences cumulées d’une variable continue ?","Le polygone cumulatif."],["Quand faut-il un histogramme des densités ?","Quand les classes n’ont pas toutes la même amplitude."],["Que vaut $F(x)$ ?","La fréquence relative des observations inférieures ou égales à x."],["Formule de Sturges ?","$k ≈ 1 + 3,322 log(n)$"] ];
