/* ===== LES 4 COURS : format d’examen et limites à connaître ===== */
course({ id:"micro", name:"Microéconomie", short:"Micro",
  exam:{ t:"Format de janvier 2026", d:"10 QCM sur 6, une question de théorie sur 8, deux applications sur 6. Tes documents n’indiquent ni la durée ni de point négatif.",
    secs:[{ t:"QCM", type:"qcm", n:10, pts:6 }, { t:"Théorie", type:"open", n:1, pts:8 }, { t:"Applications", type:"calc", n:2, pts:6, long:6 }] },
  know:["<b>Annales.</b> Janvier 2026 et août 2025, avec leur correctif, plus celles reprises dans ton syllabus, de 1997 à 2011. Tes documents ne contiennent rien entre 2011 et 2025.",
    "<b>Résolu par moi.</b> Quelques vieilles applications n’avaient pas de corrigé (janvier 2002, août 2002, août 2011), et les réponses de théorie anciennes sont rédigées d’après ton cours. C’est écrit sous chaque question.",
    "<b>Corrigés discutables.</b> Quand un corrigé officiel me semble faux ou incomplet, je garde sa réponse et j’explique le problème dans la correction."] });
course({ id:"math", name:"Mathématiques", short:"Maths",
  exam:{ t:"Format de l’interro de novembre", d:"3 QCM (+ 1 ou − 0,5) sur 3, puis 5 exercices sur 17. Seules les réponses finales comptent. L’interro annonce « le type de questions pouvant être posées à l’examen ». La durée n’est pas indiquée.",
    secs:[{ t:"QCM", type:"qcm", n:3, pts:3 }, { t:"Exercices", type:"calc", n:5, pts:17 }], neg:true, pen:.5, chs:["x1", "x2", "x3", "x4"] },
  later:{ x5:1, x6:1, x7:1, x8:1 }, laterT:"sans doute pas en janvier",
  know:["<b>Annales.</b> Une seule : l’interro de novembre, sans année, avec son correctif.",
    "<b>Chapitres 5 à 8.</b> Ton syllabus de TP écrit « Fin du 1er quadrimestre » après la séance sur les dérivées, donc à la fin du chapitre 4, et tu n’as pas envoyé le cours de ces chapitres. Ils sont donc complets côté exercices, mais sans doute hors de l’examen de janvier : à vérifier. L’examen blanc ne les prend que si tu les coches.",
    "<b>Erreurs repérées.</b> Quelques réponses de tes syllabus sont fausses ou mal recopiées : remédiation 1.1 (exercice 7), remédiation du chapitre 2 (réponse 8.6), TP des chapitres 7 et 8. Chaque fois, la question le dit et donne le calcul juste."] });
course({ id:"stat", name:"Statistique", short:"Stats",
  exam:{ t:"Format de janvier 2019", d:"1 h 30. Une régression sur 6,5, une question de cours sur 2, des calculs sur 7, trois QCM (+ 1,5 ou − 0,5) sur 4,5. Les QCM ne descendent pas sous 0. Arrondis à 3 décimales.",
    secs:[{ t:"Question 1, ajustement", type:"calc", n:1, pts:6.5, from:["s3", "s4"], long:8 }, { t:"Question 2, cours", type:"open", n:1, pts:2 }, { t:"Question 3, calculs", type:"calc", n:2, pts:7, from:["s1", "s2"] }, { t:"Question 4, QCM", type:"qcm", n:3, pts:4.5 }], neg:true, pen:1 / 3, min:90 },
  know:["<b>Annales.</b> Janvier 2019 et avril 2013. Tu n’as pas envoyé de correctif : je les ai résolues moi-même, puis recalculées.",
    "<b>Programme.</b> Seulement la partie descriptive, celle de tes documents."] });
course({ id:"droit", name:"Droit", short:"Droit", defs:true, noExam:"Tes documents ne contiennent aucune annale de droit. Toutes les questions de ce cours sont donc de type Prof, écrites à partir de ton syllabus.",
  exam:{ t:"Format proposé", d:"Tes documents ne montrent aucun examen de droit. Ce format est donc le mien : 12 QCM sur 12, un exercice sur 4, une question ouverte sur 4.",
    secs:[{ t:"QCM", type:"qcm", n:12, pts:12 }, { t:"Exercice", type:"calc", n:1, pts:4 }, { t:"Question ouverte", type:"open", n:1, pts:4 }] },
  know:["<b>Annales.</b> Aucune dans tes documents. Toutes les questions sont inventées à partir du syllabus.",
    "<b>Ce qui manque.</b> Le fichier de la partie 7 s’arrête aux contrats spéciaux. L’acte unilatéral, les quasi-contrats et la responsabilité extracontractuelle sont annoncés dans le syllabus, mais absents de tes fichiers : l’application ne les couvre pas.",
    "<b>Deux points à corriger dans ta synthèse.</b> Le syllabus ne dit pas qu’une donation est révoquée quand un enfant naît. Et le prêteur à usage ne reprend pas son bien quand il veut : il respecte le terme, sauf besoin pressant et imprévu.",
    "<b>Vocabulaire.</b> Ton syllabus est en partie traduit. J’écris le terme belge et je rappelle celui du syllabus, par exemple « terrain de desserte » pour le fonds servant."] });
