/* ===== MATHÉMATIQUES, CHAPITRE 2 ===== */
chapter({ id:"x2", course:"math", n:"2", t:"Matrices et systèmes d’équations linéaires",
  themes:{ ope:"Opérations sur les matrices", det:"Déterminants", inv:"Matrice inverse", cra:"Systèmes : Cramer et inversion", end:"Endogènes et exogènes", thm:"Propriétés à connaître" },
  prof:{
    intro:"Dans l’interro de novembre, ce chapitre vaut 9 points sur 20 : un QCM sur les propriétés du produit, un exercice complet « déterminant puis inverse » d’une matrice 3 × 3, et un exercice « condition sur le paramètre » pour exprimer les endogènes. Les trois se préparent mécaniquement.",
    base:"Base : la seule épreuve de maths présente dans tes documents, l’interro de novembre et son correctif (année non indiquée). Le QCM 3 de cette interro mélange les chapitres 1 et 2 : tu le trouves au chapitre 1.",
    absent:"Déterminant 4 × 4, règle de Cramer avec paramètre, matrice inconnue dans A · X = B, propriétés des déterminants : ton syllabus y consacre la moitié de ses exercices, l’interro ne les a pas posés. Les questions Type Prof et le syllabus les couvrent ici." } });

/* ---------- ANNALE ---------- */
qcm("in-1", XI + "QCM 1" + XIc, "thm ope",
 `Laquelle de ces propositions est <b>FAUSSE</b> ?`,
 ["Le produit A · B de 2 matrices A et B est réalisable si le nombre de colonnes de A est égal au nombre de lignes de B","La règle de Sarrus n’est applicable qu’aux matrices d’ordre 3","Le produit matriciel n’est pas simplifiable","Si A est une matrice inversible et A⁻¹ sa matrice inverse, alors A et A⁻¹ sont des matrices de même ordre","Le produit matriciel est commutatif"], 4,
 `En général $A*B != B*A$, même quand les deux produits existent.`,
 ["Vraie : c’est la condition du produit.","Vraie. Pour l’ordre 4 et plus, on utilise les cofacteurs.","Vraie : $C*A = C*B$ n’entraîne pas $A = B$.","Vraie : $A*A^(-1) = A^(-1)*A = I$ l’impose.","Bonne réponse : c’est la proposition fausse."],
 "Produit matriciel : ni commutatif, ni simplifiable. Les deux phrases que le professeur retourne.");

calc("in-e3", XI + "Exercice 3, 4 points" + XIc, "det inv", 15,
 `Soit la matrice $A = mat(-1,2,5;1,2,3;-2,8,10)$.`,
 [["3.1. Calculez le déterminant de la matrice A.", [["dét(A)", 32]], `Sarrus : $(-1)*2*10 + 2*3*(-2) + 5*1*8 - (-2)*2*5 - 8*3*(-1) - 10*1*2$<br>$= -20 - 12 + 40 + 20 + 24 - 20 = 32$.`],
  ["3.2. Trouvez, si elle existe, la matrice inverse de la matrice A.", [["A⁻¹", [["-1/8","5/8","-1/8"],["-1/2",0,"1/4"],["3/8","1/8","-1/8"]]]], `<p>$32 != 0$ : A est inversible.</p><p>Matrice des cofacteurs : $mat(-4,-16,12;20,0,4;-4,8,-4)$.</p><p>Transposée : $adj(A) = mat(-4,20,-4;-16,0,8;12,4,-4)$.</p><p>$$A^(-1) = 1/32 adj(A) = mat(-1/8,5/8,-1/8;-1/2,0,1/4;3/8,1/8,-1/8)$$</p>`]],
 "Ordre à respecter : déterminant, cofacteurs avec leurs signes, <b>transposition</b>, division par le déterminant. Puis vérifie une ligne de $A*A^(-1) = I$.");

calc("in-e4", XI + "Exercice 4, 4 points" + XIc, "end det", 10,
 `Soit le système de 2 équations à 3 variables $y, z, s$ :$$sys(λ z = 3s + y; λ s + λ y + 9z = s)$$<p>où les variables $y, z$ sont endogènes, la variable $s$ est exogène et $λ$ désigne un paramètre.</p>`,
 [["Déterminez la condition à satisfaire (simplifiée au maximum) pour que ce système <b>permette</b> d’exprimer les variables endogènes en fonction de la variable exogène. Quelle expression doit être non nulle ?", [["Expression ≠ 0", "-9-λ^2"]], `<p>Endogènes à gauche : $-y + λ z = 3s$ et $λ y + 9z = (1-λ)s$.</p>$$mat(-1,λ;λ,9) * mat(y;z) = mat(3s;(1-λ)s)$$<p>Condition : $vmat(-1,λ;λ,9) = -9 - λ^2 != 0$.</p>`],
  ["Pour combien de valeurs réelles de λ ce déterminant est-il nul ?", [["Nombre de valeurs", 0]], `$λ^2 = -9$ est impossible dans ℝ. Le système permet donc d’exprimer les endogènes <b>pour tout $λ ∈ ℝ$</b>.`]],
 "Mets <b>uniquement les endogènes</b> à gauche, dans le même ordre, puis déterminant ≠ 0. L’exogène n’entre jamais dans la matrice.");

/* ---------- COURS ---------- */
calc("c-eq", XC + "II.1.5, égalité de matrices" + XK, "ope", 4,
 `Trouver $x, y, z, w$ tels que $mat(x+3y,2x+4y;z+3w,2z+4w) = mat(1,0;0,1)$.`,
 [["", [["x", -2], ["y", 1], ["z", 1.5], ["w", -0.5]], `Deux matrices sont égales si tous leurs éléments le sont. $x + 3y = 1$ et $2x + 4y = 0$ : $x = -2$, $y = 1$. $z + 3w = 0$ et $2z + 4w = 1$ : $w = -1/2$, $z = 3/2$.`]],
 "Une égalité de matrices 2 × 2, c’est quatre équations.");
calc("c-pr", XC + "II.2.3, produit de matrices" + XK, "ope", 7,
 `Calcule $mat(1,3,2;2,4,5) * mat(7,6,1,3;2,-1,0,4;5,-2,8,2)$.`,
 [["", [["Produit", [[23,-1,17,19],[47,-2,42,32]]]], `2 × <b>3</b> par <b>3</b> × 4 : le produit existe, il est de type 2 × 4. Exemple, ligne 2, colonne 3 : $2*1 + 4*0 + 5*8 = 42$.`]],
 "Écris les types côte à côte : (2 × 3)(3 × 4). Les nombres du milieu doivent être égaux, ceux du bord donnent le résultat.");
calc("c-nc", XC + "II.2.3, produit non commutatif" + XK, "ope thm", 5,
 `Soient $A = mat(1,2;0,1)$ et $B = mat(2,0;3,4)$.`,
 [["Calcule $A*B$ et $B*A$.", [["A · B", [[8,8],[3,4]]], ["B · A", [[2,4],[3,10]]]], `Les deux produits existent et ont le même type, mais ils sont <b>différents</b>.`]],
 "Un seul contre-exemple suffit à prouver que le produit n’est pas commutatif.");
calc("c-in2", XC + "II.3, matrices inversibles" + XK, "inv", 7,
 `Trouve les matrices inverses.`,
 [["$mat(2,1;5,3)$, en posant le système", [["Inverse", [[3,-1],[-5,2]]]], `$2x + z = 1$, $5x + 3z = 0$, $2y + w = 0$, $5y + 3w = 1$ : $x = 3$, $z = -5$, $y = -1$, $w = 2$.`],
  ["$mat(2,1;3,1)$, par le pivot de Gauss", [["Inverse", [[-1,1],[3,-2]]]], `$$aug(2,1|1,0;3,1|0,1) → aug(2,1|1,0;0,-1/2|-3/2,1) → aug(2,0|-2,2;0,-1/2|-3/2,1) → aug(1,0|-1,1;0,1|3,-2)$$<p>Opérations : $L_2 - 3/2 L_1$, puis $L_1 + 2L_2$, puis $L_1 / 2$ et $-2L_2$.</p>`],
  ["$mat(2,6;3,9)$ : que vaut son déterminant ?", [["dét", 0]], `Déterminant nul : pas d’inverse. Pourtant la matrice n’est pas nulle, c’est la différence avec les nombres.`]],
 "Matrice 2 × 2 : échange les éléments de la diagonale, change le signe des deux autres, divise par le déterminant.");
