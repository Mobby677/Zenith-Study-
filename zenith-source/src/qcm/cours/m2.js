/* ===== MICRO, CHAPITRE 2 ===== (identifiants d’origine conservés pour reprendre une ancienne sauvegarde) */
chapter({ id:"m2", course:"micro", n:"2", t:"Comprendre le fonctionnement des marchés",
  themes:{ dem:"Demande", off:"Offre", equ:"Équilibre et chocs", ela:"Élasticités", rt:"Recette totale", ant:"Anticipations et temps" },
  prof:{
    intro:"L’écart est énorme : le chapitre 2 peut ne valoir que quelques QCM ou devenir la grosse application. Prépare l’application en premier, c’est là que se jouent les points. Et ses outils (fonctions, équilibre, élasticités) resservent au chapitre 3, avec les taxes et les prix plafonds.",
    base:"Base : examens de janvier 2026 et août 2025, plus les annales reprises dans ton syllabus (1997 à 2011). Rien entre 2011 et 2025 dans tes documents : c’est une tendance, pas une prédiction.",
    absent:"Surplus du consommateur et du producteur, méthode des arcs, élasticité-prix de l’offre calculée en un point, règle du côté court. Rien ne dit qu’ils tomberont, mais ils sont au programme : les questions Type Prof les couvrent." } });
