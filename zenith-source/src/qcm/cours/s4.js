/* ===== STATISTIQUE, CHAPITRE 4 ===== */
chapter({ id:"s4", course:"stat", n:"4", t:"Régression non linéaire : exponentiel, logarithmique, puissance",
  themes:{ exp:"Modèle exponentiel", log:"Modèle logarithmique", pui:"Modèle puissance", aut:"Autres modèles", dem:"Démonstrations" },
  prof:{ intro:"3 points en avril 2013 : « expliquez comment déterminer les coefficients ». Le document « Question 3, trois modèles » que tu as envoyé décline la même question pour les trois modèles : apprends les trois démonstrations, elles se ressemblent.",
    base:"Base : l’interro d’avril 2013, le document « Question 3, trois modèles » (sans date) et les démonstrations manuscrites que tu as envoyées. Rien sur ce thème en janvier 2019.",
    absent:"Ajuster un modèle non linéaire sur des chiffres, prévoir, trouver un temps de doublement : ces calculs sont dans les exercices 6 et 7 de ton cours, pas dans les deux épreuves." } });

const S3M = "S|Document « Question 3, trois modèles »|3 points, sans date|Démonstration de ton cours et de tes notes manuscrites, remise au propre par moi";

/* ---------- ANNALES ---------- */
open("a13-3", SA13 + "Question 3, 3 points|Pas de correctif daté ; rédigé d’après ton cours et tes notes manuscrites", "pui dem", 9, `Expliquez comment déterminer les coefficients A et b d’un modèle puissance $hat(y) = A x^b$. Justifiez votre réponse d’un point de vue mathématique.`,
 ["ln des deux membres : ln(ŷ) = ln(A) + b ln(x)","On pose ŷ′ = ln(ŷ), a = ln(A), x′ = ln(x) : ŷ′ = a + b x′, une droite","Étape 1 : transformer les observations, (xᵢ, yᵢ) → (ln xᵢ, ln yᵢ)","Étape 2 : moindres carrés sur les observations transformées, qui donnent a et b","Étape 3 : A = eᵃ","Vérification : ŷ = eᵃ e^(b ln x) = A xᵇ"],
 `<p><b>Idée</b> : se ramener à une droite par une transformation.</p>$$ln(hat(y)) = ln(A x^b) = ln(A) + ln(x^b) = ln(A) + b ln(x)$$<p>On pose $hat(y)' = ln(hat(y))$, $a = ln(A)$ et $x' = ln(x)$ : $hat(y)' = a + b x'$.</p><ol><li>Transformer les observations : $(x_i ; y_i) -> (x_i' ; y_i')$ avec $x_i' = ln(x_i)$ et $y_i' = ln(y_i)$.</li><li>Ajuster une droite aux observations transformées par la méthode des moindres carrés : elle donne $a$ et $b$.</li><li>Revenir au modèle : $A = e^a$, car $hat(y) = e^(a + b ln(x)) = e^a x^b = A x^b$.</li></ol>`,
 "ln, on renomme, on ajuste, on revient. $b$ ne change pas ; seul $A = e^a$ demande un retour.");
open("d-log", S3M, "log dem", 8, `Expliquez comment déterminer les coefficients a et b d’un modèle logarithme $hat(y) = a + b ln(x)$. Justifiez votre réponse d’un point de vue mathématique.`,
 ["Le modèle est déjà linéaire en ln(x)","On pose x′ = ln(x) : ŷ = a + b x′","Étape 1 : (xᵢ, yᵢ) → (ln xᵢ, yᵢ), y n’est pas transformé","Étape 2 : moindres carrés, qui donnent a et b","Étape 3 : a et b s’utilisent directement, pas d’exponentielle"],
 `<p>On pose $x' = ln(x)$ : le modèle devient $hat(y) = a + b x'$, une droite.</p><ol><li>Transformer les observations : $(x_i ; y_i) -> (x_i' ; y_i)$ avec $x_i' = ln(x_i)$.</li><li>Ajuster une droite aux observations transformées par la méthode des moindres carrés : elle donne $a$ et $b$.</li><li>Reporter $a$ et $b$ directement dans $hat(y) = a + b ln(x)$.</li></ol><p class="note">Dans tes notes, $x'$ porte un chapeau : il n’en faut pas. Seul $y$ est ajusté ; $x$ est observé.</p>`,
 "Le seul des trois où l’on ne touche pas à y : pas de $A = e^a$.");