calc("c-d3", XC + "II.4, déterminants d’ordre 2, 3 et 4" + XK, "det", 14,
 `Calcule :`,
 [["$vmat(1,5;3,2)$ ; $vmat(5,4,3;7,2,6;8,1,9)$ ; $vmat(1,4,3;7,0,6;8,1,2)$", [["1)", -13], ["2)", -27], ["3)", 151]], `$2 - 15 = -13$.<br>$90 + 192 + 21 - 48 - 30 - 252 = -27$.<br>$0 + 192 + 21 - 0 - 6 - 56 = 151$.`],
  ["$vmat(1,3,-2,4;1,2,0,-2;1,5,2,0;4,3,-1,1)$", [["4)", -136]], `<p>La ligne 2 est la plus simple. $C_2 → C_2 - 2C_1$ et $C_4 → C_4 + 2C_1$ :</p>$$vmat(1,1,-2,6;1,0,0,0;1,3,2,2;4,-5,-1,9) = 1*(-1)^(2+1) * vmat(1,-2,6;3,2,2;-5,-1,9) = -136$$`],
  ["$vmat(1,0,0,0;0,2,0,0;0,0,5,0;0,0,0,7)$", [["5)", 70]], `Matrice diagonale : produit des éléments diagonaux.`]],
 "Ordre 4 : fabrique des zéros dans une rangée, puis développe selon elle. Il ne reste qu’un déterminant 3 × 3.");
calc("c-in3", XC + "II.4.8 et II.5.2, inverse 3 × 3 et système" + XK, "inv cra", 14,
 `Soit $A = mat(3,5,1;2,2,0;0,3,1)$.`,
 [["Déterminant et matrice inverse ?", [["dét(A)", 2], ["A⁻¹", [[1,-1,-1],[-1,1.5,1],[3,-4.5,-2]]]], `Cofacteurs : $mat(2,-2,6;-2,3,-9;-2,2,-4)$. Transposée, puis divisée par 2.`],
  ["Résous alors $A * Z = mat(1;3;2)$.", [["z₁", -4], ["z₂", 5.5], ["z₃", -14.5]], `$Z = A^(-1) * B$ : $1 - 3 - 2 = -4$ ; $-1 + 4,5 + 2 = 5,5$ ; $3 - 13,5 - 4 = -14,5$.`]],
 "Une fois $A^(-1)$ connue, tous les systèmes de matrice A se résolvent par un simple produit.");
calc("c-mn", XC + "II.5.3, plus de variables que d’équations" + XK, "end cra", 10,
 `Soit le système de 2 équations à 4 variables :$$sys(z_1 - 2z_2 + z_3 + 4z_4 = 1; -2z_1 + 4z_2 - 2z_3 + 2z_4 = 3)$$`,
 [["Calcule les déterminants associés aux couples de variables suivants.", [["{z₁, z₂}", 0], ["{z₁, z₃}", 0], ["{z₂, z₃}", 0], ["{z₁, z₄}", 10], ["{z₂, z₄}", -20], ["{z₃, z₄}", 10]], `Trois couples ont un déterminant nul : on ne peut pas les exprimer en fonction des autres variables.`],
  ["Exprime $z_1$ et $z_4$ en fonction de $z_2$ et $z_3$.", [["z₁ =", "-1+2z2-z3"], ["z₄ =", 0.5]], `$$mat(z_1;z_4) = mat(0.2,-0.4;0.2,0.1) * mat(1+2z_2-z_3;3-4z_2+2z_3)$$<p>Une infinité de solutions : $S = {(-1+2z_2-z_3 ; z_2 ; z_3 ; 0,5)}$.</p>`]],
 "Choisis des variables dont le déterminant des coefficients est <b>non nul</b> ; traite les autres comme des paramètres.");
calc("c-mod", XC + "II.5.3, modèle économique" + XK, "end inv", 15,
 `Soit le modèle économique où $Y, C, T$ sont endogènes, $I, G$ exogènes et $α, β, γ, δ$ des paramètres :$$sys(Y = C + I + G; C = α + β(Y - T); T = γ + δ Y)$$`,
 [["Quelle expression doit être non nulle pour que ce modèle permette d’exprimer les endogènes en fonction des exogènes ?", [["Expression ≠ 0", "1-β+βδ"]], `$$vmat(1,-1,0;-β,1,β;-δ,0,1) = 1 - β + β δ != 0$$`],
  ["Exprime Y et T en fonction de I et G. (Tape i et g ; les paramètres α β γ δ se trouvent dans les boutons sous le champ.)", [["Y =", "(α-βγ+i+g)/(1-β+βδ)"], ["T =", "(αδ+(1-β)γ+δ(i+g))/(1-β+βδ)"]], `$$mat(Y;C;T) = 1/(1-β+β δ) mat(1,1,-β;β-β δ,1,-β;δ,δ,1-β) * mat(I+G;α;γ)$$`],
  ["Si I augmente de 1, de combien C varie-t-elle ?", [["ΔC", "(β-βδ)/(1-β+βδ)"]], `C’est le coefficient de $I$ dans l’expression de $C$.`]],
 "Le coefficient devant l’exogène donne directement l’effet d’une variation d’une unité.");
calc("c-cr1", XC + "II.5.4, règle de Cramer, application 1" + XK, "cra", 9,
 `Résous par Cramer :$$sys(2x + y + 2z = 4; 4x + 3y + 7z = 10; -2x + y + 5z = 2)$$`,
 [["", [["dét(A)", 2], ["x", 2], ["y", -4], ["z", 2]], `$x = 1/2 vmat(4,1,2;10,3,7;2,1,5) = 4/2$ ; $y = 1/2 vmat(2,4,2;4,10,7;-2,2,5) = -8/2$ ; $z = 1/2 vmat(2,1,4;4,3,10;-2,1,2) = 4/2$.`]],
 "Pour la k-ième inconnue, remplace la k-ième <b>colonne</b> par les termes indépendants. Le dénominateur ne change jamais.");
calc("c-cr2", XC + "II.5.4, règle de Cramer, application 2" + XK, "cra end", 8,
 `$y_1, y_2$ sont endogènes, $x_1, x_2$ exogènes :$$sys(y_1 + 4y_2 - 2x_1 + x_2 = 1; -2y_1 + 2y_2 + 4x_1 - 2x_2 = 3)$$`,
 [["Exprime $y_1$ et $y_2$ en fonction de $x_1$ et $x_2$.", [["y₁ =", "-1+2x1-x2"], ["y₂ =", 0.5]], `$dét = 10$. $$y_1 = 1/10 vmat(1+2x_1-x_2,4;3-4x_1+2x_2,2) = -1 + 2x_1 - x_2$$$$y_2 = 1/10 vmat(1,1+2x_1-x_2;-2,3-4x_1+2x_2) = 1/2$$`]],
 "Fais passer les exogènes à droite <b>avant</b> d’écrire la matrice. Attention aux signes.");
calc("c-sup", XC + "Exercice supplémentaire" + XK, "inv", 10,
 `Soit $A = mat(1,0,1;0,1,0;3,0,2)$. Trouvez une matrice B telle que $B*A = mat(1,0,0;0,2,0;1,0,1)$.`,
 [["", [["dét(A)", -1], ["B", [[-2,0,1],[0,2,0],[1,0,0]]]], `$B*A = C$, donc $B = C*A^(-1)$ (l’inverse se place <b>à droite</b>). $A^(-1) = mat(-2,0,1;0,1,0;3,0,-1)$.`]],
 "$B*A = C$ donne $B = C*A^(-1)$. $A*B = C$ donne $B = A^(-1)*C$. L’ordre compte.");

