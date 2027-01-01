/* ===== MATHÉMATIQUES, CHAPITRE 2 (suite) : exemples du cours et exercices des syllabus ===== */
suite("x2");
const X45 = "S|Séances de TP 4 et 5|";

/* ---------- COURS ---------- */
apres("in-e4");
calc("c-ty", XC + "II.1 et II.2, type d’une matrice et opérations de base" + XK, "ope", 8,
 `Lire une matrice, puis calculer.`,
 [["Soit $A = mat(4,-9,3,7,8;-4,2,-1,0,6;8,9,4,7,3)$. Donne son type et les éléments $a_25$ et $a_32$.", [["Lignes", 3], ["Colonnes", 5], ["a₂₅", 6], ["a₃₂", 9]], `$A$ est de type 3 × 5 : les lignes d’abord, les colonnes ensuite. $a_25$ se trouve en ligne 2, colonne 5 ; $a_32$ en ligne 3, colonne 2.`],
  ["Calcule $3 * mat(2,7,1;3,5,2)$ et $mat(1,-1,2,5;2,-2,0,1) + mat(3,1,6,4;6,2,-3,3)$.", [["Produit par 3", [[6,21,3],[9,15,6]]], ["Somme", [[4,0,8,9],[8,0,-3,4]]]], `Le nombre 3 multiplie <b>chaque</b> élément. Pour une somme, on additionne case par case : les deux matrices doivent être de même type, ici 2 × 4.`],
  ["Donne la transposée de $mat(9,30,42;-8,8,-1)$.", [["Transposée", [[9,-8],[30,8],[42,-1]]]], `La première ligne devient la première colonne. Une matrice 2 × 3 devient 3 × 2.`],
  ["La matrice $mat(2,0,1;0,12,8;1,8,2)$ est-elle symétrique ?", [["Symétrique ?", OUI]], `$a_12 = a_21 = 0$, $a_13 = a_31 = 1$, $a_23 = a_32 = 8$ : elle est égale à sa transposée.`]],
 "$a_(ij)$ : ligne $i$, puis colonne $j$. Même ordre que pour le type m × n.");

apres("c-nc");
calc("c-pr2", XC + "II.2.3, forme matricielle et propriétés du produit" + XK, "ope end", 14,
 `Trois propriétés du produit de matrices qui surprennent quand on vient des nombres réels.`,
 [["Écris sous la forme $A*Z = B$ le système :$$sys(z_1 + 3z_2 + 2z_3 + 5z_4 = 6; 2z_1 + 4z_2 - z_3 = 3)$$", [["A", [[1,3,2,5],[2,4,-1,0]]], ["B", [[6],[3]]]], `$$mat(1,3,2,5;2,4,-1,0) * mat(z_1;z_2;z_3;z_4) = mat(6;3)$$<p>$z_4$ n’apparaît pas dans la seconde équation : son coefficient est 0. Types : (2 × 4)(4 × 1) = 2 × 1.</p>`],
  ["$A = mat(1,2;0,1)$ et $B = mat(2,0,1;3,4,2)$. Calcule $A*B$. Le produit $B*A$ existe-t-il ?", [["A · B", [[8,8,5],[3,4,2]]], ["B · A existe ?", NON]], `$A*B$ : (2 × 2)(2 × 3) = 2 × 3. $B*A$ : (2 × 3)(2 × 2), or 3 colonnes ≠ 2 lignes : pas défini.`],
  ["$A = mat(1,0;2,3;0,1)$ et $B = mat(2,0,1;3,4,2)$. Calcule $A*B$ et $B*A$.", [["A · B", [[2,0,1],[13,12,8],[3,4,2]]], ["B · A", [[2,1],[11,14]]]], `Les deux produits existent, mais ils n’ont pas le même type : 3 × 3 et 2 × 2.`],
  ["$A = mat(1,1;1,2)$, $B = mat(-2,4;2,1)$ et $C = mat(2,6;3,9)$. Calcule $C*A$ et $C*B$. De $C*A = C*B$, peut-on déduire $A = B$ ?", [["C · A", [[8,14],[12,21]]], ["C · B", [[8,14],[12,21]]], ["A = B ?", NON]], `Les deux produits sont égaux alors que $A != B$ : on ne peut pas « simplifier par $C$ ». Ici $dét(C) = 18 - 18 = 0$ : $C$ n’a pas d’inverse.`]],
 "$A*B$ et $B*A$ : jamais interchangeables. Et on ne simplifie par $C$ que si $C$ est <b>inversible</b>.");