open("d-exp", S3M, "exp dem", 9, `Expliquez comment déterminer les coefficients A et b d’un modèle exponentiel $hat(y) = A e^(b x)$. Justifiez votre réponse d’un point de vue mathématique.`,
 ["ln des deux membres : ln(ŷ) = ln(A) + b x","On pose ŷ′ = ln(ŷ) et a = ln(A) : ŷ′ = a + b x","Étape 1 : (xᵢ, yᵢ) → (xᵢ, ln yᵢ), x n’est pas transformé","Étape 2 : moindres carrés, qui donnent a et b","Étape 3 : A = eᵃ","Vérification : ŷ = e^(a + bx) = eᵃ e^(bx)"],
 `$$ln(hat(y)) = ln(A e^(b x)) = ln(A) + ln(e^(b x)) = ln(A) + b x$$<p>On pose $hat(y)' = ln(hat(y))$ et $a = ln(A)$ : $hat(y)' = a + b x$.</p><ol><li>Transformer les observations : $(x_i ; y_i) -> (x_i ; y_i')$ avec $y_i' = ln(y_i)$.</li><li>Ajuster une droite aux observations transformées par la méthode des moindres carrés : elle donne $a$ et $b$.</li><li>Revenir au modèle : $A = e^a$, car $hat(y) = e^(a + b x) = e^a e^(b x)$.</li></ol>`,
 "Exponentiel : on transforme y seulement. Puissance : on transforme les deux.");

/* ---------- EXERCICES DU COURS ---------- */
calc("s1", SC("p. 82 à 84"), "exp", 14, `<p>Population des États-Unis, en millions, de 1840 à 1970. Après transformation $y_i' = ln(y_i)$, l’ajustement donne $hat(y)' = -30,633 + 0,0183x$.</p>`,
 [["Coefficient $A$, sous la forme $A = k * 10^(-13)$ ?", [["k", .497, .003]], `$A = e^(-30,633) = 0,497*10^(-13)$.`],
  ["Avec $hat(y) = 0,497*10^(-13) e^(0,0183x)$ : population prévue en 2000 (en millions) ?", [["ŷ", 390.4, 2]], `$0,497*10^(-13) * e^(36,6)$. En réalité : 281,4 millions. Avec les coefficients non arrondis, on trouve 411 : un exposant aussi grand amplifie le moindre arrondi.`],
  ["Année où elle atteindrait 300 millions ?", [["Année", 1985.6, 1]], `$x = (ln(300) + 30,633)/0,0183$ : 1986.`],
  ["Avec les seules années 1960 à 1990 : $hat(y) = 9,504*10^(-8) e^(0,0109x)$. Prévision pour 2000 ?", [["ŷ", 279, 1.2]], `Environ 279 millions, bien plus proche : utilise des données récentes pour prévoir.`]],
 "Pour isoler x dans un exponentiel : prends le ln des deux membres.");