/* ---------- SYLLABUS DE TP ---------- */
const XM = n => XS + "Ch. 2, ex. " + n + XO;
calc("s1", XM(1), "ope", 12,
 `Soient $A = mat(2,8;3,0;5,1)$, $B = mat(2,0;3,8)$, $C = mat(7,2;6,3)$ et $D = mat(2,0,-1;1,1,1)$.`,
 [["Lesquels de ces calculs sont impossibles : $A+B$, $B+C$, $A+D$, $B*A$, $A*B$ ? Combien y en a-t-il ?", [["Nombre d’impossibles", 3]], `$A+B$ et $A+D$ : types différents. $B*A$ : (2 × <b>2</b>)(<b>3</b> × 2). Les deux autres existent.`],
  ["Calcule.", [["B + C", [[9,2],[9,11]]], ["2B − 3C", [[-17,-6],[-12,7]]], ["A · B", [[28,64],[6,0],[13,8]]], ["C · B", [[20,16],[21,24]]], ["B · C", [[14,4],[69,30]]]], `Par exemple, première ligne de $A*B$ : $2*2 + 8*3 = 28$ et $2*0 + 8*8 = 64$. Remarque : $B*C != C*B$.`]],
 "Addition : mêmes types. Produit : colonnes de la première = lignes de la seconde.");
calc("s2", XM(2), "ope", 10, `Si possible, effectuer les multiplications suivantes.`,
 [["a) $mat(2,1;3,4)*mat(0,1;2,-1)$ ; b) $mat(2,1;6,0)*mat(-1;4)$ ; c) $mat(2,1,0)*mat(4,0;0,2;-1,1)$", [["a)", [[2,1],[8,-1]]], ["b)", [[2],[-6]]], ["c)", [[8,2]]]], `c) (1 × 3)(3 × 2) donne une matrice ligne 1 × 2.`],
  ["f) $mat(2;3)*mat(3,-1)$", [["f)", [[6,-2],[9,-3]]]], `(2 × 1)(1 × 2) donne une matrice 2 × 2. L’exercice d) multiplie par l’identité : rien ne change. L’exercice e), (2 × 3)(2 × 2), est impossible.`]],
 "Colonne × ligne donne une matrice. Ligne × colonne donne un seul nombre.");
calc("s3", XM(3), "det", 8, `Calculer les déterminants suivants.`,
 [["a) $vmat(1,2;3,4)$ ; b) $vmat(α,β;-α,β)$ ; c) $vmat(2,4,8;1,3,5;3,8,14)$ ; d) $vmat(a,0,0;d,b,0;e,f,c)$", [["a)", -2], ["b)", "2αβ"], ["c)", 0], ["d)", "abc"]], `b) $α β - (-α)β = 2α β$. c) Sarrus : $84 + 60 + 64 - 72 - 80 - 56 = 0$. d) Matrice triangulaire : produit de la diagonale.`]],
 "Que des zéros au-dessus (ou en dessous) de la diagonale : le déterminant est le produit de la diagonale.");
calc("s4", XM("4, a à f"), "det", 14, `Calculer les déterminants suivants en utilisant la méthode des cofacteurs.`,
 [["a) $vmat(1,2;-3,4)$ ; b) $vmat(9,3,3;4,2,4;1/3,1,2/3)$ ; c) $vmat(2,-1,4;1,5,-9;4,0,4)$", [["a)", 10], ["b)", -18], ["c)", 0]], `b) Mets en évidence 3 dans $L_1$, 2 dans $L_2$ et $1/3$ dans $L_3$ : $2 * vmat(3,1,1;2,1,2;1,3,2) = 2*(-9)$. c) Développe selon $L_3$, qui contient un zéro.`],
  ["d) $vmat(3,0,1,0;2,1,0,4;0,3,2,0;0,0,0,1)$ ; e) $vmat(9,36,27;1,2,3;1,3,4)$ ; f) $vmat(0,0,a;0,b,d;c,e,f)$", [["d)", 12], ["e)", -18], ["f)", "-abc"]], `d) Développe selon la ligne 4 : $1*vmat(3,0,1;2,1,0;0,3,2) = 12$. e) Sors 9 de la première ligne : $9*vmat(1,4,3;1,2,3;1,3,4) = 9*(-2)$. f) Selon la ligne 1 : $a*(0 - b c)$.`]],
 "Choisis la rangée qui a le plus de zéros. S’il n’y en a pas, fabrique-les.");
calc("s4b", XM("4, g et h"), "det", 14, `Calculer les déterminants suivants.`,
 [["g) $vmat(1,5,6,-4;10,2,3,-3;12,2,-18,-5;4,0,-6,-1)$", [["g)", 90]], `<p>$L_3 → L_3 - 3L_4$ donne la ligne $(0 ; 2 ; 0 ; -2)$. Puis $L_2 → L_2 - L_3$ donne $(10 ; 0 ; 3 ; -1)$.</p><p>Développe ensuite selon la colonne 2.</p>`],
  ["h) $vmat(4,0,5,-2;-6,1,8,14;-2,2,1,6;-7,2,11,19)$", [["h)", -50]], `<p>$L_4 → L_4 - 2L_2$ et $L_3 → L_3 - 2L_2$ : la colonne 2 n’a plus qu’un élément non nul, le 1 de la ligne 2.</p><p>Il reste $vmat(4,5,-2;10,-15,-22;5,-5,-9) = -50$.</p>`]],
 "$L_i → L_i + k L_j$ ne change pas le déterminant. $L_i → k L_i$ le multiplie par k.");
calc("s5", XM(5), "inv", 20, `Pour chacune des matrices suivantes, déterminer si elle est inversible et, si oui, calculer l’inverse.`,
 [["$A = mat(3,1,1;2,1,2;1,3,2)$", [["dét(A)", -9], ["A⁻¹", [["4/9","-1/9","-1/9"],["2/9","-5/9","4/9"],["-5/9","8/9","-1/9"]]]], `Cofacteurs : $mat(-4,-2,5;1,5,-8;1,-4,1)$. Transpose, puis divise par − 9.`],
  ["$B = mat(2,4,8;1,3,5;3,8,14)$", [["dét(B)", 0]], `Non inversible : elle est singulière.`],
  ["$C = mat(3,0,1,0;2,1,0,4;0,3,2,0;0,0,0,1)$", [["dét(C)", 12], ["C⁻¹", [["1/6","1/4","-1/12",-1],["-1/3","1/2","1/6",-2],["1/2","-3/4","1/4",3],[0,0,0,1]]]], `Même méthode avec 16 cofacteurs. La dernière ligne, $(0 ; 0 ; 0 ; 1)$, fait gagner du temps.`]],
 "Toujours commencer par le déterminant : s’il est nul, l’exercice est fini.");
calc("s6", XM("6 a"), "inv det", 14, `Soit $A = mat(α,0,1;-1,α,1;3,1,5)$, où $α$ est un paramètre réel.`,
 [["Pour quelles valeurs de α la matrice A n’est-elle <b>pas</b> inversible ?", [["Valeurs exclues", { set:[[1],["-1/5"]], n:["α"] }]], `$dét(A) = 5α^2 - 4α - 1$, $Δ = 16 + 20 = 36$ : $α = 1$ ou $α = -1/5$. Donc $E = ℝ$ sans ces deux valeurs.`],
  ["Pour les autres, donne la <b>première ligne</b> de $A^(-1)$.", [["Ligne 1", [["(5α-1)/(5α^2-4α-1)","1/(5α^2-4α-1)","-α/(5α^2-4α-1)"]]]], `$$A^(-1) = 1/(5α^2-4α-1) mat(5α-1,1,-α;8,5α-3,-α-1;-3α-1,-α,α^2)$$`]],
 "Question « pour quelles valeurs du paramètre » : déterminant, puis équation du second degré, puis on <b>exclut</b> les racines.");
