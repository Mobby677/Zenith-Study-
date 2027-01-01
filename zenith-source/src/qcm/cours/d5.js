/* ===== DROIT, PARTIE 5 ===== */
chapter({ id:"d5", course:"droit", n:"5", t:"Le droit de propriété : limites, acquisition, protection",
  themes:{ not:"Attributs et caractères", lim:"Limites", acq:"Modes d’acquisition", pre:"Prescription", acc:"Accession et transformation", pro:"Extinction et protection" },
  prof:{ intro:"Le cœur du cours : <b>qui est propriétaire à la fin de l’histoire ?</b> Vélo prêté puis vendu, trésor dans un mur, garage bâti sur le terrain d’autrui. Bonne foi ou mauvaise foi change presque toujours la réponse.", ...PROFD,
    absent:"Ton syllabus parle de « méthodes originales » et d’« action in rem » : les termes habituels sont <b>modes originaires</b> et <b>action en revendication</b>. La partie 4 annonce un délai de prescription de 30 ans ; la partie 5 donne la règle complète : 10 ans, ou 30 ans en cas de mauvaise foi (article 3.27)." } });

qcm("p1", "P|Trois attributs", "not", `Nora détruit sa vieille voiture à la masse. Quel attribut du droit de propriété exerce-t-elle ?`,
 ["L’<i>usus</i>","Le <i>fructus</i>","L’<i>abusus</i>","Aucun, c’est un abus de droit"], 2, `L’<i>abusus</i> est le droit de disposer, <b>juridiquement</b> (vendre) ou <b>matériellement</b> (détruire).`,
 ["Elle se servirait de la voiture.","Elle en tirerait des revenus, par exemple en la louant.","Bonne réponse.","Elle ne nuit à personne."],
 "User, percevoir, disposer. Détruire, c’est disposer.");
qcm("p2", "P|Abus de droit", "lim", `Un propriétaire élève un mur de 3 mètres dans le <b>seul but</b> de priver son voisin de lumière. Que peut invoquer le voisin ?`,
 ["L’abus de droit","L’expropriation","La prescription","Rien, chacun est maître chez soi"], 0, `Premier critère de l’abus : exercer son droit dans le seul but de nuire.`,
 ["Bonne réponse.","Seule l’autorité publique exproprie.","Aucun délai n’est en jeu.","Le droit de propriété a des limites."],
 "Trois abus : but de nuire, manière la plus nuisible, avantage disproportionné.");
qcm("p3", "P|Trouble de voisinage", "lim", `Une usine respecte toutes les règles, mais ses vibrations fissurent la maison voisine. Faut-il prouver une faute pour être indemnisé ?`,
 ["Oui, la faute est toujours exigée","Oui, et même l’intention de nuire","Non, un inconvénient anormal suffit","Non, et tout bruit donne droit à indemnité"], 2, `La théorie repose sur la rupture de l’<b>équilibre</b> entre les deux fonds, pas sur une faute.`,
 ["Pas en matière de troubles de voisinage.","C’est l’abus de droit.","Bonne réponse.","Les nuisances <b>normales</b> doivent être supportées."],
 "Abus de droit : comportement. Trouble de voisinage : résultat anormal, même sans faute.");
qcm("p4", "P|Expropriation", "lim", `À quelles conditions l’autorité peut-elle exproprier un immeuble ?`,
 ["Utilité publique et indemnité juste et préalable","Accord du propriétaire et indemnité fixée par lui","Utilité publique, sans indemnité","Décision du conseil communal suffisante"], 0, `L’indemnité doit être <b>juste</b> et payée <b>avant</b>.`,
 ["Bonne réponse.","L’accord n’est pas nécessaire : c’est une contrainte.","L’indemnité est obligatoire.","Il faut une cause d’utilité publique et une indemnité."],
 "Deux mots à ne pas oublier : juste <b>et préalable</b>.");