apres("c-d3");
calc("c-det", XC + "II.4.7, propriétés des déterminants" + XK, "det thm", 8,
 `Utiliser les propriétés plutôt que de tout recalculer.`,
 [["Sors un facteur de la première colonne, puis calcule $vmat(49,6;28,4)$.", [["Facteur α", 7], ["Déterminant", 28]], `$49 = 7*7$ et $28 = 7*4$ : $vmat(49,6;28,4) = 7 * vmat(7,6;4,4) = 7 * (28 - 24) = 28$.`],
  ["On sait que $vmat(5,4,3;7,2,6;8,1,9) = -27$. Que vaut $vmat(3,4,5;6,2,7;9,1,8)$ ?", [["Déterminant", 27]], `Les colonnes 1 et 3 ont été échangées : le déterminant <b>change de signe</b>.`],
  ["Soit $A$ cette même matrice, avec $dét(A) = -27$. Que valent $dét(A^T)$, $dét(I_3)$, $dét(A*A)$ et $dét(A^(-1))$ ?", [["dét(Aᵀ)", -27], ["dét(I₃)", 1], ["dét(A·A)", 729], ["dét(A⁻¹)", "-1/27"]], `Transposer ne change rien. $I_3$ est diagonale : $1*1*1 = 1$. $dét(A*B) = dét(A)*dét(B)$, donc $(-27)^2 = 729$. Enfin $dét(A)*dét(A^(-1)) = dét(I) = 1$.`]],
 "Échange de deux rangées parallèles : signe opposé. Facteur sorti d’<b>une</b> rangée : déterminant multiplié par ce facteur.");

/* ---------- SÉANCES 4 ET 5 ---------- */
apres("c-sup");
calc("t1", X45 + "Exemples sur les propriétés des déterminants" + XK, "det thm", 9,
 `Calculer chaque déterminant par la voie la plus courte.`,
 [["$vmat(1,7,-5;2,0,0;-3,4,6)$", [["Déterminant", -124]], `<p>La ligne 2 contient deux zéros : $2*(-1)^(2+1)*vmat(7,-5;4,6) = -2*(42 + 20) = -124$.</p><p>Par Sarrus, le résultat est le même : $0 + 0 - 40 - 0 - 0 - 84 = -124$.</p>`],
  ["$vmat(2,0,8;1,1,1;3,0,3)$", [["Déterminant", -18]], `Sors 2 de la ligne 1 et 3 de la ligne 3 : $2*3*vmat(1,0,4;1,1,1;1,0,1)$. Selon la colonne 2 : $6*1*(1 - 4) = -18$.`],
  ["$vmat(2,4,2;1,3,1;3,8,3)$", [["Déterminant", 0]], `Les colonnes 1 et 3 sont <b>identiques</b> : le déterminant est nul, sans aucun calcul.`]],
 "Trois coups d’œil avant de calculer : une rangée avec des zéros ? un facteur commun ? deux rangées identiques ou proportionnelles ?");

/* ---------- SYLLABUS DE TP ---------- */
calc("s0", XS + "Ch. 2, exemples de la section 2.2" + XE, "det", 12,
 `Calculer les déterminants, avec leurs mineurs et leurs cofacteurs.`,
 [["$vmat(3,2;1,5)$ et $vmat(4,-1,6;3,5,0;7,-2,9)$", [["Ordre 2", 13], ["Ordre 3", -39]], `$3*5 - 1*2 = 13$. Par Sarrus : $180 + 0 - 36 - 210 - 0 + 27 = -39$.`],
  ["Soit $A = mat(1,7,-5;6,3,-11;-3,4,6)$. Calcule les mineurs de $a_11$, $a_12$ et $a_13$.", [["M(a₁₁)", 62], ["M(a₁₂)", 3], ["M(a₁₃)", 33]], `On barre la ligne et la colonne de l’élément : $vmat(3,-11;4,6) = 62$ ; $vmat(6,-11;-3,6) = 3$ ; $vmat(6,3;-3,4) = 33$.`],
  ["Déduis-en les cofacteurs $A_11$, $A_12$, $A_13$ et le déterminant de $A$.", [["A₁₁", 62], ["A₁₂", -3], ["A₁₃", 33], ["dét(A)", -124]], `<p>Cofacteur = $(-1)^(i+j)$ × mineur : seul le signe de $A_12$ change. $1*62 + 7*(-3) + (-5)*33 = -124$.</p><p>Autre voie : $L_2 → L_2 + 2L_3$ et $L_3 → L_3 + 3L_1$ donnent $vmat(1,7,-5;0,11,1;0,25,-9) = -99 - 25 = -124$.</p>`]],
 "Signes des cofacteurs : + − + / − + − / + − +. Le damier commence toujours par un plus.");