calc("s6b", XM("6 b et 6 c"), "inv", 12, `Trouver la matrice X.`,
 [["$mat(5,8;1,2)*X = mat(2,0;2,2)$", [["X", [[-6,-8],[4,5]]]], `$X = B^(-1) * mat(2,0;2,2)$, avec $B^(-1) = 1/2 mat(2,-8;-1,5)$.`],
  ["$X*mat(a,-1;1,a) = mat(2,4;1,3)$", [["X", [["(2a-4)/(a^2+1)","(4a+2)/(a^2+1)"],["(a-3)/(a^2+1)","(3a+1)/(a^2+1)"]]]], `$X = mat(2,4;1,3) * C^(-1)$, avec $C^(-1) = 1/(a^2+1) mat(a,1;-1,a)$. Le déterminant $a^2 + 1$ n’est jamais nul.`]],
 "Repère de quel côté est la matrice connue : son inverse se place du même côté.");
calc("s7", XM(7), "cra", 18, `Déterminer si les systèmes suivants ont une solution unique. Si oui, les résoudre par Cramer.`,
 [["a) $$sys(x - 4y = 2; 2x + y = 1)$$", [["x", "2/3"], ["y", "-1/3"]], `$dét = 9$ ; $x = 6/9$, $y = -3/9$.`],
  ["b) $$sys(2x + 5y + 3z = 1; 3x + y + 2z = 1; x + 2y + z = 0)$$", [["x", -0.5], ["y", -0.5], ["z", 1.5]], `$dét = 4$ ; numérateurs − 2, − 2 et 6.`],
  ["c) $$sys(2x + 3y - 3z = 3; 5x - y + 2z = 21; x + y + z = 12)$$", [["x", 3], ["y", 4], ["z", 5]], `$dét = -33$ ; numérateurs − 99, − 132 et − 165.`],
  ["d) $$sys(x + y + z - 2 = 0; 2z - y = 4; 2x + 2y = 1)$$", [["x", 1.5], ["y", -1], ["z", 1.5]], `Range : $mat(1,1,1;0,-1,2;2,2,0)$ et $mat(2;4;1)$. $dét = 2$.`]],
 "Range les variables dans le même ordre et mets un 0 là où une variable manque.");
calc("s8", XM(8), "end cra", 15, `$y_1, y_2, y_3$ endogènes, $x_1, x_2$ exogènes, $α$ paramètre :$$sys(α y_1 + y_2 - 2α y_3 + 5x_2 = 2; -y_1 + 4y_2 + 3x_1 - 2x_2 = 0; -α y_1 - y_2 + 2y_3 - x_1 = 1)$$`,
 [["a) Pour quelles valeurs de α ne peut-on <b>pas</b> exprimer les endogènes en fonction des exogènes ?", [["Valeurs exclues", { set:[["-1/4"],[1]], n:["α"] }]], `$$vmat(α,1,-2α;-1,4,0;-α,-1,2) = (1+4α)(2-2α)$$`],
  ["b) Sinon, exprimez $y_1$ en fonction de $x_1$ et $x_2$.", [["y₁ =", "((3+α)x1+(2α-22)x2+4α+8)/((1+4α)(1-α))"]], `$$y_1 = 1/((1+4α)(2-2α)) vmat(2-5x_2,1,-2α;-3x_1+2x_2,4,0;1+x_1,-1,2) = ((3+α)x_1 + (2α-22)x_2 + 4α + 8)/((1+4α)(1-α))$$`]],
 "Ne développe pas trop vite : $(1+4α)(2-2α)$ te donne directement les deux valeurs interdites.");
calc("s9", XM(9), "end cra", 13, `$y_1, y_2, y_3$ endogènes, $x_1, x_2$ exogènes, $α, β$ paramètres :$$sys(y_2 = x_1 + 3x_2 - α y_1; x_2 = 2x_1 - β y_2 - 2y_3; y_1 = 2y_3 - x_2)$$`,
 [["a) La condition est que le produit $α β$ soit différent de…", [["αβ ≠", 1]], `$$vmat(α,1,0;0,β,2;1,0,-2) = -2α β + 2 != 0$$`],
  ["b) Exprimez $y_3$ en fonction des exogènes.", [["y₃ =", "((2-β)x1-(αβ+3β+1)x2)/(2-2αβ)"]], `$$y_3 = 1/(2-2α β) vmat(α,1,x_1+3x_2;0,β,2x_1-x_2;1,0,-x_2)$$`]],
 "$x_2$ est à gauche dans l’énoncé, mais il est exogène : il passe à droite.");
calc("s10", XM(10), "end", 10, `Endogènes : $Y, C, R$. Exogènes : $G, L$. Paramètres : $β, λ$.$$sys(C = 2 + λ Y; Y = C + L + G; L = 1 - β R)$$`,
 [["a) Quelle expression doit être non nulle ?", [["Expression ≠ 0", "β(1-λ)"]], `Il faut $β(1-λ) != 0$, c’est-à-dire $β != 0$ <b>et</b> $λ != 1$. (Le signe dépend de l’ordre des équations.)`],
  ["b) Exprimez Y en fonction de G et L. (Tape g et l.)", [["Y =", "(2+l+g)/(1-λ)"]], `$Y = 2 + λ Y + L + G$, donc $Y(1-λ) = 2 + L + G$.`]],
 "Produit non nul : <b>chaque</b> facteur est non nul. Écris les deux conditions.");
calc("s11", XM(11), "cra inv", 15, `Déterminer si les systèmes suivants ont une solution unique. Si oui, utiliser l’inversion de matrice.`,
 [["a) $$sys(3x + z = 1; 2x + y + 4t = -1; 3y + 2z = 0; t = 1)$$", [["x", "-13/12"], ["y", "-17/6"], ["z", "17/4"], ["t", 1]], `La matrice est la matrice C de l’exercice 5 : $Z = C^(-1) * mat(1;-1;0;1)$.`],
  ["b) $mat(2,4,8;1,3,5;3,8,14)*mat(x;y;z) = mat(1;-1;6)$ : que vaut le déterminant ?", [["dét", 0]], `Pas de solution unique, et la méthode ne s’applique pas.`],
  ["c) $$sys(3x + y + z = 0; 2x + y + 2z = 0; x + 3y + 2z = 0)$$", [["x", 0], ["y", 0], ["z", 0]], `Système homogène de déterminant $-9 != 0$ : seule la solution nulle.`]],
 "Homogène et déterminant non nul : la réponse est (0 ; 0 ; 0), sans calcul.");
calc("s12", XM("12 et 13"), "inv end", 14, `Utiliser l’inversion de matrice.`,
 [["Exprimer $x$ et $y$ en fonction de $t$ et $u$ :$$sys(5x - y + 7t - 0,5u = 1; -10x + 4y - t - u = -2)$$", [["x =", "(-27t+3u+2)/10"], ["y =", "(-65t+10u)/10"]], `$mat(5,-1;-10,4)^(-1) = 1/10 mat(4,1;10,5)$, appliquée à $mat(1-7t+0.5u;-2+t+u)$.`],
  ["Soit $y_1 + y_2 = x_1$, $y_2 + y_3 = x_2$, $y_1 + y_3 = x_3$. Trouvez B telle que $Y = B*X$.", [["B", [[0.5,-0.5,0.5],[0.5,0.5,-0.5],[-0.5,0.5,0.5]]]], `B est l’inverse de $mat(1,1,0;0,1,1;1,0,1)$, dont le déterminant vaut 2. Donc $y_1 = 1/2 (x_1 - x_2 + x_3)$, et ainsi de suite.`]],
 "« Trouvez B telle que $Y = B*X$ » : c’est l’inverse de la matrice des endogènes.");

/* ---------- REMÉDIATION ---------- */
const XN = n => XR + "Ch. 2, ex. " + n + XO;
calc("r1", XN("1 et 2"), "ope", 12, `Effectuer, si possible.`,
 [["2) $mat(2,1;6,0)*mat(3;4)$ ; 4) $mat(2,1,0)*mat(4,0;0,2;-1,1)$ ; 8) $mat(5,0,4)*mat(1;2;3)$", [["2)", [[10],[18]]], ["4)", [[8,2]]], ["8)", 17]], `Les calculs 1) et 3) sont impossibles : types incompatibles.`],
  ["6) $mat(1,3,4;2,1,5;0,2,3)*mat(1,0,4;3,2,1;1,0,3)$ ; 7) $mat(1;2;3)*mat(5,0,4)$", [["6)", [[14,6,19],[10,2,24],[9,4,11]]], ["7)", [[5,0,4],[10,0,8],[15,0,12]]]], `Compare 7) et 8) : mêmes matrices, ordre inversé, résultats de types différents.`],
  ["Dans un produit de deux matrices 6 × 6, la ligne 4 de la première est $(1 ; 2 ; 3 ; 1 ; 1 ; 1)$ et la colonne 2 de la seconde est $(2 ; 2 ; 1 ; 2 ; 1 ; 0)$. Élément en ligne 4, colonne 2 ?", [["Élément", 12]], `$2 + 4 + 3 + 2 + 1 + 0 = 12$. Inutile de calculer le reste du produit.`]],
 "Un seul élément demandé : une ligne de la première, une colonne de la seconde, rien d’autre.");