qcm("p5", "P|Originaire ou dérivé", "acq", `Lequel de ces modes d’acquisition est un mode <b>dérivé</b> ?`,
 ["L’occupation","La donation","L’invention","La prescription acquisitive","L’accession"], 1, `La donation <b>transmet</b> un droit existant. Les autres créent un droit nouveau.`,
 ["Mode originaire.","Bonne réponse.","Mode originaire.","Mode originaire.","Mode originaire."],
 "Dérivé : deux personnes, un droit qui passe de l’une à l’autre.");
qcm("p6", "P|On ne transmet que ce qu’on a", "acq", `Un nu-propriétaire vend « sa maison » à un acheteur. Que reçoit l’acheteur ?`,
 ["La pleine propriété","Rien, la vente est nulle","La nue-propriété","L’usufruit"], 2, `<i>Nemo plus iuris</i> : on ne peut transférer plus de droits qu’on n’en a, et on les transfère dans leur état.`,
 ["Il n’a pas l’usage et les fruits.","Il transmet bien le droit qu’il possède.","Bonne réponse.","Il ne l’a pas."],
 "Une servitude ou un usufruit suit l’immeuble vendu.");
qcm("p7", "P|Qualité du successeur", "acq pre", `Un homme possédait un terrain de <b>mauvaise foi</b>. Il meurt et sa fille, seule héritière, l’ignore. Quelle est la qualité de sa possession ?`,
 ["De bonne foi, car elle ignore tout","De mauvaise foi, comme son père","Elle n’a aucune possession","De bonne foi après un an"], 1, `L’héritier <b>universel</b> continue la même possession, avec ses vices.`,
 ["Ce serait vrai pour un <b>acheteur</b>, successeur à titre particulier.","Bonne réponse.","Elle continue celle de son père.","Aucun délai de ce type."],
 "Héritier : il continue. Acheteur : il recommence, et la bonne foi est présumée.");
qcm("p8", "P|Trésor trouvé par hasard", "acq", `En perçant un mur, un peintre découvre par hasard des pièces d’or cachées dans la maison de sa cliente. À qui appartiennent-elles ?`,
 ["Au peintre, en entier","À la cliente, en entier","À l’État","Aux deux, par moitié"], 3, `Trésor découvert <b>par hasard</b> dans la chose d’autrui : partage par moitié.`,
 ["Il n’est pas propriétaire du mur.","Ce serait vrai si la découverte résultait d’une recherche organisée.","L’État reçoit les successions en déshérence.","Bonne réponse."],
 "Hasard chez autrui : 50/50. Recherche chez autrui : tout au propriétaire du contenant.");
qcm("p9", "P|Trésor recherché", "acq", `Un amateur fouille un champ avec un détecteur, sans être chez lui, et trouve une cassette enterrée. Qui devient propriétaire ?`,
 ["L’amateur, car il l’a trouvée","L’amateur et le propriétaire, par moitié","Le propriétaire du champ","La commune"], 2, `La découverte n’est pas due au hasard, mais à une recherche systématique.`,
 ["L’invention ne donne pas toujours la propriété à l’inventeur.","Le partage suppose le <b>hasard</b>.","Bonne réponse.","Elle n’a aucun droit ici."],
 "La question à poser : hasard ou recherche ?");
qcm("p10", "P|Délai de prescription", "pre", `Un possesseur occupe un terrain en sachant, dès le départ, qu’il n’est pas à lui. Quand en devient-il propriétaire ?`,
 ["Après 3 ans","Après 10 ans","Après 30 ans","Jamais, il est de mauvaise foi"], 2, `Article 3.27 : 10 ans, mais <b>30 ans</b> si le possesseur est de mauvaise foi lors de l’entrée en possession.`,
 ["Délai pour les meubles volés ou perdus.","Délai en cas de <b>bonne</b> foi.","Bonne réponse.","La mauvaise foi allonge le délai, elle n’empêche pas la prescription."],
 "La bonne foi s’apprécie au <b>début</b> de la possession.");
