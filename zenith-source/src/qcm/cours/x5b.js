/* ===== MATHÉMATIQUES, CHAPITRE 5 (suite) : équations des tangentes, plans tangents et différentielles générales ===== */
suite("x5");

apres("r2");
calc("r2b", XY5("ex. 2 b et 3 b"), "dif", 4,
 `Donner l’expression de la différentielle générale.`,
 [["$f(x) = x e^x$", [["dx :", "e^x+x*e^x"]], `Produit : $f'(x) = 1*e^x + x e^x$, donc $df = (e^x + x e^x) dx$.`],
  ["$f(x_1 ; x_2) = x_1 x_2 + x_1^2 x_2^2$", [["dx₁ :", "x2+2x1*x2^2"], ["dx₂ :", "x1+2x1^2*x2"]], `$df = (x_2 + 2x_1 x_2^2) dx_1 + (x_1 + 2x_1^2 x_2) dx_2$. En $(1 ; 2)$ : $10 dx_1 + 5 dx_2$.`]],
 "Différentielle <b>générale</b> : on garde les lettres. Différentielle <b>en un point</b> : on remplace.");

apres("s7");
calc("s5b", XT5("ex. 5 a et b, 6 a et 8 a, droites tangentes"), "tan evd", 11,
 `Écris chaque tangente sous la forme $a x + b y + c = 0$, où $a$ et $b$ sont les valeurs de $(∂E)/(∂x)$ et de $(∂E)/(∂y)$ au point donné.`,
 [["Ex. 5 : $x y^2 - 2^(x y) - 1 = 0$ en $(1 ; 3)$. L’équation définit-elle localement $y$ en fonction de $x$ ? Tangente ?", [["Localement ?", OUI], ["a", "9-24ln(2)"], ["b", "6-8ln(2)"], ["c", "-27+48ln(2)"]], `<p>$(∂E)/(∂y) = 6 - 8 ln(2) ≈ 0,45 != 0$ : oui.</p><p>$(9 - 24 ln(2))(x - 1) + (6 - 8 ln(2))(y - 3) = 0$. Constante : $-9 + 24 ln(2) - 18 + 24 ln(2) = -27 + 48 ln(2)$.</p>`],
  ["Ex. 6 : $y^2 3^x - y/x = 10$ en $(1 ; 2)$", [["a", "12ln(3)+2"], ["b", 11], ["c", "-12ln(3)-24"]], `$(12 ln(3) + 2)(x - 1) + 11(y - 2) = 0$. Constante : $-12 ln(3) - 2 - 22$.`],
  ["Ex. 8 : $x^2 y^3 - x y e^(2y-2) = 6$ en $(3 ; 1)$", [["a", 5], ["b", 18], ["c", -33]], `$5(x - 3) + 18(y - 1) = 0$, soit $5x + 18y - 33 = 0$.`]],
 "La tangente et l’EVD ont les mêmes coefficients : remplace $dx$ par $x - x^\"*\"$ et $dy$ par $y - y^\"*\"$.");

apres("s9");
calc("s9b", XT5("ex. 9 a et b, ex. 10, plans tangents"), "tan evd", 8,
 `Trois variables : l’équation approchée est celle d’un <b>plan</b>.`,
 [["Ex. 9 : $e^(2y-2) x_1 - 2y^2 + 4x_1 x_2 = 7$ en $(1 ; 2 ; 1)$. L’équation définit-elle localement $y$ en fonction de $x_1$ et $x_2$ ? Exprime $y$ sur le plan tangent.", [["Localement ?", OUI], ["y =", "(9x1+4x2-15)/2"]], `<p>Coefficients de l’EVD : 9, 4 et − 2. Celui de $dy$ n’est pas nul : oui.</p><p>$9(x_1 - 1) + 4(x_2 - 2) - 2(y - 1) = 0$, soit $9x_1 + 4x_2 - 2y - 15 = 0$.</p>`],
  ["Ex. 10 : $e^(x_1 y) x_2 + 2x_1^2 x_2^3 - 3y^2 - 4x_1 x_2 - 1 = 0$ en $(2 ; 1 ; 0)$. Même question pour le plan tangent.", [["y =", "(25-4x1-17x2)/2"]], `<p>$(∂E)/(∂x_1) = y e^(x_1 y) x_2 + 4x_1 x_2^3 - 4x_2 = 0 + 8 - 4$ ; $(∂E)/(∂x_2) = e^(x_1 y) + 6x_1^2 x_2^2 - 4x_1 = 1 + 24 - 8$ ; $(∂E)/(∂y) = x_1 e^(x_1 y) x_2 - 6y = 2$.</p><p>$4(x_1 - 2) + 17(x_2 - 1) + 2y = 0$, soit $4x_1 + 17x_2 + 2y - 25 = 0$.</p>`]],
 "Contrôle immédiat : remplace $x_1$, $x_2$ et $y$ par le point donné, l’équation du plan doit donner 0.");