calc("r3", XN("3 et 4"), "det", 14, `Calculer les déterminants.`,
 [["$vmat(1,2;0,α)$ ; $vmat(1,2α;1,α)$ ; $vmat(2,2α;1,α)$ ; $vmat(1234,2468;3,6)$ ; $vmat(2α-3,2+α;α,-4+α)$", [["1)", "α"], ["3)", "-α"], ["4)", 0], ["5)", 0], ["6)", "α^2-13α+12"]], `4) et 5) : deux colonnes proportionnelles, donc 0. 6) $(2α-3)(α-4) - α(2+α) = α^2 - 13α + 12$.`],
  ["$vmat(-2,0,3;-1,-1,5;-3,-5,1)$ ; $vmat(-2,0,3;a,-1,5;-3,-5,1)$ ; $vmat(-2a,0,3;a,-1,5a;-3,-5,1)$", [["1)", -42], ["2)", "-15a-57"], ["7)", "-50a^2-13a-9"]], `Sarrus à chaque fois : $2 + 0 + 15 - 9 - 50 - 0 = -42$ pour le premier.`],
  ["$vmat(a,2,10;b,3,15;c,4,20)$ ; $vmat(a,b,c;2a,2b,2c;4,-2,1)$", [["5)", 0], ["6)", 0]], `Colonne 3 = 5 × colonne 2 ; ligne 2 = 2 × ligne 1.`]],
 "Avant tout calcul, cherche deux rangées parallèles <b>proportionnelles</b> : le déterminant est nul.");
calc("r5", XN(5), "det", 14, `Calculer les déterminants d’ordre 4.`,
 [["$vmat(1,3,-2,4;2,0,-1,2;-4,0,5,-2;1,2,-3,-5)$ ; $vmat(1,1,-2,4;0,0,0,2;-4,0,5,0;1,2,0,-5)$ ; $vmat(0,1,-2,0;1/2,0,0,2/3;-4,0,5,0;1,2,0,-5)$", [["A", 126], ["B", 22], ["C", "53/2"]], `A : colonne 2 (deux zéros). B : ligne 2 (un seul élément non nul) : $2*(-1)^(2+4)*vmat(1,1,-2;-4,0,5;1,2,0) = 2*11$. C : ligne 1 ou ligne 3.`]],
 "Le signe du cofacteur dépend de la place : $(-1)^(i+j)$. En (2 ; 4), il est positif.");
calc("r6", XN(6), "inv", 20, `Inverser les matrices suivantes avec la matrice adjointe.`,
 [["$A = mat(2,-1,0;0,-1,2;3,1,-2)$", [["dét(A)", -6], ["A⁻¹", [[0,"1/3","1/3"],[-1,"2/3","2/3"],["-1/2","5/6","1/3"]]]], `Cofacteurs : $mat(0,6,3;-2,-4,-5;-2,-4,-2)$.`],
  ["$B = mat(1,4,2;2,0,1;3,12,6)$", [["dét(B)", 0]], `Ligne 3 = 3 × ligne 1 : non inversible.`],
  ["$C = mat(2,-1/4,5;6,-1,0;-6,1,-2)$", [["dét(C)", 1], ["C⁻¹", [[2,4.5,5],[12,26,30],[0,-0.5,-0.5]]]], `Déterminant égal à 1 : l’inverse est directement l’adjointe.`],
  ["$D = mat(5,0,0,5;0,1,0,0;0,4,1,0;0,0,2,1)$", [["dét(D)", 5], ["D⁻¹", [["1/5",-8,2,-1],[0,1,0,0],[0,-4,1,0],[0,8,-2,1]]]], `Le plus rapide ici est de résoudre $D*X = I$ ligne par ligne.`]],
 "Vérifie toujours une ligne de $A*A^(-1)$ : tu détectes tout de suite une erreur de signe.");
calc("r7", XN(7), "cra end", 18, `Utiliser la méthode de Cramer.`,
 [["En $(x ; y)$, avec $α, β > 0$ :$$sys(x - α y = β; β x + α β y = α)$$", [["x =", "(β^2+α)/(2β)"], ["y =", "(α-β^2)/(2αβ)"]], `$dét = 2α β$ ; numérateurs $α β^2 + α^2$ et $α - β^2$.`],
  ["Variables $Y, I, S, r$ :$$sys(α Y + I + α r = α; α I + α r = α + β; α Y + I + (α-1)S + α r = β; I + 2S = 0)$$Quel est le déterminant ? Que vaut S ?", [["dét", "α^2(1-α)"], ["S =", "(α-β)/(1-α)"]], `$E_3 - E_1$ : $(α-1)S = β - α$. Solution unique si $α != 0$ et $α != 1$.`],
  ["Variables $Y, C, I, M$ :$$sys(3M + I = 0; C + 2β Y = 0; I + M + Y = 0; M - α Y = 0)$$Pour quelle valeur de α n’y a-t-il pas de solution unique ? Sinon, que vaut Y ?", [["α ≠", 0.5], ["Y", 0]], `$dét = 2α - 1$ (β n’intervient pas). Système homogène : si le déterminant est non nul, la seule solution est (0 ; 0 ; 0 ; 0).`]],
 "Second membre entièrement nul : pense tout de suite « homogène ».");
calc("r8", XN(8), "inv", 18, `Résoudre à l’aide d’une matrice inverse.`,
 [["$mat(7,2;2,1)*B = mat(3,0;0,3)$ ; $mat(3,1;5,2)*B = mat(0,1,2;3,-1,0)$", [["B", [[1,-2],[-2,7]]], ["B", [[-3,3,4],[9,-8,-10]]]], `$B = A^(-1)*C$. La première matrice inverse est $1/3 mat(1,-2;-2,7)$, la seconde $mat(2,-1;-5,3)$.`],
  ["$A^(-1) = mat(3,0;-5,-6)$ et $A*mat(z_1;z_2) = mat(3;-α)$", [["z₁", 9], ["z₂ =", "-15+6α"]], `On te donne déjà l’inverse : $Z = A^(-1)*mat(3;-α)$.`],
  ["$A*mat(1,2,0;0,1,-1;1,1,0) = mat(1,-1,0;1,2,1;3,0,1)$", [["A", [[-2,0,3],[2,-1,-1],[-2,-1,5]]]], `L’inverse se place à droite : $mat(1,2,0;0,1,-1;1,1,0)^(-1) = mat(-1,0,2;1,0,-1;1,-1,-1)$.`],
  ["$A*mat(2,0;-3,1) = mat(2,0;-1,1)$", [["A", [[1,0],[1,1]]]], `<p>$A = mat(2,0;-1,1)*mat(1/2,0;3/2,1) = mat(1,0;1,1)$. Vérification : $mat(1,0;1,1)*mat(2,0;-3,1) = mat(2,0;-1,1)$.</p><p class="note">Le syllabus de remédiation (réponse 8.6) donne $mat(2,0;-3,1)$. C’est une erreur : il a recopié la matrice B.</p>`]],
 "Regarde si l’on te donne déjà l’inverse : dans ce cas, il ne reste qu’un produit.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Type d’un produit de trois matrices", "ope",
 `A est de type 2 × 3, B de type 3 × 4 et C de type 4 × 2. Quel est le type de $A*B*C$ ?`,
 ["2 × 2","3 × 3","4 × 4","2 × 4","Produit impossible"], 0,
 `(2 × 3)(3 × 4) donne 2 × 4, puis (2 × 4)(4 × 2) donne <b>2 × 2</b>.`,
 ["Bonne réponse.","3 disparaît, c’est une dimension intérieure.","4 aussi.","C’est le type de $A*B$.","Toutes les dimensions intérieures concordent."],
 "Garde les deux dimensions extérieures, les autres disparaissent.");