calc("s6", "S|Cours|Exercice 6, p. 86|Pas de correctif : résolu par moi", "pui", 16, `${tb("#X|1|2|3|4","Y|0,2|0,5|0,7|1,2")}`,
 [["a) Ajuste un modèle puissance $hat(y) = A x^b$.", [["b", 1.244, .006], ["A", .2, .003]], `<p>$x' = ln(x)$ : 0 ; 0,6931 ; 1,0986 ; 1,3863. $y' = ln(y)$ : − 1,6094 ; − 0,6931 ; − 0,3567 ; 0,1823.</p><p>$∑ x' = 3,1781$, $∑ y' = -2,4769$, $∑ x'^2 = 3,6092$, $∑ x' y' = -0,6196$ : $b = 1,3484/1,0842 = 1,244$ ; $a = -0,6192 - 1,244*0,7945 = -1,607$ ; $A = e^a = 0,200$.</p>`.replace(/x'\^2/, "(x')^2"), [{ xy:1, t:"ŷ = 0,2·x^1,244", x:[0,4.6], y:[0,1.5], xl:"x", yl:"y", grid:[1,.5], items:[["o",[[1,.2],[2,.5],[3,.7],[4,1.2]]],["f","O","ŷ",x => .20042 * x ** 1.24368,0,4.5]] }]],
  ["b) Que penses-tu de la qualité de l’ajustement ? Calcule $r^2$ sur les données transformées (en %).", [["r² (%)", 98.8, .3]], `$1,3484^2/(1,0842*1,6974) = 0,988$ : très bonne qualité.`]],
 "Ajoute quatre colonnes : ln x, ln y, (ln x)², ln x · ln y.");
calc("s7", "S|Cours|Exercice 7, p. 86|Pas de correctif : résolu par moi", "aut", 16, `<p>$x$ est le prix d’un article (€), $y$ le nombre d’unités vendues par mois (en milliers).</p>${tb("#x|21|22|23|24|25|26","y|20,3|17,8|15,9|14,1|12,4|10,8")}`,
 [["b) Ajuste la courbe $hat(y) = a + b/x$.", [["b", 1024.8, 12], ["a", -28.63, .5]], `On pose $x' = 1/x$, sans toucher à $y$ : droite $hat(y) = a + b x'$. $∑ x' = 0,25668$, $∑ y = 91,3$ ; $b = 0,06013/0,0000587$. Garde beaucoup de décimales : les $x'$ sont très proches les uns des autres.`, [nuage("ŷ = − 28,63 + 1024,8/x", [21,22,23,24,25,26], [20.3,17.8,15.9,14.1,12.4,10.8], null, null, { x:[14,28], y:[5,45], xl:"prix", yl:"milliers", g:[2,10], items:[["f","O","ŷ",x => -28.626 + 1024.84 / x,14.2,27.8],["p",15,39.697,"15 €",1]] })]],
  ["c) Ventes estimées à 15 € (en milliers) ? Prix pour vendre 15.000 unités ?", [["Ventes", 39.7, .4], ["Prix (€)", 23.49, .06]], `$-28,63 + 1024,8/15$. $15 = -28,63 + 1024,8/x$ donne $x = 1024,8/43,63$. Attention : 15 € est loin des prix observés (21 à 26 €).`]],
 "N’importe quel modèle « $a + b *$ (fonction de x) » se ramène à une droite.");
open("s8", SC("p. 80, 84 et 86", "Propriétés énoncées dans le cours, démontrées par moi"), "dem exp pui", 7, `Démontre que le modèle exponentiel a un taux de croissance constant, et que le modèle puissance a une élasticité constante.`,
 ["Exponentiel : dy/dx = A b e^(bx) = b y","Donc (1/y)(dy/dx) = b","Puissance : dy/dx = A b x^(b−1)","Donc (x/y)(dy/dx) = b"],
 `<p>Exponentiel : $y = A e^(b x)$, donc $(dy)/(dx) = b A e^(b x) = b y$ et $1/y * (dy)/(dx) = b$.</p><p>Puissance : $y = A x^b$, donc $(dy)/(dx) = A b x^(b-1)$ et $x/y * (dy)/(dx) = (A b x^b)/(A x^b) = b$.</p>`,
 "« Taux de croissance constant » : exponentiel. « Élasticité constante » : puissance.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Transformer pour l’exponentiel", "exp", `Pour ajuster $hat(y) = A e^(b x)$, quelles observations transformées utilises-tu ?`,
 ["$(ln(x_i) ; y_i)$","$(x_i ; ln(y_i))$","$(ln(x_i) ; ln(y_i))$","$(e^(x_i) ; y_i)$","$(x_i ; e^(y_i))$"], 1, `$ln(hat(y)) = ln(A) + b x$ : seul $y$ est transformé.`,
 ["Modèle logarithmique.","Bonne réponse.","Modèle puissance.","Aucun des trois modèles.","On prend le ln, pas l’exponentielle."],
 "Prends le ln des deux membres et regarde ce qui reste.");
qcm("p2", "P|Transformer pour la puissance", "pui", `Pour ajuster $hat(y) = A x^b$, quelles observations transformées utilises-tu ?`,
 ["$(ln(x_i) ; ln(y_i))$","$(x_i ; ln(y_i))$","$(ln(x_i) ; y_i)$","$(x_i^b ; y_i)$","$(1 // x_i ; y_i)$"], 0, `$ln(hat(y)) = ln(A) + b ln(x)$ : les deux.`,
 ["Bonne réponse.","Modèle exponentiel.","Modèle logarithmique.","$b$ est inconnu.","Modèle $a + b // x$."],
 "Puissance : double ln.");
qcm("p3", "P|Reconnaître le modèle", "pui exp", `L’énoncé parle d’une « élasticité constante » de Y par rapport à X. Quel modèle choisis-tu ?`,
 ["Linéaire","Exponentiel","Logarithmique","Puissance"], 3, `$x/y * (dy)/(dx) = b$.`,
 ["Son élasticité change le long de la droite.","C’est le taux de croissance qui est constant.","L’élasticité vaut $b // y$.","Bonne réponse."],
 "C’est l’indice donné dans la remédiation que tu as photographiée.");
qcm("p4", "P|Sens de b", "exp", `Dans $hat(y) = 200 e^(0,03x)$, avec $x$ en années, que représente $0,03$ ?`,
 ["L’élasticité de Y","La valeur de Y en $x = 0$","Le taux de croissance annuel de Y","L’augmentation annuelle de Y en unités"], 2, `$1/y * (dy)/(dx) = b = 3$ %.`,
 ["Ce serait un modèle puissance.","C’est 200.","Bonne réponse.","L’augmentation en unités grandit avec Y."],
 "Exponentiel : b est un taux.");
qcm("p5", "P|Retour au modèle", "pui", `L’ajustement des données transformées donne $hat(y)' = 1,5 + 0,8x'$ pour un modèle puissance. Que vaut $A$ ?`,
 ["$1,5$","$ln(1,5)$","$0,8$","$e^(1,5)$","$e^(0,8)$"], 3, `$a = ln(A)$, donc $A = e^a$.`,
 ["C’est $a$.","C’est l’opération inverse.","C’est $b$.","Bonne réponse.","$b$ ne se transforme pas."],
 "a → A par l’exponentielle. b reste b.");
qcm("p6", "P|Quand c’est impossible", "exp pui", `Une des observations a $y_i = 0$. Quel modèle peux-tu encore ajuster avec la méthode du cours ?`,
 ["Le modèle exponentiel","Le modèle logarithmique","Le modèle puissance","Aucun des trois"], 1, `Lui seul ne demande pas $ln(y)$. Il faut quand même $x_i > 0$.`,
 ["$ln(0)$ n’existe pas.","Bonne réponse.","$ln(0)$ n’existe pas.","Il en reste un."],
 "Vérifie le domaine du ln avant de transformer.");
qcm("p7", "P|Juger un choix", "exp", `Tu as choisi un modèle exponentiel. Comment vérifier d’un coup d’œil que c’était un bon choix ?`,
 ["Le nuage $(x ; y)$ est une droite","Le nuage $(ln x ; y)$ est une droite","Le nuage $(x ; ln y)$ est une droite","Le nuage $(ln x ; ln y)$ est une droite"], 2, `C’est le nuage semi-logarithmique de ton cours.`,
 ["Le modèle linéaire suffirait.","Ce serait un modèle logarithmique.","Bonne réponse.","Ce serait un modèle puissance."],
 "Le bon modèle est celui dont le nuage <b>transformé</b> est droit.");
calc("p8", "P|Revenir à l’exponentiel", "exp", 6, `L’ajustement de $(x_i ; ln(y_i))$ donne $hat(y)' = 1,2 + 0,5x$.`,
 [["$A$, et valeur ajustée en $x = 2$ ?", [["A", "e^1.2"], ["ŷ(2)", "e^2.2"]], `$A = e^(1,2) ≈ 3,320$ ; $hat(y)(2) = e^(1,2 + 1) ≈ 9,025$.`]],
 "Tu peux aussi calculer ŷ′, puis prendre l’exponentielle.");
calc("p9", "P|Temps de doublement", "exp", 5, `Une population suit $hat(y) = 50 e^(0,07x)$, $x$ en années.`,
 [["En combien d’années double-t-elle ?", [["Années", 9.902, .03]], `$e^(0,07x) = 2$ : $x = ln(2)/0,07$. $A$ n’intervient pas.`]],
 "Temps de doublement = ln(2) / b.");
calc("p10", "P|Un ajustement parfait", "exp", 8, `${tb("#x|0|1|2","y|2|6|18")}`,
 [["Ajuste un modèle exponentiel. Que vaut $r^2$ sur les données transformées ?", [["A", 2], ["b", "ln(3)"], ["r²", 1]], `$ln(y)$ : 0,693 ; 1,792 ; 2,890 : trois points alignés, de pente $ln(3) = 1,0986$. $a = ln(2)$.`]],
 "Y est multiplié par une constante à chaque pas : c’est un exponentiel exact.");
calc("p11", "P|Demande à élasticité constante", "pui", 6, `L’ajustement d’une demande donne $hat(Q) = 500 P^(-1,5)$.`,
 [["Élasticité-prix ? Quantité pour $P = 4$ ?", [["ε", -1.5], ["Q", 62.5]], `L’exposant est l’élasticité. $4^(1,5) = 8$ : $500/8$.`]],
 "Lien avec la micro : la demande est élastique, car |ε| = 1,5.");
calc("p12", "P|Modèle logarithmique", "log", 5, `$hat(y) = 10 + 4 ln(x)$.`,
 [["Valeur ajustée en $x = e^2$ ? De combien $hat(y)$ augmente-t-il quand $x$ double ?", [["ŷ", 18], ["Hausse", "4ln(2)"]], `$10 + 4*2$ ; $4 ln(2x) - 4 ln(x) = 4 ln(2) ≈ 2,77$.`]],
 "Modèle log : une hausse relative de x donne une hausse absolue de y.");
calc("p13", "P|Puissance à partir de deux points", "pui", 7, `Une courbe $y = A x^b$ passe par $(1 ; 3)$ et $(4 ; 24)$.`,
 [["$A$ et $b$ ?", [["A", 3], ["b", 1.5]], `$x = 1$ donne $A = 3$. $4^b = 8$ : $b = ln(8)/ln(4)$.`]],
 "En x = 1, le modèle puissance vaut toujours A.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Le principe", [
 ["Se ramener à une droite",1,`<p>On transforme les observations, on ajuste une droite avec les <b>mêmes formules</b> qu’au chapitre 3, puis on revient au modèle de départ.</p>`],
 ["Les trois modèles",1,`${tb("Modèle|Forme|$x'$|$y'$|Retour","exponentiel|$A e^(b x)$|$x$|$ln(y)$|$A = e^a$","logarithmique|$a + b ln(x)$|$ln(x)$|$y$|direct","puissance|$A x^b$|$ln(x)$|$ln(y)$|$A = e^a$")}`],
 ["Autres modèles",0,`<p>$hat(y) = a + b/x$ : on pose $x' = 1/x$. Même méthode.</p>`] ]);
syn("2. Choisir le modèle", [
 ["Deux voies",1,`<p>Regarder le nuage (arbitraire), ou s’appuyer sur la théorie (préférable). L’énoncé donne souvent l’indice : « taux de croissance constant » pour l’exponentiel, « élasticité constante » pour la puissance.</p>`],
 ["Sans indice",0,`<p>Compare les $r^2$ des différents modèles, y compris le linéaire, et garde le meilleur.</p>`] ]);
syn("3. Interpréter b", [
 ["Exponentiel",1,`<p>$1/y * (dy)/(dx) = b$ : <b>taux de croissance</b>. $b > 0$ croissance, $b < 0$ décroissance. Doublement : $ln(2)/b$.</p>`],
 ["Puissance",1,`<p>$x/y * (dy)/(dx) = b$ : <b>élasticité</b>.</p>`, [{ xy:1, t:"Trois allures", x:[0,5], y:[0,8], xl:"x", yl:"y", grid:[1,2], items:[["f","R","exponentiel",x => .6 * Math.exp(.5 * x),0,5],["f","D","puissance",x => 1.1 * x ** 1.15,0,5],["f","G","logarithmique",x => 1.6 + 1.3 * Math.log(x),.35,5]] }]] ]);
syn("4. Prévoir avec prudence", [
 ["Extrapolation",1,`<p>Une prévision loin des données peut être fausse : 390 millions prévus aux États-Unis en 2000, 281 en réalité. Prends des données récentes, et garde assez de décimales dans l’exposant.</p>`] ]);

_c.EXAMS = [ { s:"Janvier 2019", on:"Aucune question", pts:"0", d:"Rien sur ce thème.", v:0 }, { s:"Avril 2013", on:"Coefficients d’un modèle puissance", pts:"3", d:"Question de cours à justifier.", v:3 } ];
_c.PATTERNS = [ { t:"« Expliquez comment déterminer les coefficients »", n:"Avril 2013 et document sans date", d:"Le même texte existe pour les trois modèles : seul le nom change. La justification mathématique est exigée.", ex:["s4-a13-3","s4-d-log","s4-d-exp"] }, { t:"Ajuster puis prévoir", n:"Exercices 6 et 7 du cours", d:"Un petit tableau de 4 à 6 observations, une transformation, puis une question sur la qualité ou sur une prévision.", ex:["s4-s6","s4-s7"] } ];
_c.TRAPS = [ ["Calcul","Oublier de revenir à $A = e^a$","$a$ n’est pas $A$, sauf pour le modèle logarithmique."],["Calcul","Transformer les deux variables pour l’exponentiel","Seulement y."],["Calcul","Moyenne des $ln(y_i)$ confondue avec $ln(bar(y))$","Transforme d’abord chaque observation, puis fais la moyenne."],["Calcul","Arrondir trop tôt","0,0183 × 2000 : l’erreur est multipliée par 2000, puis par l’exponentielle."],["Hypothèses","ln d’une valeur nulle ou négative","Le modèle est alors impossible."],["Vocabulaire","Taux de croissance et élasticité confondus","Exponentiel : taux. Puissance : élasticité."],["Énoncé","« Justifiez d’un point de vue mathématique »","Écris le passage au ln ligne par ligne."] ];
_c.FORMULAS = [ ["Exponentiel","$ln(hat(y)) = ln(A) + b x$","$y > 0$"],["Logarithmique","$hat(y) = a + b x'$ avec $x' = ln(x)$","$x > 0$"],["Puissance","$ln(hat(y)) = ln(A) + b ln(x)$","$x > 0$ et $y > 0$"],["Retour","$A = e^a$","exponentiel et puissance"],["Taux de croissance","$1/y * (dy)/(dx) = b$","exponentiel"],["Élasticité","$x/y * (dy)/(dx) = b$","puissance"],["Temps de doublement","$ln(2)/b$","exponentiel, $b > 0$"] ];
_c.COMPARE = [ { t:"Trois modèles, trois transformations", h:["","Exponentiel","Logarithmique","Puissance"], r:[["Transforme x","non","oui","oui"],["Transforme y","oui","non","oui"],["$b$ est","un taux de croissance","une hausse de y par unité de $ln(x)$","une élasticité"],["Indice","taux constant","« modèle logarithmique »","élasticité constante"]] } ];
_c.REFLEXES = ["ln des deux membres, puis je renomme.","Je transforme chaque observation avant de sommer.","A = eᵃ à la fin, sauf modèle log.","Élasticité constante : puissance.","Je garde 4 ou 5 décimales."];
_c.CARDS = [ ["Modèle exponentiel : quelle transformation ?","$(x_i ; y_i) -> (x_i ; ln(y_i))$"],["Modèle logarithmique : quelle transformation ?","$(x_i ; y_i) -> (ln(x_i) ; y_i)$"],["Modèle puissance : quelle transformation ?","$(x_i ; y_i) -> (ln(x_i) ; ln(y_i))$"],["Modèle exponentiel ou puissance : comment retrouver A ?","$A = e^a$"],["Que vaut b dans un modèle exponentiel ?","Le taux de croissance de Y, constant."],["Que vaut b dans un modèle puissance ?","L’élasticité de Y par rapport à X, constante."],["Modèle exponentiel : temps de doublement ?","$ln(2)/b$"],["Comment ajuster le modèle $y = a + b/x$ ?","Poser $x' = 1/x$ et ajuster une droite."] ];