apres("r4");
calc("r4b", XY5("ex. 4 et 5, EVD et droites tangentes"), "tan evd", 11,
 `Écrire l’EVD au point donné, puis l’équation de la droite tangente sous la forme $y = …$`,
 [["Ex. 4 : $x^2 ln(y) + e^y + 2x^2 y^3 - x^3 y = e$ en $(2 ; 1)$. L’EVD est $-4 dx + (20 + e) dy = 0$. Permet-elle d’exprimer $dy$ en fonction de $dx$ ? Tangente ?", [["dy en fonction de dx ?", OUI], ["y =", "(4x+12+e)/(20+e)"]], `$20 + e != 0$ : oui. $-4(x - 2) + (20 + e)(y - 1) = 0$ donne $y = 4/(20+e) x + (12 + e)/(20 + e)$.`],
  ["Ex. 5 : $y 2^(x+y) = 2^(x y)$ en $(3 ; 2)$. Donne l’EVD <b>simplifiée par − 32</b>, puis la tangente.", [["Coefficient de dx", "2ln(2)"], ["Coefficient de dy", "4ln(2)-1"], ["y =", "(-2ln(2)*x+14ln(2)-2)/(4ln(2)-1)"]], `<p>EVD : $-64 ln(2) dx + (32 - 128 ln(2)) dy = 0$, donc $2 ln(2) dx + (4 ln(2) - 1) dy = 0$.</p><p>$2 ln(2)(x - 3) + (4 ln(2) - 1)(y - 2) = 0$. Constante de $y$ : $2 + (6 ln(2))/(4 ln(2) - 1) = (14 ln(2) - 2)/(4 ln(2) - 1)$.</p>`]],
 "Simplifie l’EVD <b>avant</b> d’écrire la tangente : les nombres restent petits.");

apres("r6");
calc("r6b", XY5("ex. 6, 7 et 8, EVD et droites tangentes"), "tan evd", 14,
 `EVD, puis équation de la droite tangente sous la forme $y = …$`,
 [["Ex. 6 : $log_2(2x^3 + y/x^2) = 5$ en $(2 ; 64)$. L’EVD s’écrit $k dx + dy = 0$.", [["k", 32], ["y =", "-32x+128"]], `$2x^3 + y/x^2 = 2^5 = 32$, donc $y = 32x^2 - 2x^5$ et $y'(2) = -32$ : $dy = -32 dx$. Tangente : $y = 64 - 32(x - 2)$.`],
  ["Ex. 7 : $(y 2^(x y))/x^2 - x^2/y = 24$ en $(4 ; 2)$. Donne l’EVD <b>simplifiée par 4</b>, puis la tangente.", [["Coefficient de dx", "16ln(2)-5"], ["Coefficient de dy", "32ln(2)+5"], ["y =", "((5-16ln(2))*x+128ln(2)-10)/(32ln(2)+5)"]], `$(16 ln(2) - 5) dx + (32 ln(2) + 5) dy = 0$. Tangente : $(16 ln(2) - 5)(x - 4) + (32 ln(2) + 5)(y - 2) = 0$. Constante : $64 ln(2) - 20 + 64 ln(2) + 10 = 128 ln(2) - 10$.`],
  ["Ex. 8 : $y^3 2^x - x/y = 2$ en $(2 ; 1)$", [["Coefficient de dx", "4ln(2)-1"], ["Coefficient de dy", 14], ["y =", "((1-4ln(2))*x+8ln(2)+12)/14"]], `$(4 ln(2) - 1) dx + 14 dy = 0$. Tangente : $(4 ln(2) - 1)(x - 2) + 14(y - 1) = 0$. Constante : $8 ln(2) - 2 + 14 = 8 ln(2) + 12$.`]],
 "Trois étapes, toujours les mêmes : les deux dérivées partielles au point, l’EVD, puis on remplace $dx$ et $dy$ par les écarts.");

apres("r9");
calc("r9b", XY5("ex. 9 a et b, EVD et plan tangent"), "tan evd", 8,
 `Soit $x_1^2 x_2 ln(y) - sqrt(x_1) y + y = 2$, au voisinage de la solution $(1 ; 2 ; e)$.`,
 [["Coefficients de l’EVD ?", [["dx₁", "4-e/2"], ["dx₂", 1], ["dy", "2/e"]], `$2x_1 x_2 ln(y) - y/(2sqrt(x_1)) = 4 - e/2$ ; $x_1^2 ln(y) = 1$ ; $(x_1^2 x_2)/y - sqrt(x_1) + 1 = 2/e$. Le coefficient de $dy$ n’est pas nul : l’EVD donne $dy$ en fonction de $dx_1$ et $dx_2$.`],
  ["Équation du plan tangent, sous la forme $y = …$ ? (Tape x1 et x2.)", [["y =", "(e^2-8e)/4*x1-e/2*x2+4e-e^2/4"]], `$(4 - e/2)(x_1 - 1) + (x_2 - 2) + 2/e (y - e) = 0$. On isole $y$ en multipliant par $e/2$ :$$y = (e^2 - 8e)/4 x_1 - e/2 x_2 + 4e - e^2/4$$<p>Contrôle en $(1 ; 2)$ : $-2e + e^2/4 - e + 4e - e^2/4 = e$.</p>`]],
 "Les coefficients de $x_1$ et $x_2$ dans le plan tangent sont les dérivées partielles de la fonction locale $y = F(x_1 ; x_2)$.");