qcm("p11", "P|Meuble prêté puis vendu", "pre", `Tom prête son vélo à Ugo. Ugo le vend à Vera, qui le croit propriétaire. Tom peut-il reprendre le vélo à Vera ?`,
 ["Oui, pendant 3 ans","Oui, sans limite de temps","Oui, s’il rembourse le prix","Non, Vera est propriétaire"], 3, `Tom s’est dessaisi <b>volontairement</b> : l’acquéreur de bonne foi devient propriétaire immédiatement. Tom se retourne contre Ugo.`,
 ["Délai pour un meuble <b>volé ou perdu</b>.","La propriété est déjà passée à Vera.","Règle des biens volés achetés dans le commerce.","Bonne réponse."],
 "Confié volontairement → perdu tout de suite.");
qcm("p12", "P|Meuble volé puis vendu", "pre", `Le vélo de Tom est volé. Vera l’achète de bonne foi, dans un magasin d’occasion. Que peut faire Tom ?`,
 ["Le reprendre pendant 3 ans, en remboursant Vera","Le reprendre pendant 3 ans, sans rien payer","Le reprendre pendant 30 ans","Rien, Vera est propriétaire"], 0, `Dépossession <b>involontaire</b> : revendication pendant 3 ans. Vera a acheté aux conditions habituelles de vente : Tom doit lui rembourser le prix.`,
 ["Bonne réponse.","Vrai si Vera avait acheté à un inconnu dans la rue.","Délai des immeubles, en cas de mauvaise foi.","Ce serait vrai si Tom avait <b>prêté</b> le vélo."],
 "Volé ou perdu : 3 ans. Acheté dans un commerce : le propriétaire rembourse.");
calc("p13", "P|Interrompre ou suspendre", "pre", 5, `Une prescription acquisitive de 10 ans court depuis 6 ans.`,
 [["Elle est <b>suspendue</b> pendant 2 ans, car le propriétaire est mineur. Combien d’années se seront écoulées en tout, du premier jour jusqu’à l’acquisition ?", [["Années", 12]], `Les 6 ans sont conservés : $6 + 2 + 4$.`],
  ["Au lieu de cela, elle est <b>interrompue</b> après 6 ans, et la cause disparaît aussitôt. Combien d’années faut-il encore attendre ?", [["Années", 10]], `Les 6 premières années sont effacées : un nouveau délai complet commence.`]],
 "Suspension : pause. Interruption : retour à zéro.");
qcm("p14", "P|Loyer prescrit", "pre", `Un bailleur réclame un loyer vieux de 7 ans. Le locataire paie, puis apprend que la dette était prescrite. Peut-il récupérer son argent ?`,
 ["Oui, il a payé sans rien devoir","Oui, dans un délai d’un an","Non, c’est une obligation naturelle","Non, car la dette n’était pas prescrite"], 2, `Après 5 ans, le bailleur ne peut plus <b>agir</b>, mais s’il est payé, il peut garder l’argent : exception de paiement dû.`,
 ["La dette existait encore, sans action en justice.","Aucun délai ne le permet.","Bonne réponse.","Le délai est de 5 ans pour les loyers."],
 "Prescription extinctive : le créancier perd l’<b>action</b>, pas toujours le droit.");
qcm("p15", "P|Ne pas utiliser son bien", "pre pro", `Une propriétaire n’a pas mis les pieds sur son terrain depuis 40 ans. Personne d’autre ne l’a possédé. Qu’en est-il de son droit ?`,
 ["Il est éteint par prescription","Il est toujours intact","Il est passé à l’État","Il est réduit à la nue-propriété"], 1, `Le droit de propriété est <b>perpétuel</b> : il ne s’éteint pas par non-usage. Les droits réels d’usage, eux, s’éteignent après 30 ans.`,
 ["La prescription extinctive ne touche pas la propriété.","Bonne réponse.","Aucune règle ne le prévoit.","Rien n’a été démembré."],
 "La propriété ne se perd que si un <b>autre</b> possède utilement.");
qcm("p16", "P|Bâtir sur le sol d’autrui", "acc", `Un locataire construit un garage sur le terrain loué, sans convention. À qui appartient le garage ?`,
 ["Au locataire, il l’a financé","Au locataire, jusqu’à la fin du bail","Aux deux, par moitié","Au propriétaire du terrain, par accession"], 3, `L’accessoire suit le principal, et le <b>sol</b> est toujours le principal.`,
 ["Il a au mieux droit à une indemnité.","L’accession est en principe instantanée.","Il n’y a pas de copropriété.","Bonne réponse."],
 "Le sol attire tout ce qu’on y incorpore. Exceptions : superficie et emphytéose.");