(() => {
/* ===== BANQUE DE QUESTIONS =====
   src : A = annale datée, S = syllabus de TP (non daté), P = Type Prof (inédit)
   type : qcm | calc (réponses numériques) | open (question ouverte, auto-évaluation) */
const THEMES = {
  dem: "Demande", off: "Offre", equ: "Équilibre et chocs",
  ela: "Élasticités", rt: "Recette totale", ant: "Anticipations et temps"
};

const Q = [];

/* ---------- ANNALES RÉCENTES ---------- */
Q.push(
{ id:"a26-12", src:"A", year:2026, session:"Janvier 2026", ref:"QCM 1.2", cor:"Corrigé officiel", themes:["dem","ant"], type:"qcm",
  q:`<p>Lequel des événements suivants ne va-t-il <b>pas nécessairement</b> provoquer de déplacement vers la droite de la demande de confiture que l’on met sur ses tartines au petit-déjeuner ?</p>`,
  opts:["Une augmentation du prix de la pâte à tartiner au chocolat, que l’on peut aussi mettre sur ses tartines au petit-déjeuner","Une augmentation du revenu des demandeurs de confiture","Une anticipation par les demandeurs d’une hausse (future) du prix de la confiture","Une publicité efficace en faveur de la consommation de confiture"],
  ans:1,
  sol:`<p>L’énoncé ne dit pas si la confiture est un bien normal ou inférieur. Tout est là.</p><ul><li>Bien normal : revenu ↑ → demande ↑ (vers la droite).</li><li>Bien inférieur : revenu ↑ → demande ↓ (vers la gauche).</li></ul><p>Le déplacement vers la droite n’est donc pas certain : c’est la réponse.</p>`,
  why:["Déplacement certain. La pâte à tartiner est un substitut (l’une OU l’autre) : son prix monte, on se reporte sur la confiture, D → droite.","Bonne réponse : l’effet dépend du type de bien, que l’énoncé ne précise pas.","Déplacement certain. Si l’on s’attend à payer plus cher demain, on achète davantage aujourd’hui : D → droite.","Déplacement certain. La publicité efficace agit sur les goûts : D → droite."],
  reflex:"« Revenu » sans la mention « bien normal » ou « bien inférieur » : l’effet sur la demande est indéterminé." },

{ id:"a26-13", src:"A", year:2026, session:"Janvier 2026", ref:"QCM 1.3", cor:"Corrigé officiel", themes:["ela","rt"], type:"qcm",
  q:`<p>La dépense totale d’un consommateur pour un bien est de 100 € lorsque le prix de ce bien est de 10 €, et l’élasticité-prix de sa demande est alors de 2 en valeur absolue.</p><p>Laquelle des propositions suivantes est-elle <b>incorrecte</b> ?</p>`,
  opts:["Si le prix ne varie pas, sa dépense totale sera de 100 €","Quel que soit le prix, sa dépense totale ne peut pas dépasser 100 €","Si le prix varie de + 10 %, sa dépense totale sera inférieure à 100 €","Si le prix varie de + 10 %, sa quantité demandée sera inférieure à 10 biens"],
  ans:1,
  sol:`<ol><li>Quantité de départ : Q = DT / P = 100 / 10 = <b>10 biens</b>.</li><li>|ε| = 2 &gt; 1 : la demande est élastique, donc P et DT varient en sens contraire.</li><li>P + 10 % (11 €) → Q − 20 % (8 biens) → DT = 11 × 8 = <b>88 €</b>.</li><li>P − 10 % (9 €) → Q + 20 % (12 biens) → DT = 9 × 12 = <b>108 €</b> &gt; 100 €.</li></ol><p>La dépense peut donc dépasser 100 € : il suffit de baisser le prix.</p>`,
  why:["Proposition correcte : sans changement de prix, rien ne bouge, DT = 10 × 10 = 100 €.","C’est l’incorrecte : avec P = 9 €, DT = 108 €.","Proposition correcte : DT passe à 88 €.","Proposition correcte : Q passe de 10 à 8 biens."],
  reflex:"Demande élastique : prix et dépense totale vont en sens contraire. Et on relit toujours la consigne : ici on cherche la proposition fausse." },

{ id:"a26-14", src:"A", year:2026, session:"Janvier 2026", ref:"QCM 1.4", cor:"Corrigé officiel", themes:["ela","off"], type:"qcm",
  q:`<p>En valeur absolue,</p><ul><li>l’élasticité prix (directe) de l’offre de (voitures) berlines par un producteur par rapport au prix de ses berlines est de 3 ;</li><li>sa quantité offerte de berlines varie de 20 % si les coûts de production de ses berlines varient de 10 % ;</li><li>l’élasticité de son offre de berlines à la profitabilité qu’il réalise sur les (voitures) SUV qu’il peut produire à la place des berlines est de 1.</li></ul><p>Si le prix de ses berlines, les coûts de production de ses berlines et sa profitabilité réalisée sur les SUV varient tous de − 10 %, de combien va varier sa quantité offerte de berlines ?</p>`,
  opts:["+ 40 %","+ 20 %","0 %","− 60 %"],
  ans:2,
  sol:`<p>On remet d’abord les signes, puis on additionne les effets.</p><table><tr><th>Variable (− 10 %)</th><th>Signe de l’élasticité</th><th>Effet sur Qo</th></tr><tr><td>Prix des berlines</td><td>+ 3 (loi de l’offre)</td><td>3 × (−10) = <b>− 30 %</b></td></tr><tr><td>Coûts de production</td><td>− 2 (coût ↑ → offre ↓)</td><td>−2 × (−10) = <b>+ 20 %</b></td></tr><tr><td>Profitabilité des SUV</td><td>− 1 (substitut de production)</td><td>−1 × (−10) = <b>+ 10 %</b></td></tr></table><p>Total : − 30 + 20 + 10 = <b>0 %</b>.</p>`,
  why:["Ce résultat ne sort que si on se trompe sur plusieurs signes à la fois.","C’est l’effet des seuls coûts, sans les deux autres.","Bonne réponse : les trois effets se compensent exactement.","C’est ce qu’on trouve en comptant les trois effets comme négatifs (− 30 − 20 − 10)."],
  reflex:"« En valeur absolue » = c’est à toi de mettre le signe. Un tableau à trois colonnes (variation, signe, effet), puis la somme." },

{ id:"a25-11", src:"A", year:2025, session:"Août 2025", ref:"QCM 1.1", cor:"Correctif fourni", themes:["ant","dem"], type:"qcm",
  q:`<p>La quantité demandée d’électricité, énergie renouvelable produite à partir de capteurs solaires, s’est modifiée suite à la hausse du prix de l’essence, énergie fossile issue de la transformation de matières organiques. L’électricité peut permettre de faire rouler des voitures à la place de l’essence. Un nouveau prix d’équilibre a donc été constaté sur le marché de l’électricité.</p><p>Si offreurs et demandeurs ont des anticipations <b>stabilisatrices</b>, comment va évoluer le prix d’équilibre sur le marché de l’électricité ?</p>`,
  opts:["La hausse de prix constatée ne va pas se poursuivre","La hausse de prix constatée va se poursuivre","La baisse de prix constatée va se poursuivre","La baisse de prix constatée ne va pas se poursuivre"],
  ans:0,
  sol:`<ol><li>Électricité « à la place de » l’essence : ce sont des <b>substituts</b>.</li><li>Prix de l’essence ↑ → demande d’électricité ↑ (droite) → prix de l’électricité ↑. Il y a donc eu une <b>hausse</b>.</li><li>Anticipations stabilisatrices : les agents pensent que la hausse est temporaire, donc que le prix va redescendre.</li><li>Les acheteurs attendent (D → gauche), les vendeurs écoulent maintenant (O → droite) : le prix redescend vers son niveau de départ.</li></ol>`,
  why:["Bonne réponse : choc de hausse, puis retour en arrière.","Ce serait le cas d’anticipations déstabilisatrices, qui amplifient le mouvement.","Double erreur : le prix a monté (substituts), et « se poursuivre » décrit le cas déstabilisateur.","Le mécanisme est bon mais le sens du choc est faux : le prix a monté, pas baissé."],
  reflex:"Deux étapes : 1) sens du choc initial, 2) stabilisatrice = le mouvement s’arrête, déstabilisatrice = il continue." },

{ id:"a25-app", src:"A", year:2025, session:"Août 2025", ref:"Application, 6 points", cor:"Correctif fourni ; la correction du 3.3 y est reconstituée (page absente), je l’ai recalculée", themes:["equ","ela","dem","off"], type:"calc", minutes:20,
  q:`<p>Spécialisé dans la vente de mangas, vous ne vendez que les albums de mangas de la collection « Spy x Family ». Vous constatez que le prix doit être inférieur à 10 € pour que la quantité demandée de vos mangas soit positive. À partir de ce prix de 10 € (où la quantité demandée est donc encore nulle), la quantité demandée se modifie, en valeur absolue, de 40 mangas à chaque fois que le prix des mangas diminue d’un euro. Vous constatez aussi un surplus de 120 mangas lorsque le prix est de 9 €. Enfin, la pente de votre (droite d’) offre de mangas est constante en fonction du prix, et vaut 20 en valeur absolue.</p>`,
  parts:[
   { q:`<b>3.1.</b> Calculez les fonctions de demande et d’offre, puis le prix et la quantité d’équilibre. Représentez graphiquement la situation et l’équilibre « E ».`,
     f:[["Qd : intercept",400],["Qd : pente (avec signe)",-40],["Qo : intercept (avec signe)",-20],["Qo : pente",20],["P* (€)",7],["Q* (mangas)",120]],
     sol:`<p><b>Demande.</b> Pente négative : b = − 40. Qd = 0 en P = 10 : 0 = a − 40 × 10 → a = 400. <b>Qd = 400 − 40P</b>.</p><p><b>Offre.</b> En P = 9 : Qd = 400 − 360 = 40. Surplus = Qo − Qd = 120 → Qo = 160. Pente + 20 : 160 = c + 20 × 9 → c = − 20. <b>Qo = − 20 + 20P</b>.</p><p><b>Équilibre.</b> 400 − 40P = − 20 + 20P → 420 = 60P → <b>P* = 7 €</b> ; Q* = 400 − 280 = <b>120 mangas</b>.</p>` },
   { q:`<b>3.2.</b> Vous supposez être à l’équilibre « E ». En raison de coûts énergétiques accrus, les cinémas de la région doivent augmenter de 50 % le prix d’entrée. L’élasticité croisée de la quantité demandée de mangas au prix d’un film vaut 1 en valeur absolue au point « E », et les consommateurs occupent leur temps libre en allant au cinéma ou en lisant des mangas. La demande se déplace parallèlement. Déterminez les nouvelles fonctions, puis le nouvel équilibre « E’ ».`,
     f:[["Qd’ : intercept",460],["Qd’ : pente (avec signe)",-40],["P*’ (€)",8],["Q*’ (mangas)",140]],
     sol:`<p>« Au cinéma <b>ou</b> en lisant » : substituts, donc élasticité croisée <b>+ 1</b>.</p><p>ΔQd = + 1 × 50 % = + 50 %, appliqué à Q au point E : 50 % × 120 = <b>+ 60</b>.</p><p>Déplacement parallèle : la pente reste − 40, l’intercept devient 400 + 60. <b>Qd’ = 460 − 40P</b>. L’offre ne change pas.</p><p>460 − 40P = − 20 + 20P → 480 = 60P → <b>P*’ = 8 €</b> ; Q*’ = 460 − 320 = <b>140</b>.</p>` },
   { q:`<b>3.3.</b> Vous supposez être à l’équilibre « E’ ». Le prix du papier dont vous vous servez pour imprimer vos mangas passe de 40 € à 70 € la tonne. La pente de la relation entre votre quantité offerte et le prix par tonne de papier est constante et vaut 2 en valeur absolue. Déterminez les nouvelles fonctions, puis le nouvel équilibre « E’’ ».`,
     f:[["Qo’ : intercept (avec signe)",-80],["Qo’ : pente",20],["P*’’ (€)",9],["Q*’’ (mangas)",100]],
     sol:`<p>Le papier est un coût : la relation est négative, pente = <b>− 2</b>.</p><p>Attention, une <b>pente</b> multiplie des euros, pas des pourcents : ΔQo = − 2 × (70 − 40) = <b>− 60</b>, à chaque prix.</p><p><b>Qo’ = − 80 + 20P</b>. La demande reste Qd’ = 460 − 40P.</p><p>460 − 40P = − 80 + 20P → 540 = 60P → <b>P*’’ = 9 €</b> ; Q*’’ = 460 − 360 = <b>100</b>.</p>` }],
  graph:{xmax:480,ymax:13,xs:100,ys:2,curves:[{a:400,b:-40,k:"D",l:"D"},{a:460,b:-40,k:"D2",l:"D’"},{a:-20,b:20,k:"O",l:"O"},{a:-80,b:20,k:"O2",l:"O’"}],pts:[[120,7,"E"],[140,8,"E’"],[100,9,"E’’"]]},
  reflex:"L’application type en trois temps : fonctions, choc de demande par une élasticité (en %, au point E), choc d’offre par une pente (en unités, à chaque prix)." }
);

/* ---------- ANNALES DU SYLLABUS ---------- */
Q.push(
{ id:"a10-app", src:"A", year:2010, session:"Novembre 2010", ref:"Application", cor:"Corrigé officiel du TP", themes:["equ","ela","dem","off"], type:"calc", minutes:20,
  q:`<p>En tant que chocolatier, vous avez mis au point des chocolats en forme de sorcières, <b>biens normaux</b>, que vous vendez par boîtes d’1 kg pour la période d’Halloween. Au prix de 6 € la boîte, vous avez produit 180 boîtes de chocolat et constaté qu’à ce prix, 50 boîtes n’avaient pas été vendues. Suite à une étude de marché, vous avez également pu constater qu’au prix de 10 €, vos clients ne souhaitaient acheter que 50 boîtes de chocolats. Vous savez aussi que la demande est à pente constante par rapport au prix. La pente de votre droite d’offre de boîtes de chocolats, en fonction du prix des boîtes exprimé en €, vaut 30 en valeur absolue.</p>`,
  parts:[
   { q:`<b>a)</b> Représentez graphiquement votre situation actuelle. Déterminez les fonctions d’offre et de demande, puis le prix et la quantité d’équilibre « E ».`,
     f:[["Qd : intercept",250],["Qd : pente (avec signe)",-20],["Qo : intercept",0],["Qo : pente",30],["P* (€)",5],["Q* (boîtes)",150]],
     sol:`<p><b>Demande.</b> À 6 € : 180 − 50 invendues = 130 boîtes demandées. À 10 € : 50 boîtes. Pente = (130 − 50)/(6 − 10) = <b>− 20</b>. Puis 50 = a − 20 × 10 → a = 250. <b>Qd = 250 − 20P</b>.</p><p><b>Offre.</b> 180 = c + 30 × 6 → c = 0. <b>Qo = 30P</b>.</p><p>250 − 20P = 30P → <b>P* = 5 €</b>, <b>Q* = 150</b>.</p>` },
   { q:`<b>b)</b> Vous supposez être à l’équilibre « E ». Le revenu des consommateurs a augmenté de 10 %. L’élasticité de la quantité demandée par rapport au revenu est de 3,33 en valeur absolue au point « E » et la demande se déplace parallèlement. Déterminez la nouvelle fonction de demande et le nouvel équilibre « E’ ».`,
     f:[["Qd’ : intercept",300],["Qd’ : pente (avec signe)",-20],["P*’ (€)",6],["Q*’ (boîtes)",180]],
     sol:`<p>Bien normal : élasticité-revenu <b>+ 3,33</b>. ΔQd = 3,33 × 10 % = + 33,3 %, soit 33,3 % de 150 = <b>+ 50</b> (uniquement au point E).</p><p>En P = 5 : Qd’ = 200. Même pente : 200 = a’ − 20 × 5 → a’ = 300. <b>Qd’ = 300 − 20P</b>.</p><p>300 − 20P = 30P → <b>P*’ = 6 €</b>, <b>Q*’ = 180</b>.</p>` },
   { q:`<b>c)</b> Vous supposez être à l’équilibre « E’ ». Le prix des fèves de cacao utilisées dans la fabrication de vos chocolats est passé de 10 € à 60 € la tonne. La pente de la relation entre la quantité offerte et le prix des fèves en € est constante et vaut 2 en valeur absolue. Calculez les nouvelles fonctions et le nouvel équilibre « E’’ ».`,
     f:[["Qo’ : intercept (avec signe)",-100],["Qo’ : pente",30],["P*’’ (€)",8],["Q*’’ (boîtes)",140]],
     sol:`<p>Les fèves sont une ressource de production : pente <b>− 2</b>. ΔQo = − 2 × (60 − 10) = <b>− 100</b> à chaque prix.</p><p><b>Qo’ = − 100 + 30P</b>, et Qd’ = 300 − 20P.</p><p>300 − 20P = − 100 + 30P → 400 = 50P → <b>P*’’ = 8 €</b>, <b>Q*’’ = 140</b>.</p>` }],
  graph:{xmax:320,ymax:11,xs:50,ys:1,curves:[{a:250,b:-20,k:"D",l:"D"},{a:300,b:-20,k:"D2",l:"D’"},{a:0,b:30,k:"O",l:"O"},{a:-100,b:30,k:"O2",l:"O’"}],pts:[[150,5,"E"],[180,6,"E’"],[140,8,"E’’"]]},
  reflex:"« Invendus » = surplus : Qd = produit − invendus. Et deux points suffisent pour trouver une droite." },

{ id:"a08-app", src:"A", year:2008, session:"Janvier 2008", ref:"Application", cor:"Corrigé officiel du syllabus", themes:["rt","ela"], type:"calc", minutes:20,
  q:`<p>Vous organisez des concerts dans une salle pouvant contenir un maximum de 5.000 places (les milliers de places sont votre unité). La demande de tickets de concert par rapport au prix est isoélastique, de valeur unitaire. Lors du dernier concert, vous avez décidé de vendre vos places à un prix de 24 €. À ce prix, vous avez dû refuser l’entrée au concert pour 1.000 personnes.</p>`,
  parts:[
   { q:`<b>a)</b> Quelle recette totale avez-vous réalisée ?`, f:[["RT (€)",120000]],
     sol:`<p>Demande = 5.000 + 1.000 refusés = 6.000, mais la salle ne vend que 5.000 places : RT = 24 × 5.000 = <b>120.000 €</b>.</p>` },
   { q:`<b>b)</b> À combien auriez-vous dû vendre vos billets pour obtenir une recette totale maximale ?`, f:[["Prix (€)",28],["RT maximale (€)",140000]],
     sol:`<p>Pour passer de 6.000 à 5.000 places demandées : ΔQd = − 1/6. Élasticité unitaire : le prix doit monter de + 1/6. 24 × (1 + 1/6) = <b>28 €</b>.</p><p>RT = 28 × 5.000 = <b>140.000 €</b>. En dessous, la salle est pleine mais trop bon marché ; au-dessus, la recette baisse : 33,6 × 4.000 = 134.400 €, 42 × 3.000 = 126.000 €.</p><p class="note">Avec l’élasticité-point du cours, on repart à chaque étape de la valeur précédente : − 1/5 de Qd → + 1/5 de P, etc. C’est pour cela que P × Qd n’est pas parfaitement constant.</p>` },
   { q:`<b>c)</b> Vous fixez ce prix pour le concert suivant. Mais avant, le prix des DVD a augmenté de 50 %. L’élasticité croisée de la quantité demandée de concerts au prix des DVD est constante et vaut 0,5 en valeur absolue. De combien sera votre recette totale ?`, f:[["RT’ (€)",140000]],
     sol:`<p>DVD et concert : substituts, élasticité + 0,5 → Qd + 25 % : 5.000 → 6.250. Mais la salle est limitée à 5.000 places : RT = 28 × 5.000 = <b>140.000 €</b>, inchangée.</p>` },
   { q:`<b>d)</b> Suite à la hausse du prix des DVD, quel prix auriez-vous dû demander pour maximiser votre recette totale ? De combien aurait-elle été ?`, f:[["Prix (€)",33.6],["RT’ maximale (€)",168000]],
     sol:`<p>On cherche le prix où la nouvelle demande vaut exactement 5.000. À 33,6 €, l’ancienne demande était de 4.000, la nouvelle de 4.000 × 1,25 = 5.000.</p><p>RT’ = 33,6 × 5.000 = <b>168.000 €</b>.</p><table><tr><th>P</th><th>Qd</th><th>Qd’</th><th>RT</th><th>RT’</th></tr><tr><td>24</td><td>6.000</td><td>7.500</td><td>120.000</td><td>120.000</td></tr><tr><td>28</td><td>5.000</td><td>6.250</td><td><b>140.000</b></td><td>140.000</td></tr><tr><td>33,6</td><td>4.000</td><td>5.000</td><td>134.400</td><td><b>168.000</b></td></tr><tr><td>42</td><td>3.000</td><td>3.750</td><td>126.000</td><td>157.500</td></tr><tr><td>56</td><td>2.000</td><td>2.500</td><td>112.000</td><td>140.000</td></tr><tr><td>84</td><td>1.000</td><td>1.250</td><td>84.000</td><td>105.000</td></tr></table>` }],
  reflex:"Capacité limitée : on ne vend jamais plus que la capacité. La recette maximale se trouve au prix où la demande vaut juste la capacité." },

{ id:"a07-app", src:"A", year:2007, session:"Janvier 2007", ref:"Application", cor:"Corrigé officiel du syllabus", themes:["equ","ela","dem","off"], type:"calc", minutes:20,
  q:`<p>Sur le marché des dindes de Noël, le prix est actuellement de 8 € le kilo. Si le prix des dindes était nul, la quantité demandée serait de 10 tonnes de dindes (les tonnes étant vos unités). La pente de la droite de demande de dindes en fonction du prix est constante et vaut 1 en valeur absolue, les quantités étant ici exprimées en tonnes et les prix en milliers d’euros. Au prix en vigueur, le marché est actuellement en situation d’offre excédentaire de 2 tonnes de dindes. L’offre est parfaitement inélastique au prix.</p>`,
  parts:[
   { q:`<b>a)</b> Représentez graphiquement la situation actuelle. Sans autre événement, à quel prix le marché va-t-il s’équilibrer ? Représentez l’équilibre par « E ».`,
     f:[["Qd : intercept",10],["Qd : pente (avec signe)",-1],["Qo (tonnes)",4],["P* (€/kg)",6]],
     sol:`<p>P = 0 → Qd = 10 ; pente − 1 : <b>Qd = 10 − P</b> (8 €/kg = 8 milliers d’€ la tonne, donc P = 8).</p><p>À P = 8 : Qd = 2. Offre excédentaire de 2 → Qo = 4. Offre parfaitement inélastique : <b>Qo = 4</b> à tout prix (droite verticale).</p><p>10 − P = 4 → <b>P* = 6 €</b>, Q* = 4.</p>` },
   { q:`<b>b)</b> Vous supposez être passé à l’équilibre « E ». Le prix du chapon, autre volaille dégustée à Noël, augmente de 4 à 6 € le kilo. L’élasticité croisée de la quantité demandée de dindes au prix du chapon est de 0,5 en valeur absolue au point « E » et la demande se déplace parallèlement. Quel est le nouveau prix d’équilibre « E’ » ?`,
     f:[["Qd’ : intercept",11],["P*’ (€/kg)",7],["Q*’ (tonnes)",4]],
     sol:`<p>Prix du chapon : (6 − 4)/4 = <b>+ 50 %</b>. Substituts : élasticité + 0,5 → Qd + 25 %, soit 25 % × 4 = <b>+ 1 tonne</b>.</p><p><b>Qd’ = 11 − P</b>. 11 − P = 4 → <b>P*’ = 7 €</b>. La quantité ne bouge pas : l’offre est verticale.</p>` },
   { q:`<b>c)</b> Apparaît ensuite une hausse de 100 % du prix des graines servant à nourrir les dindes, le prix des graines étant au départ de 0,5 € le kilo. La pente de la relation entre quantité offerte de dindes (en tonnes) et prix des graines (en euros) est constante et vaut 4 en valeur absolue. Que va valoir le nouveau prix d’équilibre « E’’ » ?`,
     f:[["Qo’ (tonnes)",2],["P*’’ (€/kg)",9],["Q*’’ (tonnes)",2]],
     sol:`<p>Le piège : on donne une variation en %, mais la pente se multiplie par des <b>euros</b>. 0,5 → 1 €, soit + 0,5 €.</p><p>ΔQo = − 4 × 0,5 = <b>− 2</b> → Qo’ = 2. 11 − P = 2 → <b>P*’’ = 9 €</b>, Q*’’ = 2 tonnes.</p>` }],
  graph:{xmax:12,ymax:12,xs:2,ys:2,curves:[{a:10,b:-1,k:"D",l:"D"},{a:11,b:-1,k:"D2",l:"D’"},{a:4,b:0,k:"O",l:"O"},{a:2,b:0,k:"O2",l:"O’"}],pts:[[4,6,"E"],[4,7,"E’"],[2,9,"E’’"]]},
  reflex:"Offre parfaitement inélastique = verticale : un choc de demande ne change que le prix." },

{ id:"a10-th", src:"A", year:2010, session:"Janvier 2010", ref:"Théorie", cor:"Pas de corrigé dans tes documents : réponse rédigée à partir du cours", themes:["off","ant","equ"], type:"open", minutes:25,
  q:`<p>Explicitez en détails les déterminants de l’offre.</p><p>Expliquez dans quelles conditions on assiste à un déplacement de la courbe d’offre et à un déplacement le long de la courbe d’offre. Donnez un exemple dans chacun des cas.</p><p>Supposez ensuite un choc négatif de l’offre. Expliquez comment le marché va s’adapter à ce choc à court terme et à long terme.</p>`,
  check:["Les 6 déterminants hors prix, avec leur sens","Prix du bien → mouvement le long de la courbe, avec un exemple","Autre déterminant → déplacement de la courbe, avec un exemple","Choc négatif : O vers la gauche, pénurie au prix initial, P ↑ et Q ↓","Court terme : ajustement surtout par le prix","Long terme : ajustement surtout par les quantités","Graphique avec axes, courbes et équilibres nommés"],
  sol:`<p><b>1. Déterminants de l’offre.</b> Outre le prix du bien lui-même :</p><ul><li>coûts de production (salaires, matières, énergie, technologie) : coûts ↑ → offre ↓ ;</li><li>profitabilité des produits substituts à la production (l’un ou l’autre) : ↑ → offre ↓ ;</li><li>profitabilité des produits complémentaires (l’un et l’autre) : ↑ → offre ↑ ;</li><li>chocs aléatoires (climat, conflits) ;</li><li>anticipations de prix des offreurs : hausse attendue → offre d’aujourd’hui ↓ ;</li><li>nombre d’offreurs : ↑ → offre ↑.</li></ul><p><b>2. Le long ou déplacement ?</b> Si le <b>prix du bien</b> change, on se déplace le long de la courbe : le prix du blé monte, les agriculteurs offrent plus de blé. Si un <b>autre déterminant</b> change, toute la courbe se déplace : le prix des engrais monte, l’offre de blé se déplace vers la gauche.</p><p><b>3. Choc négatif d’offre.</b> O → gauche. Au prix initial, Qd &gt; Qo : pénurie. Le prix monte, Qd recule le long de la demande, Qo remonte le long de la nouvelle offre, jusqu’au nouvel équilibre : <b>P ↑, Q ↓</b>.</p><ul><li><b>Court terme</b> : acheteurs et vendeurs ont peu de solutions de rechange, les courbes sont peu élastiques. L’ajustement passe surtout par le <b>prix</b>, qui monte fort.</li><li><b>Long terme</b> : les acheteurs trouvent des substituts, les producteurs s’adaptent. Les courbes deviennent plus élastiques : l’ajustement passe surtout par les <b>quantités</b>, et la hausse de prix se résorbe en partie.</li></ul>`,
  graph:{schema:true,xmax:10,ymax:10,curves:[{a:12,b:-1,k:"D",l:"D"},{a:2,b:1,k:"O",l:"O"},{a:-2,b:1,k:"O2",l:"O’"}],pts:[[7,5,"E"],[5,7,"E’"]]},
  reflex:"Prix du bien → le long. Tout le reste → déplacement. Court terme = prix, long terme = quantités." },

{ id:"a01-th1", src:"A", year:2001, session:"Octobre 2001", ref:"Théorie (1)", cor:"Pas de corrigé dans tes documents : réponse rédigée à partir du cours", themes:["equ","off"], type:"open", minutes:15,
  q:`<p>Représentez graphiquement, en l’explicitant, le fonctionnement d’un marché.</p><p>Comment l’équilibre de ce marché va-t-il évoluer si le coût d’un facteur de production diminue ?</p>`,
  check:["Axes : P en ordonnée, Q en abscisse","Loi de la demande et loi de l’offre justifiées","Équilibre : Qd = Qo","Au-dessus de P* : surplus, P ↓","En dessous de P* : pénurie, P ↑","Coût ↓ → O vers la droite, surplus au prix initial","Nouvel équilibre : P ↓, Q ↑"],
  sol:`<p><b>Fonctionnement.</b> La demande est décroissante (effets revenu et substitution), l’offre croissante (produire devient plus profitable quand le prix monte). Elles se croisent à l’équilibre, seul prix où Qd = Qo.</p><ul><li>P &gt; P* : Qo &gt; Qd, <b>surplus</b> → les vendeurs baissent leur prix, Qd ↑ et Qo ↓ jusqu’à l’équilibre.</li><li>P &lt; P* : Qd &gt; Qo, <b>pénurie</b> → le prix monte, Qd ↓ et Qo ↑ jusqu’à l’équilibre.</li></ul><p><b>Baisse du coût d’un facteur.</b> Produire devient plus profitable à chaque prix : choc positif d’offre, O → droite. Au prix initial apparaît un surplus, le prix baisse, on descend le long de la demande. Nouvel équilibre : <b>P ↓ et Q ↑</b>.</p>`,
  graph:{schema:true,xmax:10,ymax:10,curves:[{a:11,b:-1,k:"D",l:"D"},{a:-1,b:1,k:"O",l:"O"},{a:3,b:1,k:"O2",l:"O’"}],pts:[[5,6,"E"],[7,4,"E’"]]},
  reflex:"Pour tout choc, la même chaîne : quelle courbe, quel sens, surplus ou pénurie au prix initial, mouvement du prix, nouvel équilibre." },

{ id:"a01-th2", src:"A", year:2001, session:"Octobre 2001", ref:"Théorie (2)", cor:"Pas de corrigé dans tes documents : réponse rédigée à partir du cours", themes:["dem"], type:"open", minutes:10,
  q:`<p>Représentez graphiquement l’effet d’une augmentation du prix d’un bien normal sur la relation qui existe entre quantité demandée et revenu de ce bien.</p>`,
  check:["Les axes sont le revenu et Qd, pas le prix et Qd","Bien normal : droite croissante","Le prix est ici une « autre variable » : la droite se déplace","Déplacement vers le bas : Qd plus faible à chaque revenu"],
  sol:`<p>On n’est plus dans le plan (Q, P). Les axes sont le <b>revenu</b> en abscisse et la <b>quantité demandée</b> en ordonnée.</p><ul><li>Bien normal : Qd augmente avec le revenu, la droite est <b>croissante</b>.</li><li>Le prix du bien ne figure pas sur les axes : quand il monte, c’est toute la droite qui se déplace. À revenu donné, on achète moins : déplacement vers le <b>bas</b>.</li></ul>`,
  graph:{schema:true,xl:"Revenu",yl:"Qd",xmax:10,ymax:10,curves:[{a:-3,b:1.2,k:"D",l:"P initial"},{a:0.6,b:1.2,k:"D2",l:"P plus élevé"}],pts:[[6,7.5,"A"],[6,4.5,"B"]]},
  reflex:"Une variable sur un axe : mouvement le long. Une variable absente des axes : déplacement de la courbe." },

{ id:"a11-th", src:"A", year:2011, session:"Novembre 2011", ref:"Théorie", cor:"Pas de corrigé dans tes documents : réponse rédigée à partir du cours", themes:["ant","equ"], type:"open", minutes:20,
  q:`<p>Selon la façon dont un choc est perçu par les agents économiques, les anticipations peuvent être stabilisatrices ou déstabilisatrices.</p><p>Expliquez cette affirmation, en distinguant les 2 cas possibles et en supposant au départ un choc négatif d’offre. Illustrez vos propos par les graphiques appropriés.</p>`,
  check:["Choc négatif d’offre : O vers la gauche, P ↑ et Q ↓","Stabilisatrice : choc perçu comme temporaire, baisse du prix attendue","Alors D vers la gauche et O vers la droite, le prix redescend","Déstabilisatrice : hausse perçue comme durable, nouvelle hausse attendue","Alors D vers la droite et O encore vers la gauche, le prix monte encore","Quantité finale indéterminée dans les deux cas","Deux graphiques distincts"],
  sol:`<p><b>Point de départ.</b> Choc négatif d’offre : O₁ → O₂ (gauche). Le prix monte, la quantité baisse.</p><p><b>Cas 1, anticipations stabilisatrices.</b> Les agents jugent la hausse temporaire et attendent un prix plus bas demain. Les acheteurs reportent leurs achats (D → gauche), les vendeurs écoulent leurs stocks aujourd’hui (O → droite). Le prix <b>redescend</b> : la hausse est atténuée.</p><p><b>Cas 2, anticipations déstabilisatrices.</b> Les agents pensent que la hausse va continuer. Les acheteurs achètent tout de suite (D → droite), les vendeurs retiennent leurs stocks (O → gauche). Le prix <b>monte encore</b> : la hausse est accentuée. L’anticipation se réalise d’elle-même.</p><p>Dans les deux cas, D et O bougent en sens contraire : l’effet sur le <b>prix</b> est certain, l’effet sur la <b>quantité</b> dépend de l’ampleur des déplacements.</p>`,
  graphs:[
   {t:"Stabilisatrices",schema:true,xmax:10,ymax:10,curves:[{a:12,b:-1,k:"D",l:"D₁"},{a:10.4,b:-1,k:"D2",l:"D₂"},{a:-2,b:1,k:"O",l:"O₂"},{a:-0.4,b:1,k:"O2",l:"O₃"}],pts:[[5,7,"A"],[5,5.4,"B"]]},
   {t:"Déstabilisatrices",schema:true,xmax:10,ymax:10,curves:[{a:12,b:-1,k:"D",l:"D₁"},{a:13.6,b:-1,k:"D2",l:"D₂"},{a:-2,b:1,k:"O",l:"O₂"},{a:-3.6,b:1,k:"O2",l:"O₃"}],pts:[[5,7,"A"],[5,8.6,"B"]]}],
  reflex:"Stabilisatrice = « ça va passer » : le prix revient. Déstabilisatrice = « ça va continuer » : le prix s’emballe." },

{ id:"a07-th", src:"A", year:2007, session:"Novembre 2007", ref:"Théorie", cor:"Pas de corrigé dans tes documents : réponse rédigée à partir du cours", themes:["rt","ela"], type:"open", minutes:20,
  q:`<p>« Pour maximiser sa recette totale, le producteur doit vendre à un prix auquel la demande de biens qui lui est adressée est à élasticité unitaire ».</p><p>Développez en détails cette affirmation.</p>`,
  check:["RT = P × Q et définition de l’élasticité-prix","Deux effets opposés d’une hausse de prix","|ε| > 1 : baisser le prix augmente RT","|ε| < 1 : augmenter le prix augmente RT","|ε| = 1 : RT au maximum","L’élasticité varie le long d’une droite de demande","Exemple chiffré ou graphique","Nuance : recette maximale n’est pas profit maximal"],
  sol:`<p><b>Rappel.</b> RT = P × Q et ε = ΔQd % / ΔP %. Une hausse de prix a deux effets contraires : on gagne plus par unité, mais on vend moins d’unités. L’élasticité dit lequel l’emporte.</p><ul><li><b>|ε| &gt; 1</b> (haut de la droite) : la quantité réagit plus que le prix. <b>Baisser</b> P augmente RT.</li><li><b>|ε| &lt; 1</b> (bas de la droite) : la quantité réagit moins que le prix. <b>Augmenter</b> P augmente RT.</li><li><b>|ε| = 1</b> : les deux effets se compensent, on ne peut plus rien gagner. RT est <b>maximale</b>.</li></ul><p><b>Exemple.</b> Qd = 50 − 5P :</p><table><tr><th>P</th><th>Q</th><th>|ε|</th><th>RT</th></tr><tr><td>8</td><td>10</td><td>4</td><td>80</td></tr><tr><td>6</td><td>20</td><td>1,5</td><td>120</td></tr><tr><td><b>5</b></td><td><b>25</b></td><td><b>1</b></td><td><b>125</b></td></tr><tr><td>4</td><td>30</td><td>0,67</td><td>120</td></tr><tr><td>2</td><td>40</td><td>0,25</td><td>80</td></tr></table><p>Le raisonnement suppose que l’élasticité <b>varie</b> le long de la demande, ce qui est le cas d’une droite.</p><p><b>Nuance.</b> On maximise ici la recette, pas le profit : les coûts n’interviennent pas.</p>`,
  graph:{xmax:55,ymax:11,xs:10,ys:2,curves:[{a:50,b:-5,k:"D",l:"D"}],pts:[[10,8,"|ε| = 4"],[25,5,"|ε| = 1"],[40,2,"|ε| = 0,25"]]},
  reflex:"Élastique → baisse ton prix. Inélastique → monte ton prix. Unitaire → ne bouge plus." },

{ id:"a97-th", src:"A", year:1997, session:"Août 1997", ref:"Théorie", cor:"Pas de corrigé dans tes documents : réponse rédigée à partir du cours", themes:["ela"], type:"open", minutes:15,
  q:`<p>1. Qu’entend-on par « élasticité de la demande au revenu » ? Que mesure-t-elle ?</p><p>2. Quelles sont les grandes catégories de biens (produits) que l’on distingue sur base de cette notion ? En tant qu’industriel, quel peut être l’intérêt de connaître l’élasticité-revenu des biens que l’on vend ?</p>`,
  check:["Formule : ΔQd % / ΔRevenu %","Elle mesure la sensibilité de Qd au revenu, tacepa","Signe positif : bien normal","Signe négatif : bien inférieur","Intérêt : prévoir l’évolution de son marché","Un exemple"],
  sol:`<p><b>1.</b> C’est le rapport entre la variation relative de la quantité demandée et la variation relative du revenu, toutes autres choses étant égales par ailleurs : <b>ε = ΔQd % / ΔRev %</b>. Elle mesure de combien de pourcents Qd varie quand le revenu varie de 1 %. Son signe compte autant que sa valeur.</p><p><b>2.</b></p><ul><li><b>ε &gt; 0 : bien normal</b>. Qd évolue dans le même sens que le revenu.</li><li><b>ε &lt; 0 : bien inférieur</b>. Qd évolue en sens contraire.</li></ul><p><b>Intérêt pour l’industriel</b> : prédire l’évolution de son marché. Si les revenus doivent augmenter de 2 % et que ε = 1,5, la demande progressera d’environ 3 % : il peut adapter sa production et ses investissements. S’il vend un bien inférieur, il sait que la croissance des revenus réduira ses ventes, et qu’une crise peut au contraire les soutenir.</p>`,
  reflex:"Élasticité-revenu : le signe donne la catégorie du bien, la valeur donne l’ampleur de la réaction." }
);

/* ---------- SYLLABUS TP (non daté) ---------- */
const SY = "Syllabus TP 2026-2027";
const mini = (xl, yl, up, dir) => {
  // petit schéma redessiné : up = droites croissantes ; dir = sens du déplacement
  const y = (x, o) => up ? 78 - x * 0.62 + o : 26 + x * 0.55 + o;
  const L = (o, c) => `<line x1="24" y1="${y(6, o)}" x2="112" y2="${y(88, o)}" class="${c}"/>`;
  const a = dir > 0 ? 8 : -12, b = dir > 0 ? -12 : 8;
  // l'étiquette se place du côté dégagé de la droite
  const N = (o, l) => { const hi = o < 0, r = up ? !hi : hi; return `<text x="${r ? 75 : 61}" y="${y(47, o) + (hi ? -3 : 10)}" text-anchor="${r ? "start" : "end"}">${l}</text>`; };
  return `<svg class="mini" viewBox="0 0 140 106" role="img" aria-label="Plan ${yl} en fonction de ${xl}, droites ${up ? "croissantes" : "décroissantes"}, passage de A vers B vers le ${dir > 0 ? "haut" : "bas"}"><path d="M18 6V90H130" class="ax"/>${L(a, "cv kD")}${L(b, "cv kO")}<circle cx="68" cy="${y(47, a)}" r="3" class="pt"/><circle cx="68" cy="${y(47, b)}" r="3" class="pt"/>${N(a, "A")}${N(b, "B")}<text x="130" y="102" text-anchor="end">${xl}</text><text x="22" y="12">${yl}</text></svg>`;
};

Q.push(
{ id:"s1-1", src:"S", session:SY, ref:"Ch. 2, partie 1, QCM 1", cor:"Corrigé officiel du TP", themes:["equ","off","dem"], type:"qcm",
  q:`<p>Le marché du sucre, bien normal, est en équilibre. Une catastrophe climatique provoque ensuite un doublement du prix de la betterave sucrière (matière première utilisée dans la production de sucre). Un progrès technique dans la fabrication de café provoque aussi un changement du prix du café, bien complémentaire au sucre.</p><p>Que va-t-il <b>toujours</b> se produire, de l’ancien vers le nouvel équilibre ?</p>`,
  opts:["Le prix du sucre va baisser","La quantité de sucre va baisser","Le prix du sucre va augmenter","La quantité de sucre va augmenter"], ans:2,
  sol:`<ol><li>Betterave plus chère → coût ↑ → <b>offre de sucre vers la gauche</b> : P ↑, Q ↓.</li><li>Progrès technique dans le café → offre de café ↑ → prix du café ↓ → on boit plus de café → <b>demande de sucre vers la droite</b> : P ↑, Q ↑.</li></ol><p>Les deux chocs poussent le <b>prix</b> vers le haut : hausse certaine. Sur la quantité ils se contredisent : indéterminé.</p>`,
  why:["Impossible : les deux chocs font monter le prix.","Pas toujours : la hausse de la demande peut l’emporter.","Bonne réponse : les deux effets vont dans le même sens.","Pas toujours : la baisse de l’offre peut l’emporter."],
  reflex:"Double choc : une ligne par choc avec P et Q. Là où les flèches sont d’accord, c’est certain ; là où elles s’opposent, c’est indéterminé." },

{ id:"s1-2", src:"S", session:SY, ref:"Ch. 2, partie 1, QCM 2", cor:"Corrigé officiel du TP", themes:["equ"], type:"qcm",
  q:`<p>Vous étudiez le marché des bouteilles de jus d’orange et constatez que le marché est, au prix actuel, en situation de pénurie de 15.000 bouteilles. Vous savez que la demande de bouteilles de jus d’orange peut se représenter sous la forme d’une droite et que la quantité demandée est nulle si le prix est de 6 euros par bouteille et, à partir de ce prix, qu’elle augmente de 10.000 bouteilles à chaque fois que le prix baisse d’un euro. Vous savez que l’offre peut aussi se représenter sous la forme d’une droite et que la quantité offerte est de 30.000 bouteilles si le prix est de 6 euros par bouteille, et qu’elle diminue de 5.000 bouteilles à chaque fois que le prix par bouteille baisse d’un euro.</p><p>Quel est le prix actuel sur le marché des bouteilles de jus d’orange ?</p>`,
  opts:["3 euros","4 euros","5 euros","6 euros"], ans:0,
  sol:`<p>Qd : 0 = a − 10.000 × 6 → <b>Qd = 60.000 − 10.000P</b>. Qo : 30.000 = c + 5.000 × 6 → <b>Qo = 5.000P</b>.</p><p>Pénurie : Qd − Qo = 15.000 → 60.000 − 15.000P = 15.000 → <b>P = 3 €</b>.</p><p>Contrôle : à 3 €, Qd = 30.000 et Qo = 15.000.</p>`,
  why:["Bonne réponse.","C’est le prix d’équilibre (Qd = Qo = 20.000) : plus de pénurie.","À 5 €, Qd = 10.000 et Qo = 25.000 : surplus de 15.000, le signe est inversé.","À 6 €, Qd = 0 et Qo = 30.000 : surplus de 30.000."],
  reflex:"Pénurie = Qd − Qo, surplus = Qo − Qd. Une pénurie se situe toujours sous le prix d’équilibre." },

{ id:"s1-3", src:"S", session:SY, ref:"Ch. 2, partie 1, QCM 3", cor:"Corrigé officiel du TP", themes:["dem","equ"], type:"qcm",
  q:`<p>Le prix du pétrole, facteur servant à la production de bics, diminue. Sachant que le pétrole n’est pas utilisé dans la production du crayon (et que les acheteurs peuvent écrire au bic ou au crayon), quel effet cette diminution va-t-elle provoquer (toutes choses étant égales par ailleurs) à l’équilibre sur le marché du crayon ?</p>`,
  opts:["Le prix du crayon va baisser","Le prix du crayon va rester identique","Le prix du crayon va augmenter","Je ne peux me prononcer"], ans:0,
  sol:`<p>Pétrole ↓ → coût des bics ↓ → offre de bics ↑ → <b>prix des bics ↓</b>. Bic ou crayon : substituts → on délaisse le crayon → <b>demande de crayons vers la gauche</b> → prix du crayon ↓ (et quantité ↓).</p>`,
  why:["Bonne réponse.","Le pétrole n’entre pas dans le crayon, mais les marchés sont reliés par la substitution.","Ce serait le cas si le prix des bics avait augmenté.","On peut : un seul choc touche le marché du crayon."],
  reflex:"Deux marchés liés : on règle d’abord le premier jusqu’à son prix, puis on transmet ce prix au second." },

{ id:"s1-app", src:"S", session:SY, ref:"Ch. 2, partie 1, Application", cor:"Corrigé officiel du TP", themes:["equ","dem","off"], type:"calc", minutes:12,
  q:`<p>Le tableau suivant indique l’état de l’offre et de la demande mensuelle de T-shirts (en millions) :</p><table><tr><th>Prix (€)</th><td>8</td><td>7</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td></tr><tr><th>Qd</th><td>6</td><td>8</td><td>10</td><td>12</td><td>14</td><td>16</td><td>18</td><td>20</td></tr><tr><th>Qo</th><td>18</td><td>16</td><td>14</td><td>12</td><td>10</td><td>8</td><td>6</td><td>4</td></tr></table>`,
  parts:[
   { q:`<b>a) et b)</b> Déterminez les fonctions d’offre et de demande, puis la quantité et le prix d’équilibre.`, f:[["Qd : intercept",22],["Qd : pente (avec signe)",-2],["Qo : intercept",2],["Qo : pente",2],["P* (€)",5],["Q* (millions)",12]],
     sol:`<p>Quand P baisse de 1, Qd monte de 2 : pente − 2, intercept 22. <b>Qd = 22 − 2P</b>. De même <b>Qo = 2 + 2P</b>.</p><p>22 − 2P = 2 + 2P → <b>P* = 5 €, Q* = 12 millions</b> (visible aussi dans le tableau).</p>` },
   { q:`<b>c)</b> Quelle est l’offre ou la demande excédentaire si le prix est de 7 € ? de 2 € ? Décrivez les mouvements de prix.`, f:[["À 7 € : offre excédentaire",8],["À 2 € : demande excédentaire",12]],
     sol:`<p>À 7 € : 16 − 8 = <b>8</b> d’offre excédentaire. Le prix baisse, Qo ↓ et Qd ↑ jusqu’à l’équilibre.</p><p>À 2 € : 18 − 6 = <b>12</b> de demande excédentaire. Le prix monte, Qo ↑ et Qd ↓ jusqu’à l’équilibre.</p>` },
   { q:`<b>d) et e)</b> Une évolution de la mode fait augmenter la demande de T-shirts de 4 millions d’unités pour chaque niveau de prix. Calculez la nouvelle demande et le nouvel équilibre. L’augmentation de la quantité à l’équilibre est-elle aussi importante que celle de la demande ? Tracez le graphique.`, f:[["Qd’ : intercept",26],["P*’ (€)",6],["Q*’ (millions)",14]],
     sol:`<p><b>Qd’ = 26 − 2P</b>. 26 − 2P = 2 + 2P → <b>P*’ = 6 €, Q*’ = 14</b>.</p><p>Non : la demande augmente de 4, la quantité d’équilibre seulement de <b>2</b>. À 5 € il y a pénurie, le prix monte, et cette hausse décourage une partie des acheteurs (− 2) tout en stimulant l’offre (+ 2).</p>` }],
  graph:{xmax:28,ymax:13.5,xs:4,ys:2,curves:[{a:22,b:-2,k:"D",l:"D"},{a:26,b:-2,k:"D2",l:"D’"},{a:2,b:2,k:"O",l:"O"}],pts:[[12,5,"E"],[14,6,"E’"]]},
  reflex:"Le déplacement de la demande n’est pas la variation de la quantité d’équilibre : la hausse du prix en absorbe une partie." },

{ id:"s2-1", src:"S", session:SY, ref:"Ch. 2, partie 2, QCM 1", cor:"Corrigé officiel du TP", themes:["ela","rt"], type:"qcm",
  q:`<p>Une étude de marché auprès d’un échantillon représentatif de la population montre que l’élasticité de la demande de pain par rapport au revenu est inférieure à 1 mais positive. Sachant que les revenus vont augmenter en moyenne de 0,5 %, et pour des prix inchangés, les boulangers du Royaume :</p>`,
  opts:["peuvent s’attendre à une augmentation plus que proportionnelle de leurs recettes","peuvent s’attendre à une diminution moins que proportionnelle de leurs recettes","peuvent s’attendre à ce que leurs recettes augmentent dans la même proportion","peuvent s’attendre à une augmentation moins que proportionnelle de leurs recettes"], ans:3,
  sol:`<p>0 &lt; ε &lt; 1 : le revenu augmente de 0,5 %, Qd augmente aussi mais de moins de 0,5 % (par exemple 0,6 × 0,5 = 0,3 %). Les prix sont inchangés, donc RT = P × Q augmente exactement comme Q : <b>moins que proportionnellement</b>.</p>`,
  why:["Il faudrait ε > 1.","Il faudrait ε négatif (bien inférieur).","Il faudrait ε = 1.","Bonne réponse."],
  reflex:"Prix inchangé : RT varie du même pourcentage que Q." },

{ id:"s2-2", src:"S", session:SY, ref:"Ch. 2, partie 2, QCM 2", cor:"Corrigé officiel du TP", themes:["ela"], type:"qcm",
  q:`<p>L’élasticité-revenu de la quantité demandée de crayons, biens inférieurs, vaut 0,3 en valeur absolue. L’élasticité-prix directe de la quantité demandée de crayons est unitaire. Sachant qu’à la suite d’une augmentation de 10 % du revenu, du prix des crayons et du prix des gommes, la quantité demandée de crayons a diminué au final de 15 %, que vaut l’élasticité-croisée de la quantité demandée de crayons au prix des gommes ?</p>`,
  opts:["+ 0,2","− 0,2","− 0,8","− 2,2"], ans:1,
  sol:`<ul><li>Revenu + 10 %, bien inférieur (− 0,3) : <b>− 3 %</b></li><li>Prix des crayons + 10 %, élasticité − 1 : <b>− 10 %</b></li><li>Prix des gommes + 10 %, élasticité x : <b>10x %</b></li></ul><p>− 3 − 10 + 10x = − 15 → 10x = − 2 → <b>x = − 0,2</b>. Négative : crayon et gomme sont complémentaires.</p>`,
  why:["Bonne valeur, mauvais signe : il manque encore une baisse de 2 %.","Bonne réponse.","C’est le résultat si l’on oublie le signe du bien inférieur (+ 3 − 10 + 10x = − 15).","Résultat obtenu si l’on compte + 10 % pour le prix direct et − 3 % pour le revenu."],
  reflex:"Plusieurs variables bougent : on additionne les effets en %, chacun avec son signe, et l’inconnue se déduit du total." },

{ id:"s2-3", src:"S", session:SY, ref:"Ch. 2, partie 2, QCM 3", cor:"Corrigé officiel du TP", themes:["ant","equ"], type:"qcm",
  q:`<p>Un conflit apparaît dans un pays producteur de pétrole, qui provoque une destruction des installations pétrolifères. En résulte une baisse de la quantité de pétrole et une hausse du prix du pétrole sur le marché mondial. Les agents économiques anticipent que le conflit va s’étendre dans le futur à d’autres pays producteurs et détruire d’autres installations.</p><p>Quel effet cette anticipation va-t-elle <b>toujours</b> avoir sur le marché du pétrole ?</p>`,
  opts:["Un renforcement de la hausse du prix du pétrole","Une atténuation de la hausse du prix du pétrole","Un renforcement de la baisse de la quantité de pétrole","Une atténuation de la baisse de la quantité de pétrole"], ans:0,
  sol:`<p>Les agents attendent une nouvelle hausse : anticipation <b>déstabilisatrice</b>. Les acheteurs achètent maintenant (D → droite), les vendeurs retiennent (O → gauche). Les deux font monter le prix : <b>hausse renforcée, à coup sûr</b>. La quantité dépend de l’ampleur de chaque déplacement.</p>`,
  why:["Bonne réponse.","Ce serait une anticipation stabilisatrice (conflit jugé temporaire).","Possible mais pas certain : la hausse de la demande pousse la quantité vers le haut.","Possible mais pas certain : la baisse de l’offre pousse la quantité vers le bas."],
  reflex:"Avec les anticipations, D et O bougent en sens contraire : le prix est certain, la quantité jamais." },

/* --- Exercices supplémentaires, partie 1 --- */
{ id:"s3-1", src:"S", session:SY, ref:"Supplément partie 1, QCM 1", cor:"Corrigé officiel du syllabus", themes:["dem"], type:"qcm",
  q:`<p>Lequel des événements suivants n’implique <b>pas</b> un déplacement de la fonction de demande de chocolat ?</p>`,
  opts:["Une augmentation du prix du pain qui est un bien complémentaire à la consommation de chocolat","Une baisse du prix des bonbons qui constituent un bien substituable à la consommation de chocolat","Une augmentation du prix du lait qui est un ingrédient nécessaire à la fabrication de chocolat","Une augmentation du revenu des consommateurs de chocolat"], ans:2,
  sol:`<p>Le lait est un <b>coût de production</b> : c’est l’offre de chocolat qui se déplace (vers la gauche). La demande, elle, ne bouge pas ; on se déplace seulement le long d’elle quand le prix monte.</p>`,
  why:["Complémentaire plus cher : D vers la gauche.","Substitut moins cher : D vers la gauche.","Bonne réponse : cela touche l’offre.","Le revenu est un déterminant de la demande : D se déplace, quel que soit le sens."],
  reflex:"Ingrédient, salaire, énergie, technologie : côté offre. Goûts, revenu, prix des autres biens consommés : côté demande." },

{ id:"s3-2", src:"S", session:SY, ref:"Supplément partie 1, QCM 2", cor:"Corrigé officiel du syllabus", themes:["dem"], type:"qcm",
  q:`<p>Sur le marché de la viande de bœuf, on observe que la quantité demandée a augmenté alors même que le prix de ce bien normal n’a pas changé. Parmi les facteurs suivants, quel est celui qui est susceptible d’expliquer cette modification du comportement des consommateurs de viande de bœuf ?</p>`,
  opts:["Une hausse du prix de la viande de veau","Une hausse du prix de la sauce café de Paris que les individus consomment en accompagnement des entrecôtes","Des recherches médicales récentes ont prouvé qu’une consommation excessive de viande de bœuf était nuisible à la santé des consommateurs","Une baisse du revenu des consommateurs de viande de bœuf"], ans:0,
  sol:`<p>Qd augmente à prix constant : la demande s’est déplacée vers la <b>droite</b>. Le veau est un substitut : plus cher, il renvoie les acheteurs vers le bœuf.</p>`,
  why:["Bonne réponse.","Complémentaire plus cher : D vers la gauche.","Les goûts se détournent du bœuf : D vers la gauche.","Bien normal et revenu ↓ : D vers la gauche."],
  reflex:"Quantité qui change à prix constant = déplacement de la courbe." },

{ id:"s3-3", src:"S", session:SY, ref:"Supplément partie 1, QCM 3", cor:"Corrigé officiel du syllabus", themes:["dem"], type:"qcm",
  q:`<p>Si le revenu de la population diminue, la consommation d’allumettes augmente et la demande de briquets en or diminue. Cela signifie que :</p>`,
  opts:["le briquet en or est un bien inférieur","les allumettes sont un bien normal","les allumettes et le briquet en or sont des biens inférieurs","les allumettes sont un bien inférieur"], ans:3,
  sol:`<p>Allumettes : revenu ↓ et demande ↑, sens <b>contraire</b> → bien inférieur. Briquet en or : revenu ↓ et demande ↓, <b>même sens</b> → bien normal.</p>`,
  why:["Il évolue dans le même sens que le revenu : bien normal.","Elles évoluent en sens contraire du revenu : bien inférieur.","Vrai pour les allumettes, faux pour le briquet.","Bonne réponse."],
  reflex:"Même sens que le revenu = normal. Sens contraire = inférieur. La qualité du bien n’a rien à voir." },

{ id:"s3-4", src:"S", session:SY, ref:"Supplément partie 1, QCM 4", cor:"Corrigé officiel du syllabus", themes:["off"], type:"qcm",
  q:`<p>Un déplacement <b>sur</b> la courbe d’offre d’un bien est provoqué par :</p>`,
  opts:["un changement dans la combinaison des facteurs de production (progrès technique)","une augmentation du prix des matières premières","un changement dans les coûts fixes","une modification du prix du bien en question"], ans:3,
  sol:`<p>« Sur » la courbe = <b>le long</b> de la courbe. Seul le prix du bien, qui figure sur l’axe, produit ce mouvement.</p>`,
  why:["Déplace toute la courbe (vers la droite).","Déplace toute la courbe (vers la gauche).","C’est une modification des coûts, pas du prix du bien : pas un mouvement sur la courbe.","Bonne réponse."],
  reflex:"« Sur » ou « le long de » : prix du bien. « De la courbe » : tout le reste." },

{ id:"s3-5", src:"S", session:SY, ref:"Supplément partie 1, QCM 5", cor:"Corrigé officiel du syllabus", themes:["off"], type:"qcm",
  q:`<p>Un déplacement vers la droite de l’offre d’un bien particulier peut provenir :</p>`,
  opts:["d’une hausse des salaires","d’un changement des goûts des consommateurs","d’une augmentation du prix du bien échangé sur ce marché","d’une baisse du prix de l’énergie utilisée dans la production de ce bien"], ans:3,
  sol:`<p>Énergie moins chère → coûts ↓ → plus de quantité offerte à chaque prix : O vers la droite.</p>`,
  why:["Coût ↑ : offre vers la gauche.","Les goûts agissent sur la demande.","Mouvement le long de l’offre, pas déplacement.","Bonne réponse."],
  reflex:"Offre vers la droite = coûts ↓, technologie ↑ ou plus d’offreurs." },

{ id:"s3-6", src:"S", session:SY, ref:"Supplément partie 1, QCM 6", cor:"Corrigé officiel du syllabus", themes:["off"], type:"qcm",
  q:`<p>Lorsque les salaires dans l’industrie augmentent, la fonction d’offre des producteurs de machines-outils :</p>`,
  opts:["ne se déplace pas, mais l’équilibre sur ce marché sera réalisé pour un niveau de prix plus élevé","se déplace vers la gauche, puisque pour le même prix de vente, la quantité offerte sera moindre","se déplace à droite, car l’offre de machines-outils a diminué","le déplacement de la fonction d’offre est indéterminé car on ne connaît pas la réaction des acheteurs de machines-outils"], ans:1,
  sol:`<p>Salaires ↑ → coûts ↑ → à prix de vente égal, on offre moins : <b>O vers la gauche</b>. Le prix d’équilibre monte ensuite, mais c’est une conséquence du déplacement.</p>`,
  why:["Le prix monte bien, mais justement parce que l’offre se déplace.","Bonne réponse.","Contradiction : une baisse de l’offre, c’est vers la gauche.","L’offre ne dépend pas des acheteurs."],
  reflex:"On lit un déplacement horizontalement : à prix donné, plus ou moins de quantité ?" },

{ id:"s3-7", src:"S", session:SY, ref:"Supplément partie 1, QCM 7", cor:"Corrigé officiel du syllabus", themes:["dem"], type:"qcm",
  q:`<p>Indiquez le phénomène qui n’induit <b>pas</b> de déplacement de la courbe de demande d’un consommateur pour la viande de bœuf :</p>`,
  opts:["une augmentation du prix de certains biens que le consommateur considère comme étant des substituts à la viande de bœuf","une diminution du prix de la viande de bœuf","une augmentation du revenu du consommateur de viande de bœuf","une campagne publicitaire entreprise par des producteurs d’un produit concurrent de la viande de bœuf (par exemple le porc)","un changement dans les goûts du consommateur"], ans:1,
  sol:`<p>Le prix du bœuf est sur l’axe : sa baisse fait descendre <b>le long</b> de la demande, sans la déplacer.</p>`,
  why:["Substitut plus cher : D vers la droite.","Bonne réponse.","Le revenu déplace la demande.","La pub du porc détourne du bœuf : D vers la gauche.","Les goûts déplacent la demande."],
  reflex:"Le prix du bien lui-même ne déplace jamais sa propre courbe." },

{ id:"s3-8", src:"S", session:SY, ref:"Supplément partie 1, QCM 8", cor:"Corrigé officiel du syllabus", themes:["equ"], type:"qcm",
  q:`<p>Vous partez de la situation suivante : à partir d’un prix de 10 € où elle est nulle, la quantité demandée augmente ensuite de 1.000 unités chaque fois que le prix baisse de 1 €. Entre 4 et 10 €, la quantité offerte passe de 0 à 6.000 unités offertes. La relation entre quantité offerte et prix est linéaire (une droite).</p><p>Suite à un progrès technologique, la quantité offerte change de 2.000 unités dès lors que le prix est au minimum de 4 €. De combien ce progrès technologique va-t-il modifier le prix d’équilibre ?</p>`,
  opts:["− 2 €","− 1 €","+ 1 €","+ 2 €"], ans:1,
  sol:`<p><b>Qd = 10.000 − 1.000P</b>. Offre : pente 6.000/6 = 1.000, nulle en P = 4 → <b>Qo = − 4.000 + 1.000P</b>.</p><p>Équilibre initial : 14.000 = 2.000P → P = 7 €.</p><p>Progrès → offre ↑ de 2.000 : Qo’ = − 2.000 + 1.000P. 12.000 = 2.000P → P = 6 €. Variation : <b>− 1 €</b>.</p>`,
  why:["Il faudrait un déplacement de 4.000 : la demande absorbe la moitié de l’ajustement.","Bonne réponse : 7 € → 6 €.","Mauvais sens : le progrès augmente l’offre et fait baisser le prix.","Mauvais sens et mauvaise ampleur."],
  graph:{xmax:9000,ymax:11,xs:2000,ys:2,curves:[{a:10000,b:-1000,k:"D",l:"D"},{a:-4000,b:1000,k:"O",l:"O"},{a:-2000,b:1000,k:"O2",l:"O’"}],pts:[[3000,7,"E"],[4000,6,"E’"]]},
  reflex:"Raccourci : ΔP* = déplacement horizontal / somme des pentes en valeur absolue. Ici 2.000 / 2.000 = 1 €." },

{ id:"s3-9", src:"S", session:SY, ref:"Supplément partie 1, QCM 9", cor:"Corrigé officiel du syllabus ; graphiques redessinés de façon simplifiée", themes:["dem"], type:"qcm", optsHtml:true,
  q:`<p>Lequel des graphiques suivants vous paraît-il correct pour décrire l’évolution de la quantité demandée de vins de Bordeaux, bien normal, suite à la baisse du prix du vin chilien et à la hausse du prix du Bordeaux ? On passe de A à B.</p>`,
  opts:[mini("Qd","Prix",true,-1),mini("Qd","Prix",true,1),mini("Revenu","Qd",false,1),mini("Revenu","Qd",true,-1)], ans:3,
  sol:`<p>Deux effets, tous deux négatifs sur Qd de Bordeaux : le vin chilien (substitut) devient moins cher, et le Bordeaux devient plus cher.</p><p>Dans le plan (Revenu, Qd), un bien normal donne une droite <b>croissante</b>, et une baisse de Qd à revenu donné la déplace vers le <b>bas</b> : A → B vers le bas.</p>`,
  why:["Une demande dans le plan (Qd, Prix) est décroissante, pas croissante.","Même erreur : droites croissantes.","Droite décroissante entre revenu et Qd : ce serait un bien inférieur. Et le déplacement va vers le haut.","Bonne réponse."],
  reflex:"Avant de juger une courbe, on lit les axes. Ensuite la pente, puis le sens du déplacement." },

{ id:"s3-a1", src:"S", session:SY, ref:"Supplément partie 1, Applications 1 et 2", cor:"Corrigé officiel du syllabus", themes:["dem","equ"], type:"open", minutes:8,
  q:`<p>1) Que devient la courbe de demande de grille-pain quand le prix du pain augmente ? Montrez sur un graphique d’offre et de demande comment changent le prix et la quantité d’équilibre des grille-pain.</p><p>2) Comment la courbe de demande de grille-pain est-elle affectée par l’invention du four à toasts, dans lequel beaucoup de gens voient un procédé nouveau et meilleur pour griller leurs tartines ? Quel effet cela aurait-il sur la quantité d’équilibre de grille-pain achetés et vendus, et sur le prix des grille-pain ? Pourquoi ?</p>`,
  check:["Pain = complémentaire du grille-pain","Four à toasts = substitut du grille-pain","Dans les deux cas D vers la gauche","Offre excédentaire au prix initial, puis baisse du prix","P ↓ et Q ↓"],
  sol:`<p><b>1)</b> Pain et grille-pain sont <b>complémentaires</b> : pain plus cher → demande de grille-pain vers la gauche. Au prix initial, offre excédentaire ; les producteurs baissent leur prix, Qo ↓ et Qd ↑ jusqu’au nouvel équilibre : <b>P ↓, Q ↓</b>.</p><p><b>2)</b> Le four à toasts est un <b>substitut</b> : la demande de grille-pain se déplace aussi vers la gauche. Même enchaînement : <b>P ↓, Q ↓</b>.</p>`,
  graph:{schema:true,xmax:10,ymax:10,curves:[{a:12,b:-1,k:"D",l:"D"},{a:8,b:-1,k:"D2",l:"D’"},{a:0,b:1,k:"O",l:"O"}],pts:[[6,6,"A"],[4,4,"B"]]},
  reflex:"Des causes opposées peuvent donner le même déplacement : l’important est de nommer le lien entre les biens." },

{ id:"s3-a3", src:"S", session:SY, ref:"Supplément partie 1, Application 3", cor:"Corrigé officiel du syllabus", themes:["equ","off","dem"], type:"open", minutes:8,
  q:`<p>a) Supposez qu’un temps froid rende plus difficile la pêche des poissons. Que devient la courbe d’offre de poisson ? Que deviennent le prix et la quantité ?</p><p>b) Supposez que le temps froid réduise aussi la demande de poisson, parce que les gens ne vont plus faire leurs courses. Montrez ce que devient la courbe de demande de poisson.</p><p>c) Que devient la quantité de poisson achetée et vendue quand le froid s’installe ?</p><p>d) Que pouvez-vous dire du prix du poisson ?</p>`,
  check:["a) O vers la gauche : P ↑, Q ↓","b) D vers la gauche","c) Q ↓ à coup sûr","d) Prix indéterminé, dépend de l’ampleur des déplacements"],
  sol:`<p><b>a)</b> O vers la gauche : prix plus élevé, quantité plus faible.</p><p><b>b)</b> D vers la gauche également.</p><p><b>c)</b> Les deux chocs réduisent la quantité : <b>Q ↓ à coup sûr</b>.</p><p><b>d)</b> Le choc d’offre pousse le prix vers le haut, le choc de demande vers le bas : le prix peut monter, baisser ou rester stable selon l’<b>ampleur</b> des déplacements.</p>`,
  graph:{schema:true,xmax:10,ymax:10,curves:[{a:12,b:-1,k:"D",l:"D"},{a:8.5,b:-1,k:"D2",l:"D’"},{a:0,b:1,k:"O",l:"O"},{a:-3.5,b:1,k:"O2",l:"O’"}],pts:[[6,6,"E"],[2.5,6,"E’"]]},
  reflex:"D et O dans le même sens : quantité certaine, prix indéterminé. En sens contraire : prix certain, quantité indéterminée." },

{ id:"s3-a4", src:"S", session:SY, ref:"Supplément partie 1, Application 4", cor:"Corrigé officiel du syllabus", themes:["dem","off"], type:"open", minutes:5,
  q:`<p>La distinction entre les déplacements le long des courbes et les déplacements des courbes d’offre et de demande est importante. Pour chaque changement, indiquez les 2 effets corrects parmi : déplacement de la demande, mouvement le long de la demande, déplacement de l’offre, mouvement le long de l’offre.</p><ol><li>Changement dans le prix d’un bien complémentaire</li><li>Introduction d’une nouvelle technique de production</li><li>Envie pour le bien</li><li>Changement dans les revenus</li><li>Changement dans le coût du facteur de production</li></ol>`,
  check:["1, 3 et 4 : déplacement de D et mouvement le long de O","2 et 5 : déplacement de O et mouvement le long de D"],
  sol:`<table><tr><th>Changement</th><th>Dépl. D</th><th>Le long de D</th><th>Dépl. O</th><th>Le long de O</th></tr><tr><td>Prix d’un complémentaire</td><td>X</td><td></td><td></td><td>X</td></tr><tr><td>Nouvelle technique</td><td></td><td>X</td><td>X</td><td></td></tr><tr><td>Envie pour le bien</td><td>X</td><td></td><td></td><td>X</td></tr><tr><td>Revenus</td><td>X</td><td></td><td></td><td>X</td></tr><tr><td>Coût d’un facteur</td><td></td><td>X</td><td>X</td><td></td></tr></table>`,
  reflex:"Quand une courbe se déplace, l’équilibre glisse le long de l’AUTRE courbe." }
);

/* --- Exercices supplémentaires, partie 2 --- */
Q.push(
{ id:"s4-1", src:"S", session:SY, ref:"Supplément partie 2, QCM 1", cor:"Corrigé officiel du syllabus", themes:["rt","ela"], type:"qcm",
  q:`<p>La demande de bicyclettes est inélastique par rapport au prix. Dans ce cas, une baisse du prix provoquera :</p>`,
  opts:["une hausse des dépenses en bicyclettes","une baisse des dépenses en bicyclettes","des dépenses inchangées"], ans:1,
  sol:`<p>|ε| &lt; 1 : la quantité augmente moins, en %, que le prix ne baisse. DT = P × Q suit donc le prix : elle <b>baisse</b>.</p>`,
  why:["Ce serait le cas d’une demande élastique.","Bonne réponse.","Ce serait le cas d’une élasticité unitaire."],
  reflex:"Inélastique : DT suit le prix. Élastique : DT suit la quantité." },

{ id:"s4-2", src:"S", session:SY, ref:"Supplément partie 2, QCM 2", cor:"Corrigé officiel du syllabus", themes:["ela"], type:"qcm",
  q:`<p>Une courbe de demande horizontale est :</p>`,
  opts:["relativement élastique par rapport au prix","parfaitement inélastique par rapport au prix","relativement inélastique par rapport au prix","parfaitement élastique par rapport au prix","d’élasticité unitaire par rapport au prix"], ans:3,
  sol:`<p>Horizontale : au moindre changement de prix, la quantité réagit infiniment. |ε| = ∞, demande <b>parfaitement élastique</b>.</p>`,
  why:["Trop faible : ici l’élasticité est infinie.","C’est la demande verticale (ε = 0).","L’horizontale est le cas opposé.","Bonne réponse.","C’est la courbe où DT reste constante."],
  reflex:"Horizontale = parfaitement élastique. Verticale = parfaitement inélastique." },

{ id:"s4-3", src:"S", session:SY, ref:"Supplément partie 2, QCM 3", cor:"Corrigé officiel du syllabus", themes:["rt","ela"], type:"qcm",
  q:`<p>Lorsque la dépense totale pour un bien reste fixe après un changement de prix, l’élasticité de la demande est :</p>`,
  opts:["plus grande que l’unité, en valeur absolue","plus petite que l’unité, en valeur absolue","égale à zéro","égale à −1","égale à l’infini"], ans:3,
  sol:`<p>DT fixe : la variation de Q compense exactement celle de P, dans l’autre sens. L’élasticité vaut <b>− 1</b>.</p>`,
  why:["DT varierait en sens contraire du prix.","DT varierait dans le même sens que le prix.","Q ne bougerait pas : DT varierait comme P.","Bonne réponse.","Q tomberait à zéro à la moindre hausse."],
  reflex:"DT constante ⇔ |ε| = 1." },

{ id:"s4-4", src:"S", session:SY, ref:"Supplément partie 2, QCM 4", cor:"Corrigé officiel du syllabus", themes:["ela"], type:"qcm",
  q:`<p>Si l’élasticité de la demande d’un bien par rapport à son prix est égale à −3, pour que la quantité demandée augmente de 30 % il faudrait que le prix :</p>`,
  opts:["augmente de 30 %","diminue de 9 %","augmente de 10 %","diminue de 10 %","diminue de 30 %"], ans:3,
  sol:`<p>ΔP % = ΔQ % / ε = 30 / (− 3) = <b>− 10 %</b>.</p>`,
  why:["Mauvais sens, et l’élasticité est ignorée.","9 ne correspond à aucun calcul utile (3 × 3).","Bonne valeur, mauvais signe.","Bonne réponse.","L’élasticité est ignorée : ce serait le cas avec ε = − 1."],
  reflex:"Triangle : ΔQ % = ε × ΔP %, donc ΔP % = ΔQ % / ε." },

{ id:"s4-5", src:"S", session:SY, ref:"Supplément partie 2, QCM 5", cor:"Corrigé officiel du syllabus", themes:["dem","ela"], type:"qcm",
  q:`<p>Si pour un consommateur, X et Y sont des biens substituables et que le prix de X augmente, alors :</p>`,
  opts:["la quantité demandée de X diminuera et celle de Y augmentera","les quantités demandées des deux biens diminueront","les quantités demandées des deux biens augmenteront","la quantité demandée de X augmentera et celle du bien Y diminuera","le prix du bien Y diminuera"], ans:0,
  sol:`<p>Loi de la demande : prix de X ↑ → Qd de X ↓. Substituts : on se reporte sur Y → Qd de Y ↑.</p>`,
  why:["Bonne réponse.","Ce serait le cas de biens complémentaires.","Contraire à la loi de la demande pour X.","Tout est inversé.","La demande de Y augmente : son prix aurait tendance à monter."],
  reflex:"Substituts : élasticité croisée positive. Complémentaires : négative." },

{ id:"s4-6", src:"S", session:SY, ref:"Supplément partie 2, QCM 6", cor:"Corrigé officiel du syllabus", themes:["ela"], type:"qcm",
  q:`<p>L’État décide de lever une taxe sur le prix du tabac de 10 %. Après quelques semaines, une enquête révèle que la quantité consommée de tabac s’est réduite de 2 %. On peut alors estimer la valeur de l’élasticité de la demande de tabac par rapport à son prix à :</p>`,
  opts:["+ 5","− 2","− 0,2","− 0,5","+ 0,5"], ans:2,
  sol:`<p>ε = ΔQ % / ΔP % = − 2 / 10 = <b>− 0,2</b> : demande très inélastique, comme on l’attend d’un produit addictif.</p>`,
  why:["Fraction renversée (10/2) et signe faux.","C’est la variation de quantité, pas l’élasticité.","Bonne réponse.","Aucun rapport ne donne 0,5 ici.","Aucun rapport ne donne 0,5, et le signe est faux."],
  reflex:"Quantité au numérateur, prix au dénominateur. Toujours." },

{ id:"s4-7", src:"S", session:SY, ref:"Supplément partie 2, QCM 7", cor:"Corrigé officiel du syllabus", themes:["ela"], type:"qcm",
  q:`<p>Si l’élasticité croisée de la demande de gaz par rapport au prix du pétrole est de +0,47, l’effet sur la demande de gaz d’une hausse du prix du pétrole de 10 % est de :</p>`,
  opts:["+ 47 %","− 10 %","+ 4,7 %","+ 10 %","− 4,7 %"], ans:2,
  sol:`<p>0,47 × 10 % = <b>+ 4,7 %</b>. Le signe positif confirme que gaz et pétrole sont substituts.</p>`,
  why:["Erreur de virgule : il faudrait ε = 4,7.","C’est l’opposé de la variation du prix.","Bonne réponse.","Il faudrait ε = 1.","Bonne valeur, mauvais signe : ce seraient des complémentaires."],
  reflex:"Effet = élasticité × variation, signe compris." },

{ id:"s4-8", src:"S", session:SY, ref:"Supplément partie 2, QCM 8", cor:"Corrigé officiel du syllabus", themes:["ela","rt"], type:"qcm",
  q:`<p>Trouvez la proposition <b>incorrecte</b> :</p>`,
  opts:["Plus la demande d’un bien est élastique, plus une augmentation de l’offre de ce bien provoque une hausse importante de ses quantités échangées sur le marché","Plus un bien possède des substituts proches, plus sa demande est élastique","Plus la part du revenu consacrée à un bien est faible, plus la demande pour ce bien est élastique","Plus la demande d’un bien est élastique, plus la dépense totale du consommateur pour ce bien diminue quand le prix de ce bien augmente"], ans:2,
  sol:`<p>C’est l’inverse : plus la part du revenu consacrée au bien est <b>grande</b>, plus on réagit à son prix, donc plus la demande est élastique. Le prix du sel laisse indifférent, celui d’une voiture non.</p>`,
  why:["Correcte : demande élastique, le choc d’offre agit surtout sur les quantités.","Correcte : on change facilement de produit.","C’est l’incorrecte.","Correcte : la quantité chute plus que le prix ne monte."],
  reflex:"Substituts, part du revenu, temps : les trois augmentent l’élasticité." },

{ id:"s4-9", src:"S", session:SY, ref:"Supplément partie 2, QCM 9", cor:"Corrigé officiel du syllabus", themes:["ela"], type:"qcm",
  q:`<p>La ville de Bruxelles dispose de 7.500 places de parking. Ayant fixé le prix du parking à 1,5 € de l’heure, elle constate que seulement 5.000 places de parking sont occupées. Sachant que l’élasticité prix de la demande vaut 2 en valeurs absolues, à combien doit-elle fixer le prix du parking pour que toutes les places soient occupées ?</p>`,
  opts:["1,125 €","1,75 €","1,875 €","3 €"], ans:0,
  sol:`<p>ΔQ = (7.500 − 5.000)/5.000 = <b>+ 50 %</b>. ΔP = 50 / (− 2) = <b>− 25 %</b>. 1,5 × 0,75 = <b>1,125 €</b>.</p>`,
  why:["Bonne réponse.","Une hausse de prix viderait encore le parking.","C’est + 25 % au lieu de − 25 % : erreur de signe.","Le prix doublé réduirait fortement la demande."],
  reflex:"La base du pourcentage est toujours la valeur de départ : ici 5.000, pas 7.500." },

{ id:"s4-10", src:"S", session:SY, ref:"Supplément partie 2, QCM 10", cor:"Corrigé officiel du syllabus", themes:["ela","equ"], type:"qcm",
  q:`<p>À un prix de 100 €, la demande excédentaire est, sur un marché, de 10 unités. Sachant que l’élasticité directe est de −2, de combien le prix doit-il se modifier pour retrouver l’équilibre ?</p>`,
  opts:["Augmenter de 20 €","Baisser de 20 €","Ne pas bouger","Je dispose d’un nombre insuffisant d’informations pour répondre à la question"], ans:3,
  sol:`<p>« 10 unités » n’est pas un pourcentage. Sans la quantité demandée de départ, on ne peut pas calculer ΔQ %, et on ne sait pas non plus comment l’offre réagit au prix. Tout ce qu’on peut dire, c’est que le prix doit <b>monter</b>.</p>`,
  why:["Résultat d’un calcul qui mélange unités et pourcents (10 × 2).","Une pénurie fait monter le prix, jamais baisser.","Il y a pénurie : le prix doit bouger.","Bonne réponse."],
  reflex:"Une élasticité se nourrit de pourcents. Variation en unités sans quantité de départ = informations insuffisantes." },

{ id:"s4-11", src:"S", session:SY, ref:"Supplément partie 2, QCM 11", cor:"Corrigé officiel du syllabus", themes:["ela","equ"], type:"qcm",
  q:`<p>Vous vendez des glaces près d’un parc d’attractions et votre machine vous permet de vendre au maximum 80 glaces par heure. Aimant bien les enfants, vous avez décidé de vendre le cornet pour la modique somme d’1 €. Mais, ce faisant, vous constatez que, chaque heure, vous ne pouvez pas satisfaire 20 des bambins qui souhaitent acheter une glace et qui doivent quitter la file. Une étude de marché vous a permis d’établir que l’élasticité-prix directe de leur demande de glace est de −2. Que proposez-vous pour solutionner le problème ?</p>`,
  opts:["Augmenter le prix des glaces à 1,4 € (le cornet)","Augmenter le prix des glaces à 1,1 € (le cornet)","Baisser le prix des glaces à 0,9 € (le cornet)","Baisser le prix des glaces à 0,6 € (le cornet)"], ans:1,
  sol:`<p>Quantité demandée de départ : 80 + 20 = <b>100</b>. Il faut descendre à 80 : − 20 %. ΔP = − 20 / − 2 = <b>+ 10 %</b> → <b>1,1 €</b>.</p>`,
  why:["40 % vient de 20 × 2 : on a multiplié au lieu de diviser.","Bonne réponse.","Baisser le prix allongerait la file.","Baisser le prix allongerait la file, et le 40 % vient d’une multiplication."],
  reflex:"Quantité demandée = servis + refusés. Pénurie → le prix monte." },

{ id:"s4-a1", src:"S", session:SY, ref:"Supplément partie 2, Application 1", cor:"Corrigé officiel du syllabus", themes:["ela","equ"], type:"calc", minutes:6,
  q:`<p>Vous possédez un étalage de fruits et devez vendre immédiatement 100 paniers de fraises, quel que soit le prix. Votre courbe d’offre est verticale. Votre expérience passée dans la vente de fraises vous indique que la courbe de demande a une pente négative et que vous pouvez vendre exactement 100 paniers si vous demandez 10 € par unité.</p>`,
  parts:[
   { q:`<b>a)</b> Tracez un graphique de l’offre et de la demande indiquant le prix d’équilibre.`, f:[["P* (€)",10]], sol:`<p>Qo = 100 à tout prix, et Qd = 100 quand P = 10 : <b>P* = 10 €</b>.</p>` },
   { q:`<b>b)</b> Vous pensez que l’élasticité de la demande de fraises est égale à −0,5 au prix de 10 € le panier. Vous vous apercevez soudain que 10 de vos paniers sont avariés et ne peuvent être vendus. Tracez la nouvelle courbe d’offre. Quel est le nouveau prix d’équilibre des fraises ?`, f:[["P*’ (€)",12]], sol:`<p>L’offre passe de 100 à 90. Au prix de 10 €, il y a une demande excédentaire de 10 : Qd doit reculer de <b>10 %</b>.</p><p>ΔP = − 10 / − 0,5 = <b>+ 20 %</b> → 10 × 1,2 = <b>12 €</b>.</p>` }],
  graph:{xmax:140,ymax:18,xs:20,ys:4,curves:[{a:150,b:-5,k:"D",l:"D"},{a:100,b:0,k:"O",l:"O"},{a:90,b:0,k:"O2",l:"O’"}],pts:[[100,10,"E"],[90,12,"E’"]]},
  reflex:"Offre verticale : c’est la demande seule qui fixe le prix." },

{ id:"s4-a2", src:"S", session:SY, ref:"Supplément partie 2, Application 2", cor:"Corrigé officiel du syllabus", themes:["ela"], type:"calc", minutes:6,
  q:`<p>Le tableau suivant présente les dépenses totales et le revenu d’un ménage sur une période de 2 ans.</p><table><tr><th></th><th>Année 1</th><th>Année 2</th></tr><tr><th>Revenu</th><td>100 €</td><td>200 €</td></tr><tr><th>Bien A</th><td>30 €</td><td>50 €</td></tr><tr><th>Bien B</th><td>30 €</td><td>70 €</td></tr><tr><th>Bien C</th><td>25 €</td><td>20 €</td></tr><tr><th>Bien D</th><td>15 €</td><td>60 €</td></tr></table>`,
  parts:[{ q:`<b>a) et b)</b> Calculez l’élasticité de la demande par rapport au revenu pour chaque bien, puis classez-les en biens normaux ou inférieurs. Deux décimales suffisent.`, f:[["Bien A",0.67],["Bien B",1.33],["Bien C (avec signe)",-0.2],["Bien D",3]],
     sol:`<p>Le revenu double : + 100 %. L’élasticité est donc simplement la variation relative de la dépense (à prix constants).</p><ul><li>A : 20/30 = <b>+ 2/3</b> → normal</li><li>B : 40/30 = <b>+ 4/3</b> → normal</li><li>C : − 5/25 = <b>− 1/5</b> → inférieur</li><li>D : 45/15 = <b>+ 3</b> → normal</li></ul>` }],
  reflex:"Une part de budget qui recule ne suffit pas à faire un bien inférieur : il faut que la consommation elle-même baisse." },

{ id:"s4-a3", src:"S", session:SY, ref:"Supplément partie 2, Application 3", cor:"Corrigé officiel du syllabus", themes:["ela","rt"], type:"calc", minutes:6,
  q:`<p>Reprenez la demande mensuelle de T-shirts (en millions) :</p><table><tr><th>Prix (€)</th><td>8</td><td>7</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td></tr><tr><th>Qd</th><td>6</td><td>8</td><td>10</td><td>12</td><td>14</td><td>16</td><td>18</td><td>20</td></tr></table>`,
  parts:[
   { q:`<b>a)</b> Calculez l’élasticité prix de la demande si le prix passe de 5 à 7 €. Est-ce élastique ou non ?`, f:[["Élasticité (avec signe)",-0.83]], sol:`<p>P : 5 → 7 = + 40 %. Qd : 12 → 8 = − 33,3 %. ε = − 33,3/40 = <b>− 0,83</b> : demande <b>inélastique</b>.</p>` },
   { q:`<b>b)</b> En faisant référence uniquement à la dépense totale des consommateurs, indiquez si la demande est élastique ou inélastique lorsque le prix passe de 7 à 8 €, puis de 3 à 4 €.`, f:[["DT à 7 €",56],["DT à 8 €",48],["DT à 3 €",48],["DT à 4 €",56]], sol:`<p>7 → 8 € : DT passe de 56 à 48. P ↑ et DT ↓ : demande <b>élastique</b>.</p><p>3 → 4 € : DT passe de 48 à 56. P ↑ et DT ↑ : demande <b>inélastique</b>.</p>` }],
  reflex:"Test rapide sans calcul d’élasticité : P et DT en sens contraire = élastique, dans le même sens = inélastique." }
);

/* ---------- TYPE PROF (inédits) ---------- */
const TP = "Type Prof";
Q.push(
{ id:"p1", src:"P", session:TP, ref:"Anticipations", cor:"Question inédite", themes:["ant","equ"], type:"qcm",
  q:`<p>Les acheteurs et les vendeurs de smartphones s’attendent à ce que leur prix baisse fortement le mois prochain. Que se produit-il <b>toujours</b> aujourd’hui sur ce marché ?</p>`,
  opts:["Le prix augmente","Le prix diminue","La quantité augmente","La quantité diminue"], ans:1,
  sol:`<p>Acheteurs : ils attendent → D vers la gauche. Vendeurs : ils écoulent maintenant → O vers la droite. Les deux font <b>baisser le prix</b>. Sur la quantité, les effets s’opposent.</p>`,
  why:["Ce serait l’effet d’une hausse attendue.","Bonne réponse : l’anticipation se réalise d’elle-même.","Seulement si l’offre bouge plus que la demande.","Seulement si la demande bouge plus que l’offre."],
  reflex:"Prix attendu en baisse → prix d’aujourd’hui en baisse. La spéculation est autoréalisatrice." },
{ id:"p2", src:"P", session:TP, ref:"Surplus du consommateur", cor:"Question inédite", themes:["equ"], type:"qcm",
  q:`<p>Sur un marché, Qd = 100 − 10P et Qo = − 20 + 20P. Que vaut le surplus du consommateur à l’équilibre ?</p>`,
  opts:["360 €","240 €","180 €","90 €"], ans:2,
  sol:`<p>Équilibre : 120 = 30P → P* = 4, Q* = 60. La demande s’annule à P = 10.</p><p>Surplus du consommateur = triangle sous D, au-dessus de P* : (10 − 4) × 60 / 2 = <b>180 €</b>.</p>`,
  why:["Oubli de la division par 2.","C’est la recette totale : 4 × 60.","Bonne réponse.","C’est le surplus du producteur : (4 − 1) × 60 / 2."],
  graph:{xmax:110,ymax:11,xs:20,ys:2,fill:[[0,4],[60,4],[0,10]],curves:[{a:100,b:-10,k:"D",l:"D"},{a:-20,b:20,k:"O",l:"O"}],pts:[[60,4,"E"]]},
  reflex:"Surplus du consommateur : (prix où Qd = 0 moins P*) × Q* / 2. Ne pas oublier le ½." },
{ id:"p3", src:"P", session:TP, ref:"Élasticité en un point", cor:"Question inédite", themes:["ela"], type:"qcm",
  q:`<p>La demande d’un bien est Qd = 200 − 10P. Que vaut l’élasticité-prix de la demande au prix de 15 € ?</p>`,
  opts:["− 0,33","− 1,50","− 3,00","− 10,00"], ans:2,
  sol:`<p>Q = 200 − 150 = 50. ε = pente × P/Q = − 10 × 15/50 = <b>− 3</b>.</p>`,
  why:["C’est l’inverse de l’élasticité : 1/3 au lieu de 3.","Quantité mal calculée (100 au lieu de 50).","Bonne réponse.","C’est la pente, pas l’élasticité."],
  reflex:"Pente ≠ élasticité. ε = pente × P/Q." },
{ id:"p4", src:"P", session:TP, ref:"Recette maximale", cor:"Question inédite", themes:["rt","ela"], type:"qcm",
  q:`<p>La demande adressée à un producteur est Qd = 120 − 4P. À quel prix sa recette totale est-elle maximale ?</p>`,
  opts:["10 €","15 €","20 €","30 €"], ans:1,
  sol:`<p>RT est maximale quand |ε| = 1 : 4P/(120 − 4P) = 1 → 8P = 120 → <b>P = 15 €</b>. RT = 15 × 60 = 900 €.</p><p>Contrôle : à 10 €, RT = 800 ; à 20 €, RT = 800.</p>`,
  why:["RT = 800 € : la demande y est inélastique, il faut monter le prix.","Bonne réponse.","RT = 800 € : la demande y est élastique, il faut baisser le prix.","À 30 €, plus personne n’achète : RT = 0."],
  reflex:"Demande linéaire : RT maximale à la moitié du prix qui annule la demande." },
{ id:"p5", src:"P", session:TP, ref:"Méthode des arcs", cor:"Question inédite", themes:["ela"], type:"qcm",
  q:`<p>Le prix d’un bien passe de 8 € à 12 €, et la quantité demandée de 60 à 40 unités. Que vaut l’élasticité-prix calculée par la <b>méthode des arcs</b> ?</p>`,
  opts:["− 1,50","− 0,67","− 0,40","− 1,00"], ans:3,
  sol:`<p>On divise par les moyennes : ΔQ/Q moyen = − 20/50 = − 0,4 ; ΔP/P moyen = 4/10 = 0,4. ε = <b>− 1</b>.</p><p>La dépense totale le confirme : 8 × 60 = 12 × 40 = 480 €.</p>`,
  why:["Rapport renversé avec les valeurs de départ (50 % / 33 %).","C’est l’élasticité-point, avec les valeurs de départ (− 33 % / 50 %).","C’est seulement la variation relative de la quantité.","Bonne réponse."],
  reflex:"Arcs = points moyens. Le résultat est le même à l’aller et au retour." },
{ id:"p6", src:"P", session:TP, ref:"Le côté court", cor:"Question inédite", themes:["equ"], type:"qcm",
  q:`<p>Sur un marché, Qd = 80 − 5P et Qo = − 10 + 10P. Le prix est momentanément de 4 €. Combien d’unités sont réellement échangées ?</p>`,
  opts:["30 unités","45 unités","50 unités","60 unités"], ans:0,
  sol:`<p>À 4 € : Qd = 60, Qo = 30. On ne peut pas vendre plus que ce qui est produit : <b>30 unités</b> échangées, pénurie de 30.</p>`,
  why:["Bonne réponse.","C’est la moyenne de Qd et Qo, sans signification.","C’est la quantité d’équilibre (à 6 €).","C’est la quantité demandée, que l’offre ne peut satisfaire."],
  reflex:"Hors équilibre, le côté court décide : quantité échangée = la plus petite de Qd et Qo." },
{ id:"p7", src:"P", session:TP, ref:"Court et long terme", cor:"Question inédite", themes:["ant","equ"], type:"qcm",
  q:`<p>La demande de vélos électriques augmente durablement. Par rapport à l’équilibre de long terme, l’équilibre de court terme présente :</p>`,
  opts:["un prix plus élevé et une quantité plus faible","un prix plus élevé et une quantité plus élevée","un prix plus faible et une quantité plus faible","un prix plus faible et une quantité plus élevée"], ans:0,
  sol:`<p>À court terme, les producteurs ne peuvent guère augmenter leur production : l’ajustement passe par le <b>prix</b>. À long terme, l’offre s’adapte : la quantité augmente et le prix redescend en partie.</p>`,
  why:["Bonne réponse.","La quantité n’a pas encore eu le temps de s’adapter.","Le prix réagit au contraire fortement à court terme.","C’est la description du long terme."],
  reflex:"Court terme = prix. Long terme = quantités." },
{ id:"p8", src:"P", session:TP, ref:"Élasticité de l’offre", cor:"Question inédite", themes:["ela","off"], type:"qcm",
  q:`<p>L’offre d’un producteur est Qo = 5P. Que vaut l’élasticité-prix de son offre au prix de 8 € ?</p>`,
  opts:["0,2","1","5","40"], ans:1,
  sol:`<p>Qo = 40. ε = 5 × 8/40 = <b>1</b>. Une offre qui passe par l’origine a une élasticité de 1 à tous les prix.</p>`,
  why:["C’est l’inverse de la pente.","Bonne réponse.","C’est la pente.","C’est la quantité offerte."],
  reflex:"Même formule pour l’offre : pente × P/Q, mais le signe est positif." },
{ id:"p9", src:"P", session:TP, ref:"Élasticité-revenu", cor:"Question inédite", themes:["ela","dem"], type:"qcm",
  q:`<p>Le revenu d’un ménage passe de 2.000 € à 2.500 €, et sa consommation mensuelle de pâtes de 40 à 30 paquets, à prix inchangés. Que valent l’élasticité-revenu et la nature du bien ?</p>`,
  opts:["− 1,25 et bien inférieur","+ 1,00 et bien normal","− 0,80 et bien inférieur","− 1,00 et bien inférieur"], ans:3,
  sol:`<p>ΔQ = − 10/40 = − 25 %. ΔRev = 500/2.000 = + 25 %. ε = <b>− 1</b>, négatif : <b>bien inférieur</b>.</p>`,
  why:["Revenu rapporté à la valeur finale (500/2.500 = 20 %) au lieu de la valeur initiale.","Bonne valeur absolue, mais la quantité baisse quand le revenu monte.","Rapport renversé avec une base fausse (20 % / 25 %).","Bonne réponse."],
  reflex:"Base = valeur initiale. Et le signe se lit directement : sens contraire = bien inférieur." },
{ id:"p10", src:"P", session:TP, ref:"Élasticité croisée et recette", cor:"Question inédite", themes:["ela","rt"], type:"qcm",
  q:`<p>Vous vendez 200 paires de baskets à 20 €. Votre concurrent baisse son prix de 10 %. L’élasticité croisée de votre demande à son prix vaut 1,5 en valeur absolue. Vous gardez votre prix. Quelle est votre nouvelle recette totale ?</p>`,
  opts:["3.400 €","3.600 €","4.000 €","4.600 €"], ans:0,
  sol:`<p>Concurrent = substitut : ε = + 1,5. ΔQ = 1,5 × (− 10 %) = − 15 % → 170 paires. RT = 20 × 170 = <b>3.400 €</b>.</p>`,
  why:["Bonne réponse.","On a appliqué − 10 % sans l’élasticité.","C’est la recette de départ : votre prix n’a pas changé, mais votre demande si.","Erreur de signe : + 15 % au lieu de − 15 %."],
  reflex:"Substituts : la quantité suit le prix de l’autre, à la baisse aussi." },
{ id:"p11", src:"P", session:TP, ref:"Choc d’offre et recette", cor:"Question inédite", themes:["rt","ela","equ"], type:"qcm",
  q:`<p>La sécheresse détruit une partie de la récolte de blé. La demande de blé est très inélastique par rapport au prix. Que deviennent les recettes totales de l’ensemble des agriculteurs ?</p>`,
  opts:["Elles diminuent fortement","Elles restent constantes","Elles augmentent","Elles deviennent nulles"], ans:2,
  sol:`<p>O vers la gauche → P ↑. Demande inélastique : le prix monte, en %, plus que la quantité ne baisse. RT suit le prix : elle <b>augmente</b>.</p>`,
  why:["Ce serait le cas avec une demande élastique.","Ce serait le cas avec une élasticité unitaire.","Bonne réponse : la mauvaise récolte enrichit le secteur dans son ensemble.","Il faudrait que plus personne n’achète."],
  reflex:"Choc d’offre + demande inélastique = gros effet prix, donc RT dans le sens du prix." },
{ id:"p12", src:"P", session:TP, ref:"Le long ou déplacement", cor:"Question inédite", themes:["dem","equ"], type:"qcm",
  q:`<p>Une gelée détruit des plantations de café. Comment réagit le côté <b>demande</b> du marché du café ?</p>`,
  opts:["La courbe de demande se déplace à gauche","La courbe de demande se déplace à droite","La quantité demandée baisse le long de la courbe","La quantité demandée monte le long de la courbe"], ans:2,
  sol:`<p>La gelée est un choc d’<b>offre</b> : O vers la gauche, P ↑. La demande ne se déplace pas ; les acheteurs remontent <b>le long</b> de leur courbe et la quantité demandée baisse.</p>`,
  why:["Aucun déterminant de la demande n’a changé, à part le prix du café.","Même remarque : seule l’offre se déplace.","Bonne réponse.","Il faudrait que le prix du café baisse."],
  reflex:"Choc d’offre : l’équilibre glisse le long de la demande. Choc de demande : le long de l’offre." },
{ id:"p13", src:"P", session:TP, ref:"Anticipations stabilisatrices", cor:"Question inédite", themes:["ant"], type:"qcm",
  q:`<p>Une récolte exceptionnelle fait baisser le prix du cacao. Les agents jugent cette baisse <b>temporaire</b>. Quelle réaction observe-t-on aujourd’hui ?</p>`,
  opts:["La demande diminue et l’offre augmente","La demande et l’offre augmentent","La demande et l’offre diminuent","La demande augmente et l’offre diminue"], ans:3,
  sol:`<p>Baisse jugée temporaire = remontée attendue. Les acheteurs profitent du prix bas (D vers la droite), les vendeurs attendent (O vers la gauche). Le prix remonte : anticipation <b>stabilisatrice</b>.</p>`,
  why:["C’est la réaction si l’on attend une nouvelle baisse (déstabilisatrice).","Les vendeurs n’ont pas intérêt à vendre plus avant la remontée.","Les acheteurs ont au contraire intérêt à acheter tout de suite.","Bonne réponse."],
  reflex:"Demande-toi : quel prix attendent-ils demain ? Plus haut : acheteurs +, vendeurs −." },
{ id:"p14", src:"P", session:TP, ref:"Élasticité le long d’une droite", cor:"Question inédite", themes:["ela"], type:"qcm",
  q:`<p>On descend le long d’une droite de demande, vers des prix de plus en plus bas. Comment évolue l’élasticité-prix en valeur absolue ?</p>`,
  opts:["Elle reste constante","Elle augmente sans cesse","Elle devient infinie","Elle diminue sans cesse"], ans:3,
  sol:`<p>|ε| = |pente| × P/Q. La pente est constante, mais P diminue et Q augmente : P/Q, donc |ε|, <b>diminue</b>. Avec Qd = 50 − 5P : 4 à P = 8, puis 1,5, puis 0,67, puis 0,25 à P = 2.</p>`,
  why:["C’est la pente qui est constante, pas l’élasticité.","C’est ce qui se passe en remontant la droite.","Elle tend vers l’infini tout en haut, quand Q tend vers 0.","Bonne réponse."],
  reflex:"En haut de la droite : élastique. Au milieu : 1. En bas : inélastique." },
{ id:"p15", src:"P", session:TP, ref:"Application en trois temps", cor:"Question inédite, construite sur le modèle de 2007, 2010 et 2025", themes:["equ","ela","dem","off"], type:"calc", minutes:20,
  q:`<p>Vous vendez des casques audio. La quantité demandée est nulle au prix de 30 € et elle se modifie, en valeur absolue, de 20 casques chaque fois que le prix diminue d’un euro. Au prix de 15 €, vous constatez un surplus de 350 casques. La pente de votre droite d’offre est constante et vaut 50 en valeur absolue.</p>`,
  parts:[
   { q:`<b>1.</b> Déterminez les fonctions de demande et d’offre, puis l’équilibre « E ».`, f:[["Qd : intercept",600],["Qd : pente (avec signe)",-20],["Qo : intercept (avec signe)",-100],["Qo : pente",50],["P* (€)",10],["Q* (casques)",400]],
     sol:`<p>0 = a − 20 × 30 → <b>Qd = 600 − 20P</b>. À 15 € : Qd = 300, donc Qo = 300 + 350 = 650. 650 = c + 50 × 15 → <b>Qo = − 100 + 50P</b>.</p><p>700 = 70P → <b>P* = 10 €, Q* = 400</b>.</p>` },
   { q:`<b>2.</b> À partir de « E », le prix des abonnements de streaming musical, que vos clients utilisent avec leur casque, augmente de 50 %. L’élasticité croisée vaut 0,7 en valeur absolue au point « E » et la demande se déplace parallèlement. Trouvez « E’ ».`, f:[["Qd’ : intercept",460],["P*’ (€)",8],["Q*’ (casques)",300]],
     sol:`<p>Utilisés <b>avec</b> le casque : complémentaires, élasticité <b>− 0,7</b>. ΔQd = − 35 % de 400 = <b>− 140</b>.</p><p><b>Qd’ = 460 − 20P</b>. 560 = 70P → <b>P*’ = 8 €, Q*’ = 300</b>.</p>` },
   { q:`<b>3.</b> À partir de « E’ », le prix des batteries que vous intégrez aux casques passe de 90 € à 55 € le lot. La pente de la relation entre quantité offerte et prix des batteries est constante et vaut 2 en valeur absolue. Trouvez « E’’ ».`, f:[["Qo’ : intercept (avec signe)",-30],["P*’’ (€)",7],["Q*’’ (casques)",320]],
     sol:`<p>Coût de production : pente <b>− 2</b>. ΔQo = − 2 × (55 − 90) = <b>+ 70</b>.</p><p><b>Qo’ = − 30 + 50P</b>. 490 = 70P → <b>P*’’ = 7 €, Q*’’ = 320</b>.</p>` }],
  graph:{xmax:650,ymax:16,xs:100,ys:2,curves:[{a:600,b:-20,k:"D",l:"D"},{a:460,b:-20,k:"D2",l:"D’"},{a:-100,b:50,k:"O",l:"O"},{a:-30,b:50,k:"O2",l:"O’"}],pts:[[400,10,"E"],[300,8,"E’"],[320,7,"E’’"]]},
  reflex:"Cette fois le bien lié est complémentaire et le coût baisse : la méthode est la même, seuls les signes changent." }
);

/* ===== SYNTHÈSE ===== hy = haut rendement (tombe souvent) ; d = détail masquable */
const G = {
  eq:{schema:true,xmax:10,ymax:10,curves:[{a:11,b:-1,k:"D",l:"D"},{a:-1,b:1,k:"O",l:"O"}],pts:[[5,6,"E"]]},
  dp:{t:"Choc positif de demande : P ↑ Q ↑",schema:true,xmax:10,ymax:10,curves:[{a:9,b:-1,k:"D",l:"D"},{a:13,b:-1,k:"D2",l:"D’"},{a:0,b:1,k:"O",l:"O"}],pts:[[4.5,4.5,"E"],[6.5,6.5,"E’"]]},
  dm:{t:"Choc négatif de demande : P ↓ Q ↓",schema:true,xmax:10,ymax:10,curves:[{a:13,b:-1,k:"D",l:"D"},{a:9,b:-1,k:"D2",l:"D’"},{a:0,b:1,k:"O",l:"O"}],pts:[[6.5,6.5,"E"],[4.5,4.5,"E’"]]},
  op:{t:"Choc positif d’offre : P ↓ Q ↑",schema:true,xmax:10,ymax:10,curves:[{a:11,b:-1,k:"D",l:"D"},{a:-2,b:1,k:"O",l:"O"},{a:2,b:1,k:"O2",l:"O’"}],pts:[[4.5,6.5,"E"],[6.5,4.5,"E’"]]},
  om:{t:"Choc négatif d’offre : P ↑ Q ↓",schema:true,xmax:10,ymax:10,curves:[{a:11,b:-1,k:"D",l:"D"},{a:2,b:1,k:"O",l:"O"},{a:-2,b:1,k:"O2",l:"O’"}],pts:[[6.5,4.5,"E"],[4.5,6.5,"E’"]]},
  sp:{xmax:110,ymax:11,xs:20,ys:2,fill:[[0,4],[60,4],[0,10]],fill2:[[0,4],[60,4],[0,1]],curves:[{a:100,b:-10,k:"D",l:"D"},{a:-20,b:20,k:"O",l:"O"}],pts:[[60,4,"E"]]},
  li:{xmax:55,ymax:11,xs:10,ys:2,curves:[{a:50,b:-5,k:"D",l:"D"}],pts:[[10,8,"|ε| = 4"],[25,5,"|ε| = 1"],[40,2,"|ε| = 0,25"]]},
  ct:{t:"Choc positif de demande : A, B (court terme), C (long terme)",schema:true,xmax:10,ymax:10,curves:[{a:7,b:-1,k:"D",l:"D"},{a:11,b:-1,k:"D2",l:"D’"},{a:2.4,b:0.4,k:"O",l:"O CT"},{a:-5.1,b:2.7,k:"O2",l:"O LT"}],pts:[[3.7,3.3,"A"],[4.86,6.14,"B"],[6.65,4.35,"C"]]}
};
const SYN = [
 { t:"0. Le vocabulaire du marché", items:[
  { h:"Marché et marché concurrentiel", d:`<p><b>Marché</b> : groupe d’acheteurs et de vendeurs d’un bien ou service particulier.</p><p><b>Marché concurrentiel</b> : tellement d’acheteurs et de vendeurs que chacun a un impact négligeable sur le prix.</p>` },
  { h:"Agent économique et « tacepa »", d:`<p><b>Agent économique</b> : individu, entreprise ou organisation dont les décisions ont un impact sur l’économie.</p><p><b>Tacepa</b> : toutes autres choses étant égales par ailleurs. On ne fait varier qu’une cause à la fois.</p>` } ]},
 { t:"1. La demande", items:[
  { h:"Quantité demandée ou demande ?", hy:1, d:`<p><b>Quantité demandée</b> : quantité qu’on désire <b>et</b> qu’on est capable d’acheter, à un prix donné, selon ses préférences et son budget. C’est un <b>point</b>.</p><p><b>Demande</b> : l’ensemble des quantités demandées aux différents prix, tacepa, à un moment donné. C’est la <b>courbe</b>.</p><p>Demande du marché = somme des quantités individuelles à chaque prix. La demande est aussi la courbe de bénéfice marginal.</p>` },
  { h:"Loi de la demande : pourquoi P ↑ fait Qd ↓", hy:1, d:`<ul><li><b>Effet revenu</b> : le pouvoir d’achat diminue. Il réduit Qd pour un bien normal, l’augmente pour un bien inférieur.</li><li><b>Effet substitution</b> : le bien devient relativement plus cher que les autres. Il réduit toujours Qd.</li></ul><p>Exemple du cours (pommes de terre) :</p><table><tr><th>P (€)</th><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><th>Qd</th><td>700</td><td>500</td><td>350</td><td>200</td><td>100</td></tr><tr><th>Qo</th><td>100</td><td>200</td><td>350</td><td>530</td><td>700</td></tr></table>` },
  { h:"Déterminants de la demande", hy:1, d:`<table><tr><th>Déterminant</th><th>S’il augmente</th></tr><tr><td>Goûts, envie, publicité</td><td>D → droite</td></tr><tr><td>Prix d’un substitut</td><td>D → droite</td></tr><tr><td>Prix d’un complémentaire</td><td>D → gauche</td></tr><tr><td>Revenu, bien normal</td><td>D → droite</td></tr><tr><td>Revenu, bien inférieur</td><td>D → gauche</td></tr><tr><td>Prix futur anticipé</td><td>D → droite aujourd’hui</td></tr><tr><td>Nombre de demandeurs</td><td>D → droite</td></tr></table>` },
  { h:"Le long de la courbe ou déplacement de la courbe", hy:1, d:`<p><b>Prix du bien</b> → mouvement <b>le long</b> de la courbe. <b>Toute autre variable</b> → <b>déplacement</b> de la courbe. La règle vaut aussi pour l’offre.</p><p>Test : la variable est-elle sur un axe du graphique ? Si oui, le long. Si non, déplacement.</p>` },
  { h:"Écrire la fonction de demande", hy:1, d:`<p><b>Qd = a + bP</b>, avec a = Qd quand P = 0 (intercept) et b = ΔQd/ΔP, toujours <b>négatif</b>.</p><p>Exemple : Qd = 10.000 − 200P.</p><p>Méthode : 1) la pente, avec son signe ; 2) un point connu pour trouver a.</p>` } ]},
 { t:"2. L’offre", items:[
  { h:"Quantité offerte, offre et loi de l’offre", d:`<p>La <b>quantité offerte</b> dépend des recettes et des coûts. L’<b>offre</b> est l’ensemble des quantités offertes aux différents prix : c’est la courbe de coût marginal.</p><p>P ↑ → produire devient plus profitable → <b>Qo ↑</b>.</p>` },
  { h:"Déterminants de l’offre", hy:1, d:`<table><tr><th>Déterminant</th><th>S’il augmente</th></tr><tr><td>Coûts de production</td><td>O → gauche</td></tr><tr><td>Progrès technique</td><td>O → droite</td></tr><tr><td>Profitabilité d’un substitut de production (l’un ou l’autre)</td><td>O → gauche</td></tr><tr><td>Profitabilité d’un complémentaire de production (l’un et l’autre)</td><td>O → droite</td></tr><tr><td>Chocs aléatoires défavorables (climat, conflit)</td><td>O → gauche</td></tr><tr><td>Prix futur anticipé par les offreurs</td><td>O → gauche aujourd’hui</td></tr><tr><td>Nombre d’offreurs</td><td>O → droite</td></tr></table>` },
  { h:"Écrire la fonction d’offre", hy:1, d:`<p><b>Qo = c + dP</b>, avec d <b>positif</b>. L’intercept c est souvent négatif : il faut un prix minimum pour produire.</p><p>Exemple : Qo = − 500 + 1.000P n’a de sens que pour P ≥ 0,5. Une baisse de coûts peut changer l’intercept et la pente : Qo = − 300 + 1.500P (P ≥ 0,2).</p>` } ]},
 { t:"3. L’équilibre et les chocs", items:[
  { h:"Équilibre, surplus et pénurie", hy:1, d:`<p><b>Équilibre</b> : Qd = Qo. Dans l’exemple des pommes de terre : 6 € et 350.</p><ul><li>P trop haut (8 €) : Qo − Qd = 530 − 200 = <b>surplus de 330</b> → P ↓, Qd ↑, Qo ↓.</li><li>P trop bas (4 €) : Qd − Qo = 500 − 200 = <b>pénurie de 300</b> → P ↑, Qd ↓, Qo ↑.</li></ul>`, g:["eq"] },
  { h:"Le côté court détermine l’échange", d:`<p>Hors équilibre, la quantité réellement échangée est la <b>plus petite</b> de Qd et Qo. À 4 €, 200 ; à 8 €, 200 aussi.</p>` },
  { h:"Surplus du consommateur et du producteur", d:`<p><b>Consommateur</b> : aire sous la demande et au-dessus du prix. <b>Producteur</b> : aire sous le prix et au-dessus de l’offre. En concurrence parfaite, avec des droites, ce sont des triangles : base × hauteur / 2.</p><p>Exemple avec Qd = 100 − 10P et Qo = − 20 + 20P : consommateur 6 × 60 / 2 = 180, producteur 3 × 60 / 2 = 90.</p>`, g:["sp"] },
  { h:"Les 4 chocs simples", hy:1, d:`<table><tr><th>Choc</th><th>Au prix initial</th><th>P*</th><th>Q*</th><th>L’équilibre glisse le long de</th></tr><tr><td>Demande +</td><td>Pénurie</td><td>↑</td><td>↑</td><td>l’offre</td></tr><tr><td>Demande −</td><td>Surplus</td><td>↓</td><td>↓</td><td>l’offre</td></tr><tr><td>Offre +</td><td>Surplus</td><td>↓</td><td>↑</td><td>la demande</td></tr><tr><td>Offre −</td><td>Pénurie</td><td>↑</td><td>↓</td><td>la demande</td></tr></table><p class="note">La dia 37 du cours dit qu’après un choc négatif d’offre on se déplace « le long de la courbe d’offre » : elle décrit le trajet de retour vers l’équilibre, sur la nouvelle offre. D’un équilibre à l’autre, on glisse bien le long de la demande, comme le confirme le tableau du syllabus (p. 26).</p>`, g:["dp","dm","op","om"] },
  { h:"Les doubles chocs", hy:1, d:`<table><tr><th>Chocs</th><th>P*</th><th>Q*</th></tr><tr><td>D + et O +</td><td>?</td><td>↑</td></tr><tr><td>D − et O −</td><td>?</td><td>↓</td></tr><tr><td>D + et O −</td><td>↑</td><td>?</td></tr><tr><td>D − et O +</td><td>↓</td><td>?</td></tr></table><p>Même sens : la quantité est certaine. Sens contraire : le prix est certain. L’autre variable dépend de l’ampleur des déplacements.</p>` } ]},
 { t:"4. Les élasticités", items:[
  { h:"Définition générale", hy:1, d:`<p><b>ε = ΔA % / ΔB %</b> : de combien de % varie A quand B varie de 1 %. Élasticité-point : la base des pourcentages est la <b>valeur initiale</b>.</p>` },
  { h:"Élasticité-prix de la demande", hy:1, d:`<p>ε = ΔQd % / ΔP % = <b>pente × P/Q</b>. Toujours négative, souvent donnée en valeur absolue.</p><p>Exemple : carottes de 1 à 1,2 € (+ 20 %), de 1.000 à 800 (− 20 %) : ε = − 1.</p><table><tr><th>|ε|</th><th>Nom</th><th>Courbe</th></tr><tr><td>0</td><td>Parfaitement inélastique</td><td>Verticale</td></tr><tr><td>&lt; 1</td><td>Inélastique</td><td>Plutôt raide</td></tr><tr><td>1</td><td>Unitaire</td><td>DT constante</td></tr><tr><td>&gt; 1</td><td>Élastique</td><td>Plutôt plate</td></tr><tr><td>∞</td><td>Parfaitement élastique</td><td>Horizontale</td></tr></table>` },
  { h:"Ce qui rend une demande élastique", hy:1, d:`<ul><li>Des <b>substituts</b> nombreux et proches</li><li>Une grande <b>part du revenu</b> consacrée au bien</li><li>Du <b>temps</b> pour s’adapter</li></ul><p>Les trois augmentent l’élasticité.</p>` },
  { h:"Élasticité et choc d’offre", d:`<p>Demande <b>élastique</b> : un choc d’offre agit surtout sur la <b>quantité</b>. Demande <b>inélastique</b> : il agit surtout sur le <b>prix</b>.</p>` },
  { h:"Élasticité et dépense totale", hy:1, d:`<p>DT du consommateur = RT du producteur = P × Q.</p><table><tr><th></th><th>P ↑</th><th>P ↓</th></tr><tr><td>Élastique</td><td>DT ↓</td><td>DT ↑</td></tr><tr><td>Unitaire</td><td>DT constante</td><td>DT constante</td></tr><tr><td>Inélastique</td><td>DT ↑</td><td>DT ↓</td></tr></table><p>Exemples du cours, au départ de 4 € et 20 unités : à 5 € et 10 unités, DT passe de 80 à 50 (|ε| = 2) ; à 8 € et 15 unités, de 80 à 120 (|ε| = 0,25).</p>` },
  { h:"Le long d’une droite, l’élasticité varie", hy:1, d:`<p>La pente est constante, pas l’élasticité. Pour Qd = 50 − 5P :</p><table><tr><th>P</th><td>8</td><td>6</td><td>5</td><td>4</td><td>2</td></tr><tr><th>Q</th><td>10</td><td>20</td><td>25</td><td>30</td><td>40</td></tr><tr><th>|ε|</th><td>4</td><td>1,5</td><td>1</td><td>0,67</td><td>0,25</td></tr><tr><th>RT</th><td>80</td><td>120</td><td>125</td><td>120</td><td>80</td></tr></table><p>RT est maximale là où |ε| = 1.</p>`, g:["li"] },
  { h:"Méthode des arcs", d:`<p>On rapporte chaque variation à la <b>moyenne</b> des deux valeurs. De (40 ; 20 €) à (100 ; 8 €) : (60/70) / (− 12/14) = <b>− 1</b>. Le résultat est le même dans les deux sens.</p>` },
  { h:"Courbe isoélastique", d:`<p>L’élasticité y est la même partout. Exemple du cours, ε = − 1 : P 50, 40, 30, 20, 10 et Qd 10, 12, 15, 20, 30.</p><p class="note">Dans ce tableau, l’élasticité-point vaut bien − 1 à chaque étape, mais P × Q donne 500, 480, 450, 400, 300. La dépense totale n’est rigoureusement constante qu’avec la méthode des arcs (ou de très petites variations). À l’examen, suis la méthode du cours.</p>` },
  { h:"Élasticité de l’offre", d:`<p>Toujours <b>positive</b>. Elle est plus forte quand les coûts évoluent peu avec la production, et à long terme.</p><p>Règle du producteur : produire tant que P ≥ coût marginal. Prix de 10 à 12 € : l’entreprise dont les coûts marginaux sont 10 ; 10,5 ; 11 ; 11,5 ; 12 passe de 1 à 5 unités, celle à 10 ; 11 ; 12 de 1 à 3 seulement.</p>` },
  { h:"Élasticité-revenu", hy:1, d:`<p>ε = ΔQd % / ΔRevenu %. <b>Positive : bien normal. Négative : bien inférieur.</b></p><p>Intérêt : prédire l’évolution de son marché quand les revenus changent.</p>` },
  { h:"Élasticité croisée", hy:1, d:`<p>ε = ΔQd de X % / ΔP de Y %.</p><ul><li><b>Positive</b> : substituts (X <b>ou</b> Y)</li><li><b>Négative</b> : complémentaires (X <b>et</b> Y)</li><li><b>Nulle</b> : indépendants (beurre et T-shirt)</li></ul><p>Intérêt : fixer son prix de façon stratégique et mesurer l’influence du prix des concurrents.</p>` } ]},
 { t:"5. Le temps et les anticipations", items:[
  { h:"Court terme et long terme", hy:1, d:`<p><b>Court terme</b> : ajustement surtout par les <b>prix</b>. <b>Long terme</b> : surtout par les <b>quantités</b>, car les courbes deviennent plus élastiques.</p><p>Choc positif de demande : de A à B, le prix bondit ; puis de B à C, la production suit et le prix redescend en partie.</p>`, g:["ct"] },
  { h:"Anticiper un prix, c’est agir aujourd’hui", hy:1, d:`<table><tr><th>Prix attendu demain</th><th>Acheteurs</th><th>Vendeurs</th><th>Prix aujourd’hui</th></tr><tr><td>Hausse</td><td>D → droite</td><td>O → gauche</td><td>↑</td></tr><tr><td>Baisse</td><td>D → gauche</td><td>O → droite</td><td>↓</td></tr></table><p><b>Spéculation</b> : prévoir le futur pour décider aujourd’hui. Elle est souvent <b>autoréalisatrice</b>.</p>` },
  { h:"Stabilisatrices ou déstabilisatrices", hy:1, d:`<p><b>Stabilisatrices</b> : le choc est jugé <b>temporaire</b>, on attend un retour en arrière. La variation de prix est <b>atténuée</b>.</p><p><b>Déstabilisatrices</b> : on pense que le mouvement va <b>continuer</b>. La variation de prix est <b>accentuée</b>.</p><table><tr><th>Choc</th><th>Stabilisatrices</th><th>Déstabilisatrices</th></tr><tr><td>Le prix a monté</td><td>D gauche, O droite, P redescend</td><td>D droite, O gauche, P monte encore</td></tr><tr><td>Le prix a baissé</td><td>D droite, O gauche, P remonte</td><td>D gauche, O droite, P baisse encore</td></tr></table>` } ]},
 { t:"6. La méthode de l’application à 6 points", items:[
  { h:"Étape 1 : trouver les deux fonctions", hy:1, d:`<ol><li>Mets les signes : pente de demande négative, pente d’offre positive.</li><li>Demande : un point connu (souvent « quantité nulle à tel prix ») donne l’intercept.</li><li>Offre : utilise le surplus ou la pénurie pour trouver Qo à ce prix, puis l’intercept.</li><li>Égalise, calcule P*, puis vérifie Q* dans les <b>deux</b> fonctions.</li></ol>` },
  { h:"Étape 2 : le choc de demande par une élasticité", hy:1, d:`<ol><li>Signe de l’élasticité : substitut +, complémentaire −, normal +, inférieur −.</li><li>ΔQd % = élasticité × variation en %.</li><li>Applique ce % à la quantité <b>au point E</b> pour avoir des unités.</li><li>Déplacement parallèle : même pente, l’intercept change de ces unités.</li></ol>` },
  { h:"Étape 3 : le choc d’offre par une pente", hy:1, d:`<ol><li>Coût ↑ → offre ↓ : la pente est négative.</li><li>ΔQo = pente × variation en <b>euros</b> (pas en %).</li><li>Cette variation s’applique à tous les prix : l’intercept de l’offre change d’autant.</li><li>La demande garde la fonction de l’étape 2.</li></ol>` },
  { h:"Étape 4 : le graphique", d:`<p>P en ordonnée, Q en abscisse, unités indiquées. Place D, O, puis D’ et O’, les points E, E’ et E’’ avec leurs coordonnées en pointillés. En août 2025, le graphique valait 1,1 point sur 6 dans le correctif.</p>` } ]}
];

/* ===== DANS LA PEAU DU PROFESSEUR ===== */
const PATTERNS = [
 { t:"L’application en trois temps", n:"2007, 2010, août 2025", d:"Le même exercice, avec un autre décor : dindes, sorcières en chocolat, mangas. On trouve les fonctions à partir d’un surplus, puis un choc de demande donné par une élasticité au point E, puis un choc d’offre donné par la pente du prix d’un ingrédient. En août 2025, il valait 6 points sur 20.", ex:["a25-app","a10-app","a07-app"] },
 { t:"« En valeur absolue » : le signe à ta charge", n:"2007, 2008, 2010, août 2025, janvier 2026", d:"L’énoncé donne presque toujours les pentes et élasticités sans signe. Le signe est caché dans les mots : « au cinéma ou en lisant », « utilisées dans la fabrication », « biens normaux ».", ex:["a26-14","s2-2"] },
 { t:"L’information qui manque", n:"Janvier 2026, syllabus", d:"« Pas nécessairement », « toujours » : on teste si tu vois qu’un effet n’est pas certain. Revenu sans type de bien, double choc, variation en unités sans quantité de départ.", ex:["a26-12","s1-1","s4-10"] },
 { t:"La question à l’envers", n:"Janvier 2026, syllabus", d:"« Laquelle est incorrecte », « n’implique pas », « trouvez l’intrus ». Trois propositions vraies et une fausse : beaucoup d’erreurs viennent d’une lecture trop rapide.", ex:["a26-13","s3-1","s4-8"] },
 { t:"Les anticipations dans un contexte d’actualité", n:"2011, août 2025, syllabus", d:"Énergie, conflit, pénurie. Il faut d’abord trouver le sens du premier choc, puis dire si le mouvement s’arrête ou continue.", ex:["a25-11","s2-3","a11-th"] },
 { t:"Élasticité et recette totale", n:"2007, 2008, janvier 2026", d:"En théorie, en QCM ou avec une capacité limitée. Le raisonnement attendu est toujours le même : quel effet l’emporte, le prix ou la quantité ?", ex:["a07-th","a08-app","a26-13"] }
];
const TRAPS = [
 ["Énoncé","Consigne négative (« incorrecte », « n’implique pas »)","Souligne le mot négatif et écris V ou F à côté de chaque proposition."],
 ["Énoncé","« Toujours » ou « nécessairement »","Cherche un contre-exemple. S’il en existe un, la proposition tombe."],
 ["Énoncé","Refusés à l’entrée, invendus, places vides","Refusés : Qd = servis + refusés. Invendus : Qd = produit − invendus."],
 ["Signes","Élasticité ou pente « en valeur absolue »","Écris le signe avant tout calcul."],
 ["Signes","Coût qui baisse et élasticité négative","Moins par moins : l’offre augmente."],
 ["Unités","Variation du coût donnée en %, relation donnée par une pente","Convertis en euros d’abord : + 100 % de 0,5 € = + 0,5 €."],
 ["Unités","Milliers, tonnes, millions","Note l’unité à côté de chaque fonction et redonne-la dans la réponse."],
 ["Unités","Unités mélangées à des pourcents","« 10 unités » n’est pas « 10 % » sans la quantité de départ."],
 ["Calcul","Mauvaise base du pourcentage","Toujours la valeur initiale, sauf méthode des arcs."],
 ["Calcul","Pourcentage appliqué au mauvais point","L’élasticité vaut au point E : multiplie Q*, pas l’intercept."],
 ["Calcul","Multiplier au lieu de diviser","ΔP % = ΔQ % / ε. Contrôle : une demande élastique demande une petite variation de prix."],
 ["Calcul","Pente confondue avec élasticité","ε = pente × P/Q."],
 ["Hypothèses","Revenu sans « normal » ou « inférieur »","L’effet est indéterminé."],
 ["Hypothèses","Capacité maximale (salle, machine)","On ne vend jamais plus que la capacité, même si la demande explose."],
 ["Hypothèses","Offre parfaitement inélastique","Un choc de demande ne change que le prix."],
 ["Graphique","Axes inhabituels (revenu, Qd)","Lis les axes avant la courbe. Le prix devient alors une cause de déplacement."]
];
const EXAMS = [
 { s:"Janvier 2026", on:"3 QCM sur 10", pts:"1,8", d:"si les 10 QCM (6 points) ont le même poids. Pas de théorie ni d’application du chapitre 2 ce jour-là.", v:1.8 },
 { s:"Août 2025", on:"1 QCM sur 3 et toute l’application", pts:"8", d:"si les 3 QCM (6 points) ont le même poids : 2 points de QCM et 6 points d’application.", v:8 }
];

/* ===== NOTIONS ET FORMULES ===== */
const FORMULAS = [
 ["Fonction de demande","Qd = a + bP","b < 0. a = quantité demandée si P = 0"],
 ["Fonction d’offre","Qo = c + dP","d > 0. c souvent négatif"],
 ["Équilibre","Qd = Qo","Vérifie Q* dans les deux fonctions"],
 ["Surplus (offre excédentaire)","Qo − Qd","P au-dessus de P* → P baisse"],
 ["Pénurie (demande excédentaire)","Qd − Qo","P en dessous de P* → P monte"],
 ["Quantité échangée hors équilibre","min (Qd ; Qo)","Le côté court décide"],
 ["Variation du prix d’équilibre","ΔP* = déplacement / (|b| + |d|)","Droites, déplacement horizontal. Demande + ou offre − : P monte"],
 ["Élasticité-point","ε = ΔQ % / ΔP %","Base = valeur initiale"],
 ["Élasticité en un point d’une droite","ε = pente × P / Q","La pente est constante, pas ε"],
 ["Méthode des arcs","ε = (ΔQ / Q moyen) / (ΔP / P moyen)","Même résultat dans les deux sens"],
 ["Élasticité-revenu","ε = ΔQd % / ΔRev %","+ normal, − inférieur"],
 ["Élasticité croisée","ε = ΔQd de X % / ΔP de Y %","+ substituts, − complémentaires, 0 indépendants"],
 ["Plusieurs variables à la fois","ΔQ % = Σ (ε × variation %)","Chaque terme avec son signe"],
 ["Dépense ou recette totale","DT = RT = P × Q","Maximale quand |ε| = 1"],
 ["Prix de recette maximale (droite)","P = a / (2 × |b|)","La moitié du prix où Qd = 0"],
 ["Surplus du consommateur (droite)","(P où Qd = 0 − P*) × Q* / 2","Triangle sous D, au-dessus de P*"],
 ["Surplus du producteur (droite)","(P* − P où Qo = 0) × Q* / 2","Triangle sous P*, au-dessus de O, si l’offre coupe l’axe des prix"],
 ["Règle du producteur","Produire tant que P ≥ Cm","L’offre est la courbe de coût marginal"]
];
const COMPARE = [
 { t:"Substituts et complémentaires", h:["","Substituts","Complémentaires"], r:[["Mot-clé","l’un OU l’autre","l’un ET l’autre"],["Prix de Y ↑","demande de X ↑","demande de X ↓"],["Élasticité croisée","positive","négative"],["Exemple","bic et crayon","café et sucre"]] },
 { t:"Bien normal et bien inférieur", h:["","Normal","Inférieur"], r:[["Revenu ↑","demande ↑","demande ↓"],["Élasticité-revenu","positive","négative"],["Effet revenu quand P ↑","réduit Qd","augmente Qd"],["Exemple","briquet en or","allumettes"]] },
 { t:"Élasticité et pente", h:["","Élasticité","Pente"], r:[["Compare","des pourcents","des unités"],["Sur une droite","varie","constante"],["Dans l’application","choc de demande, au point E","choc d’offre, à tous les prix"]] },
 { t:"Court terme et long terme", h:["","Court terme","Long terme"], r:[["Élasticités","faibles","fortes"],["Ajustement surtout par","les prix","les quantités"]] },
 { t:"Demande et quantité demandée", h:["","Demande","Quantité demandée"], r:[["C’est","la courbe","un point de la courbe"],["Change avec","revenu, goûts, autres prix…","le prix du bien"],["Mouvement","déplacement","le long"]] }
];
const REFLEXES = [
 "Prix du bien : le long. Tout le reste : déplacement.",
 "Sens contraire (D et O) : prix certain. Même sens : quantité certaine.",
 "« En valeur absolue » : j’écris le signe avant de calculer.",
 "Élasticité : des %, au point E. Pente : des unités, à tous les prix.",
 "Élastique : je baisse le prix pour gagner plus. Inélastique : je le monte.",
 "Hors équilibre, le plus petit des deux l’emporte.",
 "Prix attendu en hausse : le prix monte déjà aujourd’hui.",
 "Revenu sans type de bien : effet indéterminé."
];
const CARDS = [
 ["Que faut-il pour qu’il y ait quantité demandée ?","Désirer le bien ET être capable de l’acheter, à un prix donné."],
 ["Pourquoi Qd baisse-t-elle quand P monte ?","Effet revenu et effet substitution. Le second joue toujours dans ce sens."],
 ["Cite les 6 déterminants de la demande, hors prix du bien.","Goûts, prix des substituts, prix des complémentaires, revenu, anticipations de prix, nombre de demandeurs."],
 ["Cite les 6 déterminants de l’offre, hors prix du bien.","Coûts de production, profitabilité des substituts, profitabilité des complémentaires, chocs aléatoires, anticipations, nombre d’offreurs."],
 ["Choc positif de demande : P* et Q* ?","P ↑ et Q ↑. On glisse le long de l’offre."],
 ["Choc négatif d’offre : P* et Q* ?","P ↑ et Q ↓. On glisse le long de la demande."],
 ["D vers la droite et O vers la gauche : qu’est-ce qui est certain ?","Le prix monte. La quantité est indéterminée."],
 ["D vers la gauche et O vers la gauche : qu’est-ce qui est certain ?","La quantité baisse. Le prix est indéterminé."],
 ["Élasticité-prix de la demande : formule en un point d’une droite ?","ε = pente × P / Q."],
 ["|ε| > 1 et P ↑ : que devient la dépense totale ?","Elle baisse."],
 ["|ε| < 1 et P ↓ : que devient la dépense totale ?","Elle baisse aussi : DT suit le prix."],
 ["À quel endroit d’une demande linéaire RT est-elle maximale ?","Là où |ε| = 1, à la moitié du prix qui annule Qd."],
 ["Demande verticale : quelle élasticité ?","0, parfaitement inélastique."],
 ["Demande horizontale : quelle élasticité ?","Infinie, parfaitement élastique."],
 ["Trois facteurs qui rendent la demande plus élastique ?","Substituts proches et nombreux, grande part du revenu, temps."],
 ["Élasticité croisée négative : quels biens ?","Des complémentaires."],
 ["Élasticité-revenu négative : quel bien ?","Un bien inférieur."],
 ["Différence entre élasticité-point et méthode des arcs ?","Point : base = valeur initiale. Arcs : base = moyenne des deux valeurs."],
 ["Anticipations stabilisatrices : que pensent les agents ?","Que le choc est temporaire. La variation de prix est atténuée."],
 ["Anticipations déstabilisatrices après une hausse : D, O, P ?","D vers la droite, O vers la gauche, P monte encore."],
 ["Court terme, long terme : qui s’ajuste ?","Court terme : les prix. Long terme : les quantités."],
 ["Un ingrédient passe de 40 à 70 €, pente 2 en valeur absolue : ΔQo ?","− 2 × 30 = − 60, à chaque prix."],
 ["Élasticité croisée 0,5 (substituts), prix de Y + 50 %, Q* = 4 : ΔQd ?","+ 25 % de 4 = + 1."],
 ["Que mesure le surplus du consommateur sur un graphique ?","L’aire sous la demande et au-dessus du prix."]
];

Q.forEach(q => _c.Q.push({ sol:"", ...q }));
_c.SYN = SYN.map(s => ({ t:s.t, items:s.items.map(i => ({ h:i.h, hy:i.hy, d:i.d, figs:i.g && i.g.map(k => G[k]) })) }));
Object.assign(_c, { PATTERNS, TRAPS, EXAMS, FORMULAS, COMPARE, REFLEXES, CARDS });
})();
