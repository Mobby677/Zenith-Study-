/* ===== MATHÉMATIQUES, CHAPITRE 4 (suite) : exercices des syllabus ===== */
suite("x4");

apres("r3");
calc("r5b", XY4("ex. 5, n° 5"), "tan lin", 5,
 `Soit $F(x) = x log_3(x) 3^x$ sur $ℝ_0^+$.`,
 [["Déterminer $F_(lin)(x)$ en $x^\"*\" = 1$.", [["F(1)", 0], ["F_lin(x) =", "3/ln(3)*x-3/ln(3)"]], `<p>$log_3(1) = 0$, donc $F(1) = 0$.</p><p>Produit de trois facteurs : $F'(x) = log_3(x) 3^x + x*1/(x ln(3))*3^x + x log_3(x) 3^x ln(3)$. En 1, il ne reste que le terme du milieu : $F'(1) = 3/(ln(3))$.</p><p>$F_(lin)(x) = 0 + 3/(ln(3)) (x - 1)$.</p>`]],
 "Un facteur nul au point : tous les termes qui le contiennent encore disparaissent. Seul reste celui où on l’a dérivé.");

apres("s8b");
calc("s8d", XT4("ex. 8, n° 4, dérivées secondes", 1), "par der", 4,
 `Soit $f(x_1 ; x_2) = ln(x_1 x_2)$.`,
 [["Range les quatre dérivées partielles du deuxième ordre dans une matrice :$$mat((∂^2 f)/(∂x_1^2),(∂^2 f)/(∂x_2 ∂x_1);(∂^2 f)/(∂x_1 ∂x_2),(∂^2 f)/(∂x_2^2))$$", [["Matrice", [["-1/x1^2",0],[0,"-1/x2^2"]]]], `$f = ln(x_1) + ln(x_2)$. Premier ordre : $1/x_1$ et $1/x_2$. On dérive encore : $-1/(x_1^2)$ et $-1/(x_2^2)$. $1/x_1$ ne contient pas $x_2$ : les deux dérivées croisées sont nulles.`]],
 "Cette matrice est la <b>matrice hessienne</b> du chapitre 7. Elle est toujours symétrique.");

apres("r7");
calc("r7b", XY4("ex. 7 et 8, n° 1, 2 et 4"), "par der", 6,
 `Dérivées partielles du premier et du second ordre.`,
 [["1) $f(x_1 ; x_2) = x_1^2$", [["∂f/∂x₁ =", "2x1"], ["∂f/∂x₂ =", 0], [X2o[0], 2], [X2o[1], 0], [X2o[2], 0]], `$x_2$ n’apparaît pas : toutes les dérivées par rapport à $x_2$ sont nulles.`],
  ["2) $f(x_1 ; x_2) = 2x_2$", [["∂f/∂x₁ =", 0], ["∂f/∂x₂ =", 2], [X2o[0], 0], [X2o[1], 0], [X2o[2], 0]], `Fonction linéaire : ses dérivées premières sont des constantes, ses dérivées secondes sont nulles.`],
  ["4) $f(x_1 ; x_2) = x_1^2 + 2x_2$", [["∂f/∂x₁ =", "2x1"], ["∂f/∂x₂ =", 2], [X2o[0], 2], [X2o[1], 0], [X2o[2], 0]], `C’est la somme des deux fonctions précédentes : leurs dérivées s’additionnent.`]],
 "Une variable absente de la fonction donne une dérivée partielle nulle.");

apres("s10");
calc("s10b", XT4("ex. 10 b et 11, fonctions complètes", 1), "lin par", 10,
 `Déterminer la fonction approximation linéaire complète.`,
 [["$H(x_1 ; x_2 ; x_3) = x_1^3 ln(x_2^2) + x_1 x_2 x_3^3$ en $(3 ; e ; 1)$. (Tape x1, x2, x3.)", [["H_lin =", "(54+e)*x1+(54/e+3)*x2+9e*x3-162-12e"]], `<p>Valeur : $27*2 + 3e = 54 + 3e$. Dérivées : $54 + e$ ; $54/e + 3$ ; $9e$.</p>$$H_(lin) = 54 + 3e + (54 + e)(x_1 - 3) + (54/e + 3)(x_2 - e) + 9e (x_3 - 1)$$<p>Termes constants : $54 + 3e - 162 - 3e - 54 - 3e - 9e = -162 - 12e$.</p>`],
  ["$F(s ; t) = s (ln(s t^2 + 1))/t^3$ en $(1 ; 1)$.", [["F_lin =", "(ln(2)+1/2)*s+(1-3ln(2))*t+3ln(2)-3/2"]], `<p>Valeur : $ln(2)$. Dérivées : $ln(2) + 1/2$ et $1 - 3 ln(2)$.</p>$$F_(lin) = ln(2) + (ln(2) + 1/2)(s - 1) + (1 - 3 ln(2))(t - 1)$$<p>Termes constants : $ln(2) - ln(2) - 1/2 - 1 + 3 ln(2) = 3 ln(2) - 3/2$.</p>`]],
 "Contrôle : remplace les variables par le point de départ. Tu dois retrouver exactement la valeur de la fonction.");

apres("r11");
calc("r11b", XY4("ex. 11, n° 4 et 5, fonctions complètes"), "lin par", 9,
 `Déterminer la fonction approximation linéaire complète.`,
 [["4) $f(x ; s) = ln(2^x + 3^s)$ en $(1 ; 2)$", [["f_lin =", "2ln(2)/11*x+9ln(3)/11*s+ln(11)-2ln(2)/11-18ln(3)/11"]], `Valeur : $ln(2 + 9) = ln(11)$. $(∂f)/(∂x) = (2^x ln(2))/(2^x + 3^s) = (2 ln(2))/11$ et $(∂f)/(∂s) = (3^s ln(3))/(2^x + 3^s) = (9 ln(3))/11$. $$f_(lin) = ln(11) + (2 ln(2))/11 (x - 1) + (9 ln(3))/11 (s - 2)$$`],
  ["5) $f(x ; y ; z) = x^3 2^y log_3(z)$ en $(1 ; 2 ; 3)$", [["f_lin =", "12x+4ln(2)*y+4/(3ln(3))*z-8-8ln(2)-4/ln(3)"]], `Valeur : $1*4*1 = 4$. Dérivées : $3x^2 2^y log_3(z) = 12$ ; $x^3 2^y ln(2) log_3(z) = 4 ln(2)$ ; $x^3 2^y*1/(z ln(3)) = 4/(3 ln(3))$. Termes constants : $4 - 12 - 8 ln(2) - 4/(ln(3))$.`]],
 "Le terme constant est l’endroit où l’on perd des points : écris d’abord la forme avec les écarts, développe ensuite.");