calc("p17", "P|Indemnité d’accession", "acc", 6, `De bonne foi, Karim construit un hangar sur un terrain qui appartient en réalité à Julie. Matériaux et main-d’œuvre : 40.000 €. Plus-value du terrain : 55.000 €.`,
 [["Combien Julie doit-elle au minimum rembourser ?", [["€", 40000]], `Le montant le moins élevé entre la plus-value et le coût.`],
  ["Julie peut-elle exiger la démolition ?", [["Réponse", { opt:["Oui","Non"], v:1 }]], `Constructeur de <b>bonne foi</b> : elle doit garder la construction.`],
  ["Et si Karim savait que le terrain n’était pas à lui, pourrait-elle exiger la démolition à ses frais ?", [["Réponse", { opt:["Oui","Non"], v:0 }]], `Constructeur de <b>mauvaise foi</b> : enlèvement à ses frais, avec d’éventuels dommages et intérêts, ou conservation contre indemnité.`]],
 "Bonne foi : on garde et on paie. Mauvaise foi : on choisit.");
qcm("p18", "P|Transformer la chose d’autrui", "acc", `Une artiste sculpte, par erreur, un bloc de marbre de 2.000 € appartenant à un voisin. Son travail vaut 30.000 €. À qui appartient la statue ?`,
 ["Au voisin, propriétaire du marbre","À l’artiste, contre indemnité","Aux deux, à parts égales","À l’artiste, sans rien devoir"], 1, `Article 3.56 : la chose nouvelle va à celui qui l’a transformée, sauf si la valeur du bien initial dépasse <b>manifestement</b> le coût du travail et des matériaux.`,
 ["Ce serait vrai si le marbre valait nettement plus que le travail.","Bonne réponse.","Aucun partage n’est prévu.","Le voisin a droit à une indemnité."],
 "Compare la valeur de départ et le coût du travail.");
qcm("p19", "P|Mise en demeure de plein droit", "pro", `Qui est en demeure <b>sans</b> qu’aucune sommation soit nécessaire ?`,
 ["Un voleur","Un locataire en retard d’un jour","Un acheteur qui tarde à payer","Un possesseur de bonne foi"], 0, `Le possesseur de mauvaise foi est en demeure dès la prise de possession.`,
 ["Bonne réponse.","La simple échéance ne suffit pas, sauf clause contraire.","Même règle : il faut une sommation.","Il l’est seulement après une sommation."],
 "Principe : sommation. Exceptions : clause, mauvaise foi, exécution devenue impossible.");
qcm("p20", "P|Action en revendication", "pro", `Pourquoi ne peut-on pas, en principe, revendiquer une somme d’argent ?`,
 ["Parce que l’argent est un immeuble","Parce que l’argent est une chose de genre","Parce que l’argent est hors commerce","Parce que l’argent se prescrit par 3 ans"], 1, `La revendication demande la restitution <b>en nature</b> d’une chose identifiée. Pour l’argent, on agit comme créancier.`,
 ["C’est un meuble.","Bonne réponse.","Il circule librement.","Ce délai concerne les meubles volés ou perdus."],
 "Revendiquer = prouver son droit sur <b>cette</b> chose.");
qcm("p21", "P|Négatoire ou confessoire", "pro", `Un voisin prétend avoir un droit de passage sur ton jardin. Quelle action intentes-tu pour faire dire que c’est faux ?`,
 ["L’action confessoire","L’action possessoire","L’action négatoire","L’action en partage"], 2, `Elle <b>nie</b> l’existence de la servitude.`,
 ["C’est l’action de ton voisin, pour faire reconnaître son droit.","Elle protège une situation de fait.","Bonne réponse.","Elle met fin à une indivision."],
 "Négatoire : je nie. Confessoire : je fais reconnaître.");