qcm("p2", "P|Déterminant de k·A", "det thm",
 `A est une matrice d’ordre 3 et $dét(A) = 2$. Que vaut $dét(3A)$ ?`,
 ["$6$","$8$","$18$","$54$","$5$"], 3,
 `Multiplier <b>une</b> rangée par 3 multiplie le déterminant par 3. Ici les trois lignes le sont : $3^3 * 2 = 54$.`,
 ["Vrai si une seule ligne était multipliée.","$2^3$ : rien à voir.","$3^2*2$ : ce serait l’ordre 2.","Bonne réponse.","On n’additionne pas."],
 "$dét(k A) = k^n dét(A)$, où n est l’ordre.");
qcm("p3", "P|Inverse d’un produit", "inv thm",
 `A et B sont deux matrices inversibles de même ordre. À quoi est égal $(A*B)^(-1)$ ?`,
 ["$A^(-1)*B^(-1)$","$B^(-1)*A^(-1)$","$A^(-1) + B^(-1)$","$A*B^(-1)$","$B*A$"], 1,
 `$(A*B)*(B^(-1)*A^(-1)) = A*I*A^(-1) = I$. L’ordre s’inverse.`,
 ["L’ordre n’est pas inversé.","Bonne réponse.","Aucune règle ne transforme l’inverse d’un produit en somme.","Il manque l’inverse de A.","Il manque les deux inverses."],
 "Inverse et transposée d’un produit : on renverse l’ordre. Comme pour enlever ses chaussures, puis ses chaussettes.");
qcm("p4", "P|Échanger deux lignes", "det thm",
 `$dét(A) = 7$. On échange les lignes 1 et 3 de A, puis on ajoute 5 fois la ligne 2 à la ligne 1. Que vaut le nouveau déterminant ?`,
 ["$35$","$7$","$-7$","$-35$","$0$"], 2,
 `L’échange change le signe. Ajouter un multiple d’une autre ligne ne change rien : <b>− 7</b>.`,
 ["Aucune ligne n’est multipliée par 5.","L’échange change le signe.","Bonne réponse.","Deux erreurs à la fois.","Aucune rangée n’est devenue proportionnelle à une autre."],
 "Trois opérations, trois effets : échanger (signe), multiplier (facteur), ajouter un multiple (rien).");
qcm("p5", "P|Déterminant nul", "cra thm",
 `Un système de 3 équations à 3 inconnues a une matrice de déterminant nul. Que peut-on affirmer ?`,
 ["Il n’a aucune solution","Il a une infinité de solutions","Il n’a que la solution nulle","Sa solution est donnée par Cramer","Il n’a pas de solution unique"], 4,
 `Déterminant nul : le système est <b>impossible ou indéterminé</b>. On sait seulement qu’il n’a pas une solution unique.`,
 ["Possible, mais pas certain.","Possible, mais pas certain.","Ce serait un déterminant non nul et un système homogène.","Cramer exige un déterminant non nul.","Bonne réponse."],
 "dét = 0 ne dit pas « impossible ». Il dit « pas de solution unique ».");
qcm("p6", "P|Matrice égale à son inverse", "inv",
 `Une matrice carrée A vérifie $A*A = I$. Quelle est sa matrice inverse ?`,
 ["$I$","$-A$","$A$","$2A$","Elle n’en a pas"], 2,
 `L’inverse est la matrice qui, multipliée par A, donne I. Ici, c’est <b>A elle-même</b>.`,
 ["$A*I = A$.","$A*(-A) = -I$.","Bonne réponse.","$A*2A = 2I$.","$dét(A)^2 = 1$, donc $dét(A) != 0$."],
 "Reviens à la définition : $A*A^(-1) = I$.");
qcm("p7", "P|Transposée d’un produit", "ope thm",
 `Laquelle de ces égalités est toujours vraie pour des matrices carrées de même ordre ?`,
 ["$dét(A+B) = dét(A) + dét(B)$","$(A+B)^2 = A^2 + 2A*B + B^2$","$A*B = 0$ entraîne $A = 0$ ou $B = 0$","$dét(A*B) = dét(A)*dét(B)$","$A*B = B*A$"], 3,
 `Le déterminant d’un produit est le produit des déterminants. Rien de semblable pour la somme.`,
 ["Contre-exemple : $A = I$, $B = -I$.","Il faudrait $A*B = B*A$.","$mat(1,0;0,0)*mat(0,0;0,1) = 0$.","Bonne réponse.","Le produit n’est pas commutatif."],
 "Produit : oui. Somme : non.");
calc("p8", "P|Inverse d’une matrice diagonale", "inv", 5,
 `Soit $A = mat(2,0,0;0,-5,0;0,0,4)$.`,
 [["Donne $dét(A)$ et $A^(-1)$.", [["dét(A)", -40], ["A⁻¹", [[0.5,0,0],[0,-0.2,0],[0,0,0.25]]]], `Déterminant : produit de la diagonale. Inverse : on inverse chaque élément diagonal.`]],
 "Matrice diagonale : tout se lit sur la diagonale. Aucun cofacteur à calculer.");
calc("p9", "P|Le paramètre qui rend A singulière", "inv det", 8,
 `Soit $A = mat(1,m,2;0,3,m;1,0,-1)$.`,
 [["Pour quelles valeurs de $m$ la matrice n’est-elle pas inversible ?", [["Valeurs de m", { set:[[3],[-3]], n:["m"] }]], `Colonne 1 : $1*vmat(3,m;0,-1) + 1*vmat(m,2;3,m) = -3 + m^2 - 6 = m^2 - 9$. Donc $m = 3$ ou $m = -3$.`]],
 "$m^2 = 9$ a deux solutions : n’oublie pas la négative.");
calc("p10", "P|Le marché en écriture matricielle", "end cra", 10,
 `Sur un marché, $Q$ et $P$ sont endogènes et le revenu $R$ est exogène :$$sys(Q = 120 - 2P + 3R; Q = -30 + 4P)$$`,
 [["Écris le système sous la forme $M*mat(Q;P) = B$, avec 1 comme coefficient de Q. Que vaut $dét(M)$ ?", [["dét(M)", -6]], `$mat(1,2;1,-4)*mat(Q;P) = mat(120+3R;-30)$, et $dét(M) = -4 - 2 = -6$.`],
  ["Exprime P et Q en fonction de R. (Tape r.)", [["P =", "25+r/2"], ["Q =", "70+2r"]], `$P = (-30 - 120 - 3R)/(-6) = 25 + 0,5R$. $Q = -30 + 4P = 70 + 2R$.`],
  ["Si R augmente de 10, de combien P augmente-t-il ?", [["ΔP", 5]], `$0,5 * 10 = 5$.`]],
 "Un marché, c’est un petit système : offre, demande, deux endogènes P et Q.");
calc("p11", "P|Déterminant 4 × 4 avec des zéros", "det", 8,
 `Calcule $vmat(2,0,1,3;0,0,4,0;1,5,2,-1;3,1,0,2)$.`,
 [["", [["Déterminant", 80]], `<p>Ligne 2 : un seul élément non nul, en position (2 ; 3), donc signe $(-1)^5 = -1$.</p>$$-4*vmat(2,0,3;1,5,-1;3,1,2) = -4*(20 + 0 + 3 - 45 + 2 - 0) = -4*(-20) = 80$$`]],
 "Repère la rangée presque vide avant de calculer quoi que ce soit.");