calc("s0b", XS + "Ch. 2, exercices résolus des sections 2.3 et 2.4" + XE, "inv cra", 8,
 `Soit $A = mat(1,2;3,4)$.`,
 [["Inverse de $A$ par la matrice adjointe ?", [["dét(A)", -2], ["A⁻¹", [[-2,1],["3/2","-1/2"]]]], `Cofacteurs : $mat(4,-3;-2,1)$. Transposée : $adj(A) = mat(4,-2;-3,1)$. On divise par − 2.`],
  ["Résous par Cramer :$$sys(x + 2y = 5; 3x + 4y = 11)$$", [["x", 1], ["y", 2]], `$dét = -2 != 0$ : solution unique. $x = 1/(-2) vmat(5,2;11,4) = (-2)/(-2) = 1$ et $y = 1/(-2) vmat(1,5;3,11) = (-4)/(-2) = 2$.`]],
 "Matrice 2 × 2 : échange les éléments de la diagonale, change le signe des deux autres, divise par le déterminant.");

apres("s2");
calc("s2b", XM("1 d et 2 d, e"), "ope", 4,
 `Les trois calculs les plus courts des exercices 1 et 2.`,
 [["Avec $A = mat(2,8;3,0;5,1)$, calcule $-A$. Calcule aussi $mat(4,2;3,1)*mat(1,0;0,1)$.", [["− A", [[-2,-8],[-3,0],[-5,-1]]], ["Produit", [[4,2],[3,1]]]], `$-A = (-1)*A$ : chaque élément change de signe. Multiplier par la matrice identité ne change rien.`],
  ["Le produit $mat(9,6,2;4,3,1)*mat(2,4;0,2)$ est-il possible ?", [["Possible ?", NON]], `(2 × <b>3</b>)(<b>2</b> × 2) : 3 colonnes pour 2 lignes, le produit n’existe pas.`]],
 "Avant tout produit, écris les types côte à côte : les deux nombres du milieu doivent être égaux.");

apres("s6");
calc("s6c", XM("6 a, matrice inverse complète"), "inv", 10,
 `Soit $A = mat(α,0,1;-1,α,1;3,1,5)$, avec $α != 1$ et $α != -1/5$.`,
 [["Calcule la matrice adjointe de $A$. L’inverse s’obtient ensuite en divisant par $5α^2 - 4α - 1$.", [["adj(A)", [["5α-1",1,"-α"],[8,"5α-3","-α-1"],["-3α-1","-α","α^2"]]]], `<p>Matrice des cofacteurs : $mat(5α-1,8,-3α-1;1,5α-3,-α;-α,-α-1,α^2)$. On la transpose.</p>$$A^(-1) = 1/(5α^2-4α-1) mat(5α-1,1,-α;8,5α-3,-α-1;-3α-1,-α,α^2)$$`]],
 "L’adjointe est la <b>transposée</b> des cofacteurs. Contrôle : la première ligne de $A$ fois la première colonne de $adj(A)$ redonne le déterminant.");