qcm("p22", "P|Extinction relative ou absolue", "pro", `Laquelle de ces situations est une extinction <b>relative</b> du droit de propriété ?`,
 ["Un pain mangé","Une maison détruite","Une lampe jetée à la poubelle","Une voiture vendue"], 3, `Le droit disparaît chez le vendeur et renaît chez l’acheteur.`,
 ["Disparition matérielle : extinction absolue.","Disparition matérielle : extinction absolue.","Abandon sans occupation : extinction absolue.","Bonne réponse."],
 "Relative = transmission.");
open("o1", "P|Cas pratique : le violon", "pre", 10, `<p>Élise possède un violon. Noé, professeur, l’achète 4.000 € à Paul en croyant qu’il lui appartient. Élise le réclame à Noé deux ans plus tard. Que décider si :</p><ol><li>Élise avait prêté le violon à Paul ?</li><li>Paul l’avait volé, puis vendu à Noé dans la rue ?</li><li>Paul l’avait volé, puis un magasin de musique l’avait vendu à Noé ?</li></ol>`,
 ["Bien meuble, possesseur de bonne foi","1 : dépossession volontaire, Noé propriétaire immédiatement","1 : recours d’Élise contre Paul (contrat, abus de confiance)","2 : dépossession involontaire, délai de 3 ans non expiré, Élise reprend le violon","2 : Noé se retourne contre Paul","3 : Élise peut le reprendre, mais rembourse les 4.000 €","Justification : sécurité du commerce des meubles"],
 `<ol><li><b>Noé garde le violon.</b> Élise s’en est séparée volontairement ; l’acquéreur de bonne foi devient propriétaire sur-le-champ. Elle a une action contre Paul.</li><li><b>Élise le reprend.</b> Le vol est une dépossession involontaire : elle a 3 ans pour agir, et 2 ans se sont écoulés. Noé réclame des dommages et intérêts à Paul, son vendeur.</li><li><b>Élise peut le reprendre, à condition de rembourser les 4.000 €.</b> Noé a acheté aux conditions habituelles du commerce : il n’avait pas de raison de se méfier.</li></ol>`,
 "Deux questions dans l’ordre : dépossession volontaire ? achat dans un commerce ?");
open("o2", "P|Deux prescriptions", "pre", 9, `Compare la prescription acquisitive et la prescription extinctive : effet, conditions, point de départ, interruption naturelle.`,
 ["Acquisitive : effet positif, on devient titulaire","Extinctive : effet négatif, on perd l’action, parfois le droit","Acquisitive : possession utile, délai, bien dans le commerce","Extinctive : simple non-usage prolongé","Départ : premier acte de possession / naissance de l’action ou dernier usage","Interruption naturelle et jonction des possessions : acquisitive seulement","Justification : sécurité juridique"],
 `${tb("#|Acquisitive|Extinctive","Effet|positif : on acquiert un droit réel|négatif : on perd l’action, parfois le droit","Conditions|possession utile, bien dans le commerce, délai|non-usage prolongé","Délai|10 ans, ou 30 ans en cas de mauvaise foi (immeuble)|30 ans pour un droit réel d’usage, 5 ans pour un loyer","Départ|premier acte de possession|naissance de l’action ou dernier usage","Jonction des possessions|oui|non","Interruption naturelle|oui|non")}<p>Point commun : assurer la <b>sécurité juridique</b>.</p>`,
 "L’une récompense celui qui possède, l’autre punit celui qui dort.");