calc("p12", "P|Trouver X dans A·X = B", "inv", 8,
 `Soient $A = mat(4,3;1,1)$ et $B = mat(1,2;0,5)$.`,
 [["Trouve X telle que $A*X = B$.", [["X", [[1,-13],[-1,18]]]], `$A^(-1) = mat(1,-3;-1,4)$ (déterminant 1). $X = A^(-1)*B = mat(1,2-15;-1,-2+20)$.`],
  ["Trouve Y telle que $Y*A = B$.", [["Y", [[-1,5],[-5,20]]]], `$Y = B*A^(-1) = mat(1-2,-3+8;-5,20)$. Les deux résultats sont différents.`]],
 "Même A, même B, deux réponses différentes : la place de l’inconnue change tout.");
calc("p13", "P|Cramer sans se tromper de colonne", "cra", 8,
 `Résous :$$sys(x + 2y - z = 6; 2x - y + 3z = -3; 3x + y + z = 4)$$`,
 [["", [["dét(A)", 5], ["x", 1], ["y", 2], ["z", -1]], `$dét(A) = -1 + 18 - 2 - 3 - 3 - 4 = 5$. Numérateurs : 5, 10 et − 5. Vérification : $1 + 4 + 1 = 6$.`]],
 "Vérifie toujours la solution dans une des équations de départ.");
qcm("p14", "P|Combien d’équations, combien d’endogènes", "end",
 `Un modèle de 3 équations contient 5 variables. Le déterminant des coefficients de $(x ; y ; z)$ est nul, celui de $(x ; y ; t)$ vaut 4. Quelles variables peut-on choisir comme endogènes ?`,
 ["$x, y, z$","$x, y, t$","$x, y, z, t$","$z$ et $t$","Aucune"], 1,
 `Il en faut autant que d’équations, 3, et leur déterminant doit être non nul : <b>x, y, t</b>.`,
 ["Déterminant nul.","Bonne réponse.","Quatre endogènes pour trois équations : trop.","Il en faut trois.","Le second choix convient."],
 "Deux conditions : le bon nombre, et un déterminant non nul.");
calc("p15", "P|Homogène avec paramètre", "cra", 8,
 `Soit le système homogène en $(x ; y)$ :$$sys((k-1)x + 2y = 0; 3x + (k-2)y = 0)$$`,
 [["Pour quelles valeurs de $k$ a-t-il d’autres solutions que (0 ; 0) ?", [["Valeurs de k", { set:[[4],[-1]], n:["k"] }]], `Déterminant nul : $(k-1)(k-2) - 6 = k^2 - 3k - 4 = 0$, donc $k = 4$ ou $k = -1$.`]],
 "Homogène : déterminant non nul donne la solution nulle seule ; déterminant nul en donne une infinité.");

/* ---------- SYNTHÈSE ---------- */
syn("1. Vocabulaire", [
 ["Matrice de type m × n",1,`<p>Tableau de nombres à <b>m lignes</b> et <b>n colonnes</b>. $a_(ij)$ : ligne i, colonne j (toujours la ligne d’abord). Une <b>rangée</b> est une ligne ou une colonne.</p>`],
 ["Matrices particulières",0,`${tb("Nom|Définition","Carrée d’ordre n|n lignes et n colonnes","Diagonale|carrée, tout est nul hors de la diagonale principale","Identité $I_n$|diagonale, avec des 1","Nulle|tous les éléments sont nuls","Symétrique|$a_(ij) = a_(ji)$, donc carrée et égale à sa transposée")}`],
 ["Égalité",0,`<p>Même type <b>et</b> mêmes éléments aux mêmes places.</p>`] ]);
syn("2. Opérations", [
 ["Nombre × matrice, addition",0,`<p>On multiplie <b>tous</b> les éléments. On additionne élément par élément, seulement si les types sont identiques.</p>`],
 ["Produit",1,`<p>$A_(m × n) * B_(n × p) = C_(m × p)$. L’élément (i ; k) est la somme des produits de la ligne i de A par la colonne k de B.</p>`],
 ["Ce qui marche",0,`<p>$(A B)C = A(B C)$ ; $A(B+C) = A B + A C$ ; $(A+B)C = A C + B C$ ; $A(r B) = r(A B)$ ; $I A = A I = A$.</p>`],
 ["Ce qui ne marche pas",1,`<ul><li><b>Pas commutatif</b> : $A B != B A$ en général.</li><li><b>Pas simplifiable</b> : $C A = C B$ n’entraîne pas $A = B$, même si $C != 0$. Exemple : $C = mat(2,6;3,9)$.</li></ul>`],
 ["Transposée",1,`<p><sup>t</sup>A : on échange lignes et colonnes.</p>${tb("Propriété|","<sup>t</sup>(<sup>t</sup>A)|A","<sup>t</sup>(A + B)|<sup>t</sup>A + <sup>t</sup>B","<sup>t</sup>(A · B)|<sup>t</sup>B · <sup>t</sup>A : l’ordre s’inverse")}`] ]);
syn("3. Déterminants", [
 ["Uniquement pour les matrices carrées",1,`<p>C’est un <b>nombre</b>. Ordre 2 : $vmat(a,b;c,d) = a d - b c$.</p>`],
 ["Ordre 3 : Sarrus",1,`<p>Recopie les 2 premières colonnes à droite. Additionne les 3 diagonales descendantes, soustrais les 3 montantes.</p>$$vmat(5,4,3;7,2,6;8,1,9) = 90 + 192 + 21 - 48 - 30 - 252 = -27$$<p><b>Jamais</b> pour l’ordre 4.</p>`],
 ["Mineur et cofacteur",1,`<p>Mineur $M(a_(ij))$ : déterminant de ce qui reste sans la ligne i ni la colonne j. Cofacteur : $A_(ij) = (-1)^(i+j) M(a_(ij))$.</p><p>Signes : $mat(+,-,+;-,+,-;+,-,+)$.</p>`],
 ["Théorème fondamental",1,`<ul><li>Éléments d’une rangée × <b>leurs</b> cofacteurs : la somme vaut $dét(A)$.</li><li>Éléments d’une rangée × cofacteurs d’une <b>autre</b> rangée parallèle : la somme vaut 0.</li></ul><p>C’est ce qui donne $A * adj(A) = dét(A) * I$.</p>`],
 ["Six propriétés",1,`<ol><li>Multiplier une rangée par $α$ multiplie le déterminant par $α$.</li><li>dét(<sup>t</sup>A) = dét(A).</li><li>Permuter deux rangées change le signe.</li><li>Ajouter à une rangée un multiple d’une rangée parallèle ne change rien.</li><li>Matrice diagonale : produit des éléments diagonaux.</li><li>$dét(A B) = dét(A) dét(B)$.</li></ol><p>Deux rangées parallèles identiques ou proportionnelles : déterminant nul.</p>`],
 ["Ordre 4 et plus",1,`<ol><li>Choisis la rangée avec le plus de zéros.</li><li>Fabrique d’autres zéros avec la propriété 4.</li><li>Développe selon cette rangée.</li></ol>`] ]);
syn("4. Matrice inverse", [
 ["Définition",1,`<p>$A * A^(-1) = A^(-1) * A = I$. A et $A^(-1)$ sont carrées, de même ordre. Inversible = <b>régulière</b> ; non inversible = <b>singulière</b>.</p><p>$$A " inversible" ⇔ dét(A) != 0$$</p>`],
 ["Méthode de l’adjointe",1,`<ol><li>$dét(A)$. S’il est nul, stop.</li><li>Matrice des cofacteurs.</li><li>Transposée : $adj(A)$.</li><li>$A^(-1) = 1/(dét(A)) adj(A)$.</li></ol><p>Ordre 2 : $mat(a,b;c,d)^(-1) = 1/(a d - b c) mat(d,-b;-c,a)$.</p>`],
 ["Méthode du pivot de Gauss",0,`<p>On écrit A et I côte à côte et on transforme A en I par des opérations sur les lignes. La partie droite devient $A^(-1)$.</p>`],
 ["Propriétés",1,`<p>$(A^(-1))^(-1) = A$ ; $(A B)^(-1) = B^(-1) A^(-1)$ ; $(r A)^(-1) = 1/r A^(-1)$ ; l’inverse de la transposée est la transposée de l’inverse.</p>`],
 ["Équation matricielle",1,`<p>$A X = B ⇒ X = A^(-1) B$. $X A = B ⇒ X = B A^(-1)$. Tu multiplies les deux membres du <b>même côté</b>.</p>`] ]);