/* ---------- SYLLABUS DE REMÉDIATION ---------- */
apres("r1");
calc("r1b", XN("1 (n° 1, 3, 5) et 2 b"), "ope", 8,
 `Les opérations suivantes sont-elles possibles ? Si oui, les effectuer.`,
 [["1) $mat(-1;4)*mat(2,1;6,0)$ ; 3) $mat(2,1;6,0) + mat(-1;4)$", [["1) possible ?", NON], ["3) possible ?", NON]], `1) (2 × <b>1</b>)(<b>2</b> × 2) : types incompatibles. 3) 2 × 2 et 2 × 1 : une somme exige deux matrices de même type.`],
  ["5) $mat(3;5;7) + mat(0;1;2)$", [["Somme", [[3],[6],[9]]]], `Même type, 3 × 1 : on additionne case par case.`],
  ["Exercice 2 b). Calcule seulement l’élément de la <b>2<sup>e</sup> ligne, 4<sup>e</sup> colonne</b> du produit :$$mat(1,2,0,1,0,2;-1,-2,3,2,-4,0;0,1,1,0,2,3;1,2,3,1,1,1;-1,1,0,2,0,2;1,1,2,-3,1,1) * mat(1,2,0,1,0,2;-1,2,3,2,-4,0;0,1,1,0,2,3;1,2,-3,1,1,-1;-1,1,0,2,0,2;1,0,2,-3,1,1)$$", [["Élément", -11]], `Ligne 2 de la première : (− 1 ; − 2 ; 3 ; 2 ; − 4 ; 0). Colonne 4 de la seconde : (1 ; 2 ; 0 ; 1 ; 2 ; − 3). $-1 - 4 + 0 + 2 - 8 + 0 = -11$.`]],
 "Ligne de la première, colonne de la seconde : recopie-les l’une sous l’autre avant de multiplier.");

apres("r3");
calc("r3b", XN("3 (n° 2) et 4 (n° 3, 4)"), "det", 4,
 `Calculer les déterminants, le plus vite possible.`,
 [["$vmat(1,0;3,α)$ ; $vmat(a,0,0;d,b,0;e,f,c)$ ; $vmat(a,d,e;0,b,f;0,0,c)$", [["Ex. 3, n° 2", "α"], ["Ex. 4, n° 3", "abc"], ["Ex. 4, n° 4", "abc"]], `Trois matrices <b>triangulaires</b> : le déterminant est le produit de la diagonale. Ce qui se trouve de l’autre côté, $d$, $e$ et $f$, n’intervient pas.`]],
 "Que des zéros d’un côté de la diagonale : multiplie les éléments de la diagonale, c’est fini.");

apres("r7");
calc("r7b", XN("7 (n° 2)"), "cra", 6,
 `Utiliser la méthode de Cramer en $(x ; y ; z)$ :$$sys(x - 3z = -2; y + 3z = 7; -y = 2)$$`,
 [["", [["dét", 3], ["x", 7], ["y", -2], ["z", 3]], `$$dét = vmat(1,0,-3;0,1,3;0,-1,0) = 3$$$$x = 1/3 vmat(-2,0,-3;7,1,3;2,-1,0) = 21/3 ; y = 1/3 vmat(1,-2,-3;0,7,3;0,2,0) = (-6)/3 ; z = 1/3 vmat(1,0,-2;0,1,7;0,-1,2) = 9/3$$<p>Solution unique : <b>(7 ; − 2 ; 3)</b>. La troisième équation donnait déjà $y = -2$ : bon contrôle.</p>`]],
 "Une variable absente d’une équation a le coefficient 0 : écris-le dans la matrice.");

apres("r8");
calc("r8b", XN("8 (n° 5)"), "inv", 7,
 `Soit $A = mat(a,-1;1,a)$, où $a$ est un réel. Trouver une matrice $B$ telle que $A*B = mat(1,1;0,1)$.`,
 [["", [["B", [["a/(a^2+1)","(a+1)/(a^2+1)"],["-1/(a^2+1)","(a-1)/(a^2+1)"]]]], `<p>$dét(A) = a^2 + 1$, jamais nul : $A$ est inversible pour tout $a$.</p>$$A^(-1) = 1/(a^2+1) mat(a,1;-1,a)$$<p>$A$ est à gauche, donc $B = A^(-1) * mat(1,1;0,1) = 1/(a^2+1) mat(a,a+1;-1,a-1)$.</p>`]],
 "$a^2 + 1 >= 1$ : une somme d’un carré et de 1 ne s’annule jamais, aucune valeur n’est à exclure.");