open("o3", "P|Cas pratique : le terrain voisin", "pre acc", 10, `En 2014, Marc achète un terrain à un homme qui s’en prétend propriétaire. Marc le croit et y construit un chalet. En 2026, la vraie propriétaire réclame le terrain et le chalet. Qui l’emporte ? Et si Marc avait su, dès 2014, que le vendeur n’était pas propriétaire ?`,
 ["Nemo plus iuris : le vendeur n’a pas pu transmettre la propriété","Marc est possesseur, avec corpus et animus","Possession utile, qualités présumées","Bonne foi présumée, appréciée à l’entrée en possession","Délai de 10 ans écoulé (2014-2024) : Marc est propriétaire","Mauvaise foi : 30 ans, donc pas de prescription avant 2044","Alors accession : la propriétaire peut exiger l’enlèvement ou garder contre indemnité"],
 `<p><b>Marc de bonne foi.</b> La vente ne lui a pas transmis la propriété : <i>nemo plus iuris</i>. Mais il possède le terrain de façon utile, et la bonne foi est présumée. Après <b>10 ans</b>, en 2024, il est devenu propriétaire par prescription acquisitive. En 2026, il garde le terrain et le chalet.</p><p><b>Marc de mauvaise foi.</b> Il faudrait <b>30 ans</b>, donc 2044. La propriétaire reprend son terrain. Le chalet lui appartient par <b>accession</b> : elle peut en exiger l’enlèvement aux frais de Marc, ou le garder en remboursant le plus petit montant entre la plus-value et le coût.</p>`,
 "Prescription d’abord, accession ensuite : ne parle de l’indemnité que si la prescription échoue.");

syn("1. Notion et limites", [
 ["Trois attributs",1,`<p><i>Usus</i> : se servir de la chose. <i>Fructus</i> : en percevoir les fruits. <i>Abusus</i> : en disposer, juridiquement ou matériellement (article 3.50).</p>`],
 ["Caractères",0,`<p>Droit subjectif, patrimonial, divisible, en principe <b>perpétuel</b> et général. Le mot « absolu » a été supprimé de la définition légale.</p>`],
 ["Abus de droit",1,`<ul><li>seul but de nuire ;</li><li>manière la plus nuisible, à avantage égal ;</li><li>avantage disproportionné par rapport au dommage causé.</li></ul>`],
 ["Troubles de voisinage",1,`<p>Inconvénient <b>anormal</b> qui rompt l’équilibre entre deux fonds, même <b>sans faute</b>. Donne droit à une compensation.</p>`],
 ["Limites légales et conventionnelles",0,`<p>Expropriation (indemnité juste et préalable), réquisition, urbanisme, écoulement des eaux, distances de plantation, jours et vues, passage pour un terrain enclavé. Par contrat : illimitées.</p>`] ]);
syn("2. Acquérir la propriété", [
 ["Originaire ou dérivé",1,`<ul><li><b>Originaire</b> : crée un droit nouveau, preuve <b>absolue</b>. Occupation, invention, prescription acquisitive, accession, transformation, acquisition des fruits.</li><li><b>Dérivé</b> : transmet un droit existant, preuve <b>relative</b>. Vente, échange, donation, succession. Il faut remonter toute la chaîne des propriétaires : <i>probatio diabolica</i>.</li></ul>`],
 ["<i>Nemo plus iuris</i>",1,`<p>On ne transmet pas plus de droits qu’on n’en a, et on les transmet dans leur état.</p>`],
 ["Trois successions",1,`<ul><li><b>Universelle</b> : tout. <b>À titre universel</b> : une fraction. Ces successeurs supportent les dettes et continuent la possession de l’auteur.</li><li><b>À titre particulier</b> : un bien déterminé. Pas de dettes, nouvelle possession.</li></ul>`],
 ["Occupation et objets trouvés",0,`<p>Chose sans maître : immédiat. Celui qui trouve un meuble doit d’abord chercher raisonnablement son propriétaire (article 3.58).</p>`],
 ["Trésor",1,tb("Découverte|Propriétaire","dans sa propre chose|l’inventeur, en entier","chez autrui, par hasard|moitié inventeur, moitié propriétaire du contenant","chez autrui, par recherche|propriétaire du contenant, en entier")] ]);