syn("5. Systèmes linéaires", [
 ["Écriture matricielle",1,`<p>$A_(m × n) * Z_(n × 1) = B_(m × 1)$ : coefficients, inconnues, termes indépendants.</p>`],
 ["Autant d’équations que d’inconnues",1,`${tb("dét(A)|Conclusion","≠ 0|solution unique $Z = A^(-1) B$","= 0|impossible ou indéterminé","≠ 0 et B = 0|seule la solution nulle")}`],
 ["Règle de Cramer",1,`<p>Si $dét(A) != 0$ : $z_k = (dét(Q_k))/(dét(A))$, où $Q_k$ est la matrice A dont la <b>colonne k</b> est remplacée par B.</p>`],
 ["Moins d’équations que de variables",1,`<ol><li>Choisis m variables dont le déterminant des coefficients est non nul.</li><li>Traite les autres comme des paramètres (à droite).</li><li>Résous par Cramer ou par inversion.</li></ol>`],
 ["En économie",1,`<p>Un système de m équations permet d’exprimer m endogènes en fonction des exogènes <b>⇔</b> le déterminant de la matrice des coefficients <b>des endogènes</b> est non nul.</p>`] ]);

_c.EXAMS = [ { s:"Interro de novembre", on:"1 QCM et 2 exercices", pts:"9", d:"1 point pour le QCM, 4 points pour le déterminant et l’inverse 3 × 3, 4 points pour la condition sur le paramètre. La règle de Cramer n’a pas été demandée.", v:9 } ];
_c.PATTERNS = [
 { t:"Déterminant, puis inverse", n:"Interro de novembre, exercice 3", d:"Une matrice 3 × 3 à petits nombres entiers. Le déterminant est choisi pour donner des fractions simples (32, donc des huitièmes et des quarts).", ex:["x2-in-e3","x2-c-in3","x2-s5"] },
 { t:"La condition sur le paramètre", n:"Interro de novembre, exercice 4", d:"Toujours en deux temps : la condition écrite, puis l’ensemble des valeurs. Le piège : un déterminant qui ne s’annule jamais, donc « tout ℝ ».", ex:["x2-in-e4","x2-s8","x2-s9","x2-s10"] },
 { t:"La propriété retournée", n:"Interro de novembre, QCM 1", d:"Quatre propriétés du cours recopiées telles quelles, une cinquième retournée : « le produit est commutatif ».", ex:["x2-in-1","x2-p7","x2-p3"] } ];
_c.TRAPS = [
 ["Format","Seule la réponse finale compte","Vérifie $A*A^(-1) = I$ sur une ligne avant d’écrire ta réponse."],
 ["Énoncé","Une exogène placée à gauche","Trie les variables avant d’écrire la matrice."],
 ["Énoncé","« Pour que le système permette » ou « ne permette pas »","Relis le verbe : les deux réponses sont opposées."],
 ["Signes","Cofacteurs sans leur signe","Écris d’abord le damier + − +."],
 ["Signes","$-(-2)*2*5$ dans Sarrus","Mets chaque produit entre parenthèses."],
 ["Méthode","Oublier de transposer","Cofacteurs → <b>transposée</b> → division."],
 ["Méthode","Sarrus sur une matrice 4 × 4","Cofacteurs obligatoires."],
 ["Méthode","Remplacer une ligne au lieu d’une colonne dans Cramer","$Q_k$ : colonne k."],
 ["Hypothèses","dét = 0, donc « impossible »","Impossible <b>ou</b> indéterminé."],
 ["Raisonnement","Placer l’inverse du mauvais côté","$X A = B$ donne $X = B A^(-1)$."],
 ["Raisonnement","Oublier que $λ^2 + 9$ ne s’annule jamais","Réponse : tout $λ ∈ ℝ$."] ];
_c.FORMULAS = [
 ["Déterminant d’ordre 2","$a d - b c$",""],
 ["Cofacteur","$A_(ij) = (-1)^(i+j) M(a_(ij))$","Matrice carrée"],
 ["Développement","$dét(A) = ∑_j a_(ij) A_(ij)$","Selon n’importe quelle rangée"],
 ["Inverse","$A^(-1) = 1/(dét(A)) adj(A)$","$dét(A) != 0$"],
 ["Inverse d’ordre 2","$1/(a d - b c) mat(d,-b;-c,a)$","$a d != b c$"],
 ["Système carré","$Z = A^(-1) B$","$dét(A) != 0$"],
 ["Cramer","$z_k = (dét(Q_k))/(dét(A))$","$dét(A) != 0$"],
 ["Multiple d’une matrice","$dét(k A) = k^n dét(A)$","A d’ordre n"],
 ["Produit","$dét(A B) = dét(A) dét(B)$","Même ordre"],
 ["Inverse d’un produit","$(A B)^(-1) = B^(-1) A^(-1)$","A et B inversibles"] ];
_c.COMPARE = [
 { t:"Effet sur le déterminant", h:["Opération sur une rangée","Effet"], r:[["Permuter deux rangées","change de signe"],["Multiplier par k","multiplié par k"],["Ajouter un multiple d’une autre","aucun"],["Transposer","aucun"]] },
 { t:"Trois façons de trouver l’inverse", h:["Méthode","Quand l’utiliser"], r:[["Adjointe","ordre 2 ou 3, ou avec paramètre"],["Pivot de Gauss","beaucoup de zéros, ordre 4"],["Système A · X = I","ordre 2, ou matrice presque triangulaire"]] },
 { t:"Cramer ou inversion ?", h:["","Cramer","Inversion"], r:[["On demande","une seule inconnue","toutes, ou plusieurs seconds membres"],["Condition","dét ≠ 0","dét ≠ 0"]] },
 { t:"Nombres et matrices", h:["","Nombres","Matrices"], r:[["a · b = b · a","oui","non"],["c · a = c · b ⇒ a = b","oui si c ≠ 0","seulement si C est inversible"],["Inverse","tout nombre non nul","dét ≠ 0"]] } ];
_c.REFLEXES = ["J’écris les types avant de multiplier.","Déterminant d’abord : s’il est nul, je m’arrête.","Deux rangées proportionnelles : 0.","Cofacteurs : damier de signes, puis transposition.","Endogènes à gauche, tout le reste à droite.","Paramètre : déterminant ≠ 0, puis j’exclus les racines.","Homogène et dét ≠ 0 : solution nulle."];
_c.CARDS = [
 ["Quand le produit A · B existe-t-il ?","Quand le nombre de colonnes de A est égal au nombre de lignes de B."],
 ["Type de A(m × n) · B(n × p) ?","m × p."],
 ["Le produit matriciel est-il commutatif ? Simplifiable ?","Ni l’un ni l’autre."],
 ["Qu’est-ce qu’une matrice symétrique ?","Une matrice carrée égale à sa transposée."],
 ["Qu’est-ce que le mineur de $a_(ij)$ ?","Le déterminant obtenu en supprimant la ligne i et la colonne j."],
 ["Qu’est-ce que le cofacteur de $a_(ij)$ ?","Le mineur multiplié par $(-1)^(i+j)$."],
 ["Quand une matrice est-elle inversible ?","Quand son déterminant est non nul."],
 ["Qu’est-ce que l’adjointe d’une matrice ?","La transposée de la matrice des cofacteurs."],
 ["Que signifie « matrice singulière » ?","Non inversible : déterminant nul."],
 ["Que devient le déterminant si on permute deux colonnes ?","Le déterminant change de signe."],
 ["dét(2A) si A est d’ordre 3 ?","$8 dét(A)$."],
 ["Énonce la règle de Cramer.","$z_k = (dét(Q_k))/(dét(A))$, avec la colonne k remplacée par les termes indépendants."],
 ["Quand peut-on exprimer les endogènes en fonction des exogènes ?","Quand le déterminant des coefficients des endogènes est non nul."],
 ["Système homogène avec dét ≠ 0 : combien de solutions ?","Une seule solution : tout est nul."],
 ["$X*A = B$, donc X = ?","$B*A^(-1)$."] ];