syn("3. La prescription", [
 ["Acquisitive, immeubles",1,`<p>Possession <b>utile</b> pendant <b>10 ans</b>, ou <b>30 ans</b> si mauvaise foi à l’entrée en possession. Bien dans le commerce. Elle efface les vices de fond et de forme.</p>`],
 ["Meubles, acquéreur de bonne foi",1,`<ul><li>Dépossession <b>volontaire</b> (prêt, bail) : propriétaire <b>immédiatement</b>.</li><li>Dépossession <b>involontaire</b> (vol, perte) : revendication pendant <b>3 ans</b>. Achat aux conditions habituelles du commerce : le vrai propriétaire rembourse le prix.</li></ul>`],
 ["Interruption et suspension",1,`<p><b>Interruption</b> : remise à zéro. Naturelle (perte de la possession) ou juridique (citation, reconnaissance).</p><p><b>Suspension</b> : pause. Incapables, entre époux, impossibilité juridique d’agir.</p>`],
 ["Extinctive",1,`<p>Non-usage prolongé : 30 ans pour un droit réel d’usage, 5 ans pour les loyers et les factures d’énergie ou de télécommunications. La propriété n’est <b>pas</b> concernée.</p>`],
 ["Trois sortes d’obligations",0,`<p><b>Morale</b> : aucune sanction. <b>Civile</b> : le créancier peut agir. <b>Naturelle</b> : il ne peut pas agir, mais garde ce qui a été payé.</p>`] ]);
syn("4. Transformation et accession", [
 ["Transformation",1,`<p>La chose nouvelle va à celui qui l’a créée, avec indemnité, sauf si le bien initial vaut <b>manifestement</b> plus que le travail et les matériaux.</p>`],
 ["Accession",1,`<p>L’accessoire incorporé suit le principal. Le <b>sol</b> est toujours principal. Règle supplétive, en principe instantanée, définitive.</p>`],
 ["Triple présomption",0,`<p>Tout ce qui est sur le sol est présumé construit, financé et possédé par le propriétaire du sol.</p>`],
 ["Construire chez autrui",1,tb("Constructeur|Le propriétaire du sol…","de bonne foi|garde et rembourse le plus petit montant entre plus-value et coût","de mauvaise foi|fait enlever aux frais du constructeur, ou garde contre le même montant")],
 ["Matériaux d’autrui",0,`<p>Ils deviennent la propriété du propriétaire du sol, même de mauvaise foi, mais il doit en rembourser la valeur.</p>`] ]);
syn("5. Extinction et protection", [
 ["Extinction",1,`<p><b>Relative</b> : transmission. <b>Absolue</b> : destruction, expropriation, abandon. Jamais par non-usage.</p>`],
 ["Action en revendication",1,`<p>Action réelle, sur le fond : le demandeur prouve son droit de propriété et reprend la chose en nature. Chose d’<b>espèce</b>, en principe.</p><p>Ne pas confondre avec l’action <b>personnelle</b> en restitution (bailleur) ni avec l’action <b>possessoire</b>.</p>`],
 ["Action négatoire",1,`<p>Faire dire qu’aucune servitude ne grève le bien.</p>`],
 ["Mise en demeure",1,`<p>Sommation d’exécuter. Trois effets :</p><ol><li>le <b>risque</b> passe au débiteur ;</li><li>il doit des dommages et intérêts de <b>retard</b> ;</li><li>le possesseur de bonne foi perd son droit aux <b>fruits</b>.</li></ol><p>La citation a les mêmes effets, introduit le procès et interrompt la prescription.</p>`] ]);

_c.PATTERNS = [ { t:"Qui est propriétaire à la fin ?", n:"Fil rouge de la partie", d:"Vente par un non-propriétaire, trésor, construction : la même question, avec une règle différente à chaque fois.", ex:["d5-p11","d5-p12","d5-p16","d5-o1","d5-o3"] }, { t:"Bonne ou mauvaise foi", n:"Délais, fruits, constructions", d:"La bonne foi raccourcit la prescription, laisse les fruits et empêche la démolition. Repère-la dès la lecture.", ex:["d5-p7","d5-p10","d5-p17"] }, { t:"Comparer deux institutions", n:"Tableaux du syllabus", d:"Prescription acquisitive et extinctive, modes originaires et dérivés, interruption et suspension.", ex:["d5-o2","d5-p5","d5-p13"] } ];
_c.TRAPS = [ ["Énoncé","« Prêté » ou « volé »","Un seul mot change la réponse : immédiat, ou 3 ans."],["Raisonnement","Trouble de voisinage sans faute, donc pas d’indemnité","La faute n’est pas exigée."],["Raisonnement","L’inventeur reçoit toujours la moitié","Seulement si la découverte est due au hasard."],["Calcul","Interruption et suspension confondues","Retour à zéro, ou simple pause."],["Raisonnement","Celui qui paie la construction en est propriétaire","Non : elle appartient au propriétaire du sol."],["Raisonnement","La propriété se perd si on n’utilise pas le bien","Il faut qu’un autre le possède utilement."],["Vocabulaire","Négatoire et confessoire","Nier, ou faire reconnaître une servitude."],["Énoncé","Bonne foi perdue en cours de route","Pour le délai, seul compte le moment de l’<b>entrée</b> en possession. Pour les fruits, elle doit durer."] ];
_c.FORMULAS = [ ["<i>Usus, fructus, abusus</i>","User, percevoir les fruits, disposer","Le propriétaire a les trois"],["Abus de droit","Exercer son droit pour nuire ou de façon disproportionnée","Un critère suffit"],["Trouble anormal de voisinage","Inconvénient excessif qui rompt l’équilibre entre les fonds","Sans faute"],["Mode originaire","Crée un droit nouveau","Preuve absolue"],["Mode dérivé","Transmet un droit existant","<i>Probatio diabolica</i>"],["Trésor","Meuble caché, dont personne ne peut prouver la propriété","Invention"],["Prescription acquisitive","Acquérir un droit réel par une possession utile et prolongée","10 ou 30 ans"],["Prescription extinctive","Perdre une action par non-usage prolongé","Pas la propriété"],["Accession","L’accessoire incorporé suit le principal","Le sol est principal"],["Revendication","Action du propriétaire pour reprendre sa chose","Preuve de la propriété"],["Obligation naturelle","Pas d’action en justice, mais paiement valable","Dette prescrite"] ];
_c.COMPARE = [ { t:"Interruption ou suspension", h:["","Interruption","Suspension"], r:[["Temps écoulé","effacé","conservé"],["Ensuite","nouveau délai complet","le délai reprend"],["Exemple","citation en justice","propriétaire mineur, époux"]] }, { t:"Abus de droit ou trouble de voisinage", h:["","Abus de droit","Trouble de voisinage"], r:[["On regarde","le comportement","le résultat"],["Faute","oui, c’en est une","pas nécessaire"],["Exemple","mur pour nuire","vibrations d’une usine"]] } ];
_c.REFLEXES = ["Meuble ou immeuble ? Bonne ou mauvaise foi ?","Prêté : immédiat. Volé : 3 ans.","Trésor : hasard ou recherche ?","Tout ce qui est bâti va au sol.","Interruption : zéro. Suspension : pause."];
_c.CARDS = [ ["Trois attributs de la propriété ?","<i>Usus, fructus, abusus</i>."],["Trois formes d’abus de droit ?","But de nuire, manière la plus nuisible, avantage disproportionné."],["Trouble de voisinage : faut-il une faute ?","Non, un inconvénient anormal suffit."],["Indemnité d’expropriation ?","Juste et préalable."],["<i>Nemo plus iuris</i> ?","On ne transmet pas plus de droits qu’on n’en a."],["Trésor trouvé par hasard chez autrui ?","Moitié, moitié."],["Prescription acquisitive d’un immeuble ?","10 ans ; 30 ans si mauvaise foi à l’entrée."],["Meuble prêté puis vendu à un acheteur de bonne foi : qui est propriétaire ?","L’acheteur est propriétaire immédiatement."],["Meuble volé : combien de temps pour le revendiquer ?","Revendication pendant 3 ans."],["Prescription : suspension ou interruption, quelle différence ?","Pause, ou remise à zéro."],["Constructeur de bonne foi sur le sol d’autrui ?","Le propriétaire garde et rembourse le plus petit montant."],["Trois effets de la mise en demeure ?","Risque transféré, intérêts de retard, perte des fruits."],["Action négatoire ?","Nier l’existence d’une servitude."] ];
