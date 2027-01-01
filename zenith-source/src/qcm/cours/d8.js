/* ===== DROIT, PARTIE 7 (2) ===== */
chapter({ id:"d8", course:"droit", n:"8", t:"Exécuter et terminer un contrat ; contrats spéciaux",
  themes:{ dur:"Durée", ine:"Inexécution fautive", fm:"Force majeure et imprévision", dis:"Dissolution", ven:"Vente et échange", pre:"Prêt et dépôt", aut:"Autres contrats" },
  prof:{ intro:"Suite de la partie 7 du syllabus, chapitres 7 à 12. Deux réflexes : l’inexécution est-elle <b>fautive</b> ? Et le contrat disparaît-il <b>rétroactivement</b> ou pour l’avenir ? Les contrats spéciaux se retiennent par leur élément distinctif.", ...PROFD,
    absent:"Ta synthèse contient deux points que le syllabus ne confirme pas : la révocation d’une donation parce qu’un enfant naît, et un prêteur à usage qui reprend la chose quand il veut. Suis le syllabus. Le chapitre 11, sur les restitutions, n’y est volontairement pas développé." } });

qcm("p1", "P|Mettre fin à un contrat sans durée", "dur", `Un contrat d’entretien est conclu sans durée. L’une des parties veut y mettre fin. Que doit-elle faire ?`,
 ["Donner un préavis raisonnable","Cesser simplement de l’exécuter","Obtenir l’accord du juge","Attendre 99 ans"], 0, `Un contrat à durée indéterminée peut être résilié à tout moment, avec un congé et un préavis.`,
 ["Bonne réponse.","Ce serait une inexécution fautive.","Le juge n’intervient qu’en cas de conflit.","C’est la durée maximale d’un contrat à durée déterminée."],
 "Sans durée : libre de partir, mais en prévenant.");
qcm("p2", "P|Continuer après le terme", "dur", `Un contrat d’entretien de trois ans arrive à son terme. Les parties continuent à l’exécuter sans rien dire. Quelle est la durée du nouveau contrat ?`,
 ["Trois ans","Un an","Indéterminée","Il n’y a plus de contrat"], 2, `Renouvellement <b>tacite</b> : mêmes conditions, sauf la durée, qui devient indéterminée si rien n’est prévu.`,
 ["C’est la solution pour un bail de droit commun.","Aucune règle ne le prévoit.","Bonne réponse.","L’exécution sans opposition crée un nouveau contrat."],
 "Prorogation : avant la fin, même contrat. Renouvellement : après, contrat nouveau.");
const ON = ["Oui","Non"];
calc("p3", "P|Faut-il une mise en demeure ?", "ine", 5, `Dans chaque cas, le créancier doit-il d’abord mettre son débiteur en demeure ?`,
 [["Situations", [["Un locataire n’a pas payé son loyer", { opt:ON, v:0 }], ["Un ancien associé viole une clause de non-concurrence", { opt:ON, v:1 }], ["Le traiteur n’est pas venu au mariage", { opt:ON, v:1 }], ["Le vendeur annonce qu’il ne livrera jamais", { opt:ON, v:1 }], ["Le contrat dispense de mise en demeure", { opt:ON, v:1 }]],
  `<p>Principe : oui. Elle est inutile quand l’exécution volontaire n’est plus possible : obligation de ne pas faire déjà violée, délai essentiel dépassé, refus déclaré. Une clause ou la loi peut aussi en dispenser.</p>`]],
 "Peut-il encore exécuter ? Si oui, on le somme.");
qcm("p4", "P|Remplacer le débiteur", "ine", `Un plombier refuse de terminer un travail. Que peut demander le client au juge, au titre de l’exécution <b>en nature</b> ?`,
 ["Un tiers payé par le plombier","L’emprisonnement du plombier","Des dommages et intérêts","La réduction du prix"], 0, `Un tiers exécute le travail, le plombier paie. L’exécution en nature est le mode <b>normal</b>.`,
 ["Bonne réponse.","Une dette civile n’est pas sanctionnée par la prison.","C’est l’exécution <b>par équivalent</b>.","C’est une autre sanction, pour un manquement moins grave."],
 "En nature d’abord, par équivalent si c’est impossible.");
qcm("p5", "P|Suspendre son loyer", "ine", `Un bailleur tarde à réparer une poignée de porte. Le locataire cesse de payer tout son loyer. Est-ce permis ?`,
 ["Oui, c’est l’exception d’inexécution","Oui, après une mise en demeure","Non, c’est disproportionné","Non, un loyer ne se suspend jamais"], 2, `L’exception d’inexécution doit être utilisée de <b>bonne foi</b> et rester proportionnée.`,
 ["Le mécanisme existe, mais il est utilisé avec excès.","La mise en demeure est nécessaire, pas suffisante.","Bonne réponse.","Il peut l’être pour des réparations sérieuses."],
 "Suspendre, oui ; punir, non.");
qcm("p6", "P|Un double de clé", "ine dis", `Le vendeur d’une maison a oublié d’envoyer un double de clé. L’acheteur demande la résolution de la vente. Que décidera le juge ?`,
 ["Il l’accorde, toute faute suffit","Il la refuse, le manquement est léger","Il la refuse, la vente est unilatérale","Il l’accorde, avec un préavis"], 1, `La résolution exige un manquement suffisamment <b>grave</b>.`,
 ["La faute doit être grave.","Bonne réponse.","La vente est synallagmatique.","Le préavis concerne la résiliation."],
 "Résolution : demandée par la victime, manquement grave.");
calc("p7", "P|Réduire le prix", "ine", 5, `Un artisan devait poser 10 fenêtres identiques pour 8.000 €. Il n’en pose que 9 et ce manquement n’est pas assez grave pour résoudre le contrat.`,
 [["Quelle réduction de prix peux-tu demander, et combien restera-t-il à payer ?", [["Réduction (€)", 800], ["À payer (€)", 7200]], `La réduction est proportionnelle à la valeur de la prestation non exécutée : $8000/10=800$.`]],
 "Manquement léger : réduction de prix, par écrit ou en justice.");
qcm("p8", "P|Clause exonératoire", "ine", `Un car-wash affiche : « Nous ne répondons d’aucun dommage causé pendant le lavage. » Cette clause est-elle efficace ?`,
 ["Oui, les parties sont libres","Oui, puisqu’elle est affichée","Non, elle vide le contrat de sa substance","Non, aucune clause de ce type n’est permise"], 2, `Une clause exonératoire est licite en principe, mais pas si elle touche un élément essentiel du contrat.`,
 ["La liberté a des limites.","L’affichage ne suffit pas.","Bonne réponse.","Elles sont en principe permises."],
 "Trois limites : règle impérative ou d’ordre public, substance du contrat, dol.");
qcm("p9", "P|Marchandise volée", "fm", `Un vendeur doit livrer 200 sacs de ciment ordinaire. Ils sont volés la veille, sans faute de sa part. Est-il libéré ?`,
 ["Oui, c’est un cas de force majeure","Oui, s’il prouve le vol","Non, il a commis une faute","Non, il doit en livrer d’autres"], 3, `Le ciment est une chose de <b>genre</b> : il s’en procure ailleurs. Chacun supporte le dommage qu’il subit.`,
 ["L’exécution reste possible.","Le vol ne rend pas la livraison impossible.","Il n’y a pas de faute, mais l’obligation demeure.","Bonne réponse."],
 "Les choses de genre ne périssent pas.");
qcm("p10", "P|Perte avant la livraison", "fm ven", `Lundi, un particulier vend un tableau unique à une amie. Livraison prévue vendredi. Le tableau brûle mercredi, sans faute de personne. Le contrat ne prévoit rien. L’acheteuse doit-elle payer ?`,
 ["Non, elle n’a rien reçu","Non, le contrat est nul depuis lundi","Oui, elle est déjà propriétaire","Oui, mais la moitié"], 2, `La propriété, et le <b>risque</b> avec elle, passent dès l’accord. Les parties peuvent prévoir autre chose.`,
 ["La livraison n’est pas le moment du transfert, sauf clause.","Il était valable au départ : la chose existait.","Bonne réponse.","La loi ne prévoit pas de partage."],
 "Le risque suit la propriété. Vendeur en demeure : le risque revient sur lui.");
qcm("p11", "P|Imprévision", "fm", `Un événement imprévisible rend un contrat excessivement coûteux pour l’une des parties, sans le rendre impossible. Que peut-elle demander ?`,
 ["L’adaptation du contrat","La nullité du contrat","La rescision pour lésion","L’application d’une clause pénale"], 0, `C’est le <b>changement de circonstances</b>. Si aucune adaptation n’est possible, on peut mettre fin au contrat.`,
 ["Bonne réponse.","Le contrat était valable au départ.","La lésion s’apprécie à la conclusion.","Elle sanctionne une faute."],
 "Impossible : force majeure. Trop cher à cause de l’imprévu : imprévision.");
const TN = ["Rétroactif","Pour l’avenir"];
calc("p12", "P|Ex tunc ou ex nunc", "dis", 6, `Comment chaque mode de dissolution agit-il ?`,
 [["Modes de dissolution", [["Annulation pour dol", { opt:TN, v:0 }], ["Résolution pour faute grave", { opt:TN, v:0 }], ["Rescision pour lésion", { opt:TN, v:0 }], ["Révocation d’une donation", { opt:TN, v:0 }], ["Résiliation avec préavis", { opt:TN, v:1 }], ["Décès de l’artiste choisi pour son talent", { opt:TN, v:1 }], ["Force majeure définitive", { opt:TN, v:1 }]],
  `<p><b>Rétroactifs</b> (<i>ex tunc</i>) : annulation, rescision, résolution, révocation. <b>Pour l’avenir</b> (<i>ex nunc</i>) : résiliation, fin d’un contrat <i>intuitu personae</i>, impossibilité définitive.</p><p>Pour un contrat successif, comme un bail, même les premiers n’agissent en principe que pour l’avenir.</p>`]],
 "Annuler, rescinder, résoudre, révoquer : on efface. Résilier : on arrête.");
qcm("p13", "P|Reprendre une donation", "dis", `Dans quel cas une donation entre amis peut-elle être révoquée ?`,
 ["Le donateur a simplement changé d’avis","Un enfant naît chez le donateur","Le donataire a revendu le bien reçu","Le donataire a gravement injurié le donateur"], 3, `L’<b>ingratitude</b> est l’une des causes légales, avec la charge non exécutée et la donation entre époux.`,
 ["Une donation est en principe irrévocable.","Ton syllabus ne retient pas cette cause.","Il en est devenu propriétaire.","Bonne réponse."],
 "Charge non exécutée, ingratitude, entre époux.");
qcm("p14", "P|Arrêter d’un commun accord", "dis", `Un bailleur et une locataire décident ensemble d’arrêter le bail à la fin du mois. Comment s’appelle cette opération ?`,
 ["Une annulation","Une résiliation bilatérale","Une résolution judiciaire","Une révocation"], 1, `Les deux parties mettent fin au contrat pour l’avenir.`,
 ["Elle sanctionne un défaut à la formation.","Bonne réponse.","Elle suppose un manquement grave et un juge.","Elle ne concerne que les donations."],
 "Le mot exact vaut des points : chaque mode a sa cause.");
qcm("p15", "P|Quand devient-on propriétaire ?", "ven", `Samedi, Tim et Eva s’accordent sur la vente d’un vélo précis à 200 €. Livraison et paiement mardi. Quand Eva devient-elle propriétaire ?`,
 ["Samedi, dès l’accord","Mardi, à la livraison","Mardi, au paiement","À la signature d’un écrit"], 0, `La vente est <b>consensuelle</b> et la propriété passe par le seul échange des consentements.`,
 ["Bonne réponse.","La remise n’est pas nécessaire, sauf clause.","Le paiement non plus, sauf réserve de propriété.","L’écrit sert de preuve."],
 "Accord sur la chose et le prix = propriété transférée.");
qcm("p16", "P|Réserve de propriété", "ven", `Un magasin livre une machine payable en 12 mois, avec une clause de réserve de propriété. À qui appartient-elle pendant ces 12 mois ?`,
 ["Au client, il l’a reçue","Au client, la vente est conclue","Au vendeur, jusqu’au paiement complet","Aux deux, selon les montants payés"], 2, `La clause <b>retarde</b> le transfert de propriété.`,
 ["Recevoir la chose ne suffit pas ici.","La clause écarte la règle habituelle.","Bonne réponse.","Il n’y a pas de copropriété."],
 "Le transfert immédiat est une règle supplétive.");
qcm("p17", "P|Défaut visible", "ven", `Tu achètes une table dont un pied est visiblement cassé et tu l’emportes sans rien dire. Peux-tu encore te plaindre ?`,
 ["Oui, tout défaut est garanti","Non, tu as agréé un défaut apparent","Oui, si le vendeur le savait","Non, une vente est toujours définitive"], 1, `Enlever sans réserve vaut <b>agréation</b> : tu renonces à te plaindre des vices apparents et de la non-conformité.`,
 ["Seuls les vices <b>cachés</b> restent couverts.","Bonne réponse.","Le défaut était visible pour toi aussi.","Elle peut être remise en cause pour un vice caché."],
 "À la livraison : regarde, puis émets des réserves.");
qcm("p18", "P|Vendre le bien d’un autre", "ven", `Paul vend à Nadia, qui l’ignore, un terrain qui ne lui appartient pas. Qui peut demander la nullité de la vente ?`,
 ["Paul seulement","Le juge, d’office","Paul et Nadia","Nadia seulement"], 3, `Nullité <b>relative</b>, qui protège l’acheteur. De bonne foi, Nadia peut aussi obtenir des dommages et intérêts.`,
 ["Il ne peut pas profiter de sa propre faute.","Ce serait une nullité absolue.","Seule la partie protégée agit.","Bonne réponse."],
 "Vente de la chose d’autrui : nullité relative, pour l’acheteur.");
qcm("p19", "P|Un VTT contre de la peinture", "ven", `Ivan cède son VTT à un peintre qui, en retour, repeint son appartement. Quel est ce contrat ?`,
 ["Une vente","Un échange","Un contrat innommé","Une donation"], 2, `L’échange porte sur deux <b>droits réels</b>. Ici, l’une des prestations est un travail.`,
 ["Il n’y a pas de prix en argent.","Un travail n’est pas une chose.","Bonne réponse.","Chacun reçoit une contrepartie."],
 "Chose contre argent : vente. Chose contre chose : échange. Chose contre travail : innommé.");
qcm("p20", "P|Reprendre la chose prêtée", "pre", `Tu prêtes ta voiture pour un mois. Après dix jours, tu veux la récupérer, sans raison particulière. Le peux-tu ?`,
 ["Oui, elle t’appartient toujours","Oui, avec un préavis","Non, l’emprunteur en est propriétaire","Non, sauf besoin urgent et imprévu"], 3, `Le prêteur respecte le terme, ou la fin de l’usage convenu.`,
 ["C’est vrai, mais tu es lié par le contrat.","Le prêt à usage ne prévoit pas de préavis.","Ce serait un prêt de <b>consommation</b>.","Bonne réponse."],
 "Rester propriétaire ne permet pas de rompre le prêt.");
const PRT = ["Celui qui a remis la chose","Celui qui l’a reçue"];
calc("p21", "P|Qui supporte la perte ?", "pre", 6, `La chose disparaît par cas fortuit. Qui supporte la perte ?`,
 [["Situations", [["Voiture prêtée, détruite par la foudre pendant le prêt", { opt:PRT, v:0 }], ["Même voiture, gardée une semaine de trop", { opt:PRT, v:1 }], ["1.000 € prêtés, volés chez l’emprunteur", { opt:PRT, v:1 }], ["Bijou en dépôt, détruit par un incendie", { opt:PRT, v:0 }], ["Bijou en dépôt, porté sans permission et perdu dans un accident", { opt:PRT, v:1 }]],
  `<p>Le <b>propriétaire</b> supporte le risque. Prêt à usage et dépôt : celui qui a remis la chose. Prêt de consommation : l’emprunteur, devenu propriétaire.</p><p>Le risque change de camp si celui qui détient la chose est en retard, ou s’en sert de façon non permise.</p>`]],
 "Qui est propriétaire ? Y a-t-il retard ou usage interdit ?");
calc("p22", "P|Nominalisme monétaire", "pre", 5, `En 2016, Ana prête 10.000 € à son frère. Dix ans plus tard, les prix ont augmenté de 25 %.`,
 [["Le contrat ne prévoit rien. Combien doit-il rendre ?", [["€", 10000]], `Seul le <b>montant</b> compte, pas sa valeur.`],
  ["Le contrat prévoyait une adaptation à la hausse des prix. Combien doit-il rendre ?", [["€", 12500]], `$10000*1,25$. Les parties peuvent déroger au nominalisme.`]],
 "10.000 prêtés, 10.000 rendus, sauf clause contraire.");
calc("p23", "P|Vol à l’hôtel", "pre", 6, `Une chambre coûte 120 € par jour. Des affaires valant 20.000 € y sont volées, sans faute de l’hôtelier ni du client, et sans force majeure.`,
 [["Combien l’hôtelier doit-il au maximum ?", [["€", 12000]], `Plafond légal : 100 fois le prix journalier du logement.`],
  ["Et si le client avait confié ces affaires à l’hôtelier ?", [["€", 20000]], `Le plafond disparaît : tout le dommage est réparé.`]],
 "100 fois le prix journalier, sauf objets confiés, refus abusif de les garder ou faute de l’hôtel.");
qcm("p24", "P|Un dépositaire à vélo", "pre", `À ta demande, un voisin garde gratuitement ton vélo. Il l’utilise sans permission et se le fait voler pendant sa promenade. Doit-il t’indemniser ?`,
 ["Non, il te rendait service","Oui, il s’en est servi sans accord","Non, c’est un cas fortuit","Oui, un dépositaire l’est toujours"], 1, `Le dépositaire <b>garde</b>, il n’utilise pas. S’il s’en sert sans permission, le risque passe sur lui.`,
 ["La gratuité adoucit sa responsabilité, elle ne permet pas l’usage.","Bonne réponse.","L’usage interdit lui fait supporter le cas fortuit.","Pas en cas de force majeure, s’il a respecté ses obligations."],
 "Prêt : j’utilise. Dépôt : je garde.");
qcm("p25", "P|Signer pour quelqu’un", "aut", `Avec ta procuration, une amie signe en ton nom le bon de commande d’une voiture. Qui doit payer ?`,
 ["Ton amie, elle a signé","Toi, tu es partie à la vente","Vous deux, à parts égales","Personne, il fallait un notaire"], 1, `Dans le <b>mandat</b>, les actes engagent directement le mandant.`,
 ["Elle a agi en ton nom.","Bonne réponse.","Le mandataire n’est pas personnellement tenu.","Le mandat est consensuel."],
 "Mandant : engagé. Mandataire : agit. Procuration : l’écrit qui le prouve.");
qcm("p26", "P|Bénéfice de discussion", "aut", `Une banque réclame 8.000 € à une caution ordinaire avant d’avoir poursuivi le débiteur. Que peut répondre la caution ?`,
 ["Poursuivez d’abord le débiteur","Je ne dois que la moitié","Le contrat de prêt est nul","Je n’ai rien reçu en échange"], 0, `C’est le <b>bénéfice de discussion</b>. Une caution solidaire y a renoncé.`,
 ["Bonne réponse.","C’est le bénéfice de division, qui suppose plusieurs cautions.","Rien ne l’indique.","Le cautionnement peut être gratuit."],
 "Discussion : lui d’abord. Division : chacun sa part.");
calc("p27", "P|Trois cautions", "aut", 5, `Léa, Max et Zoé garantissent à parts égales une dette de 12.000 €. Le débiteur ne peut rien payer.`,
 [["Les cautions ne sont pas solidaires et demandent la division. Combien doit chacune ?", [["€", 4000]], `$12000/3$.`],
  ["Léa s’est engagée <b>solidairement</b> avec le débiteur. Combien la banque peut-elle lui réclamer ?", [["€", 12000]], `Elle a renoncé aux bénéfices de discussion et de division. Elle se retournera ensuite contre le débiteur.`]],
 "Le mot « solidairement » coûte cher.");
qcm("p28", "P|Céder ses factures", "aut", `Une entreprise cède ses factures à une société spécialisée, qui en devient titulaire et les recouvre contre une commission. Quel est ce contrat ?`,
 ["Un mandat de recouvrement","Un cautionnement","Une franchise","Un affacturage"], 3, `Le factoring repose sur une <b>cession de créances</b>.`,
 ["Dans ce cas, l’entreprise resterait titulaire de ses créances.","Aucune dette n’est garantie.","Il n’y a ni marque ni savoir-faire.","Bonne réponse."],
 "Créance cédée : affacturage. Créance gardée : mandat.");
qcm("p29", "P|Reconnaître un leasing", "aut", `Quel élément distingue le leasing d’une simple location ?`,
 ["L’option d’achat finale","Le paiement d’un loyer","La durée déterminée","L’accord des parties"], 0, `Un bail et une promesse de vente, avec une <b>valeur résiduelle</b> fixée dès le départ.`,
 ["Bonne réponse.","Les deux en ont un.","Un bail peut aussi avoir une durée fixe.","Les deux se forment par accord."],
 "Leasing = bail + option d’achat.");
open("o1", "P|Cas pratique : la cuisine jamais posée", "ine dis", 11, `<p>Sami commande une cuisine à un menuisier pour 12.000 €. Il verse 4.000 €. Trois mois après la date prévue, rien n’est posé et le menuisier ne répond plus. Explique à Sami toutes ses possibilités, dans l’ordre.</p>`,
 ["Contrat synallagmatique, inexécution fautive","Mise en demeure, par écrit et avec preuve","Exception d’inexécution : ne pas payer le solde","Exécution en nature, si nécessaire par un remplaçant aux frais du menuisier","Dommages et intérêts","Résolution : juge, clause résolutoire ou notification écrite","Conditions : manquement grave","Effet rétroactif : récupération des 4.000 €","Notification à ses risques et périls"],
 `<ol><li><b>Mettre en demeure</b> le menuisier, par lettre recommandée. Sans réaction, les dommages et intérêts deviennent dus.</li><li><b>Suspendre</b> le paiement des 8.000 € restants : exception d’inexécution, ici proportionnée.</li><li><b>Demander l’exécution</b> au juge, avec un remplaçant aux frais du menuisier si nécessaire, et des dommages et intérêts.</li><li><b>Ou demander la résolution</b> : le manquement est grave. Trois voies : le juge, une clause résolutoire, ou une notification écrite qui précise les manquements, à ses risques et périls. Le contrat disparaît rétroactivement : le menuisier rend les 4.000 € et répare le dommage.</li></ol><p>Sami doit choisir : exiger la cuisine, ou sortir du contrat.</p>`,
 "Mise en demeure, puis suspendre, exécuter ou résoudre.");
open("o2", "P|Trois mots à ne pas confondre", "dis", 8, `Explique la différence entre annulation, résolution et résiliation. Pour chacune : cause, moment de la cause, effet, exemple.`,
 ["Annulation : défaut au moment de la formation","Annulation : effet rétroactif","Résolution : manquement grave, contrat synallagmatique, après la formation","Résolution : effet rétroactif","Résiliation : volonté d’une ou des deux parties, contrat valable","Résiliation : effet pour l’avenir","Contrats successifs : pas de vraie rétroactivité","Trois exemples corrects"],
 `${tb("#|Annulation|Résolution|Résiliation","Cause|défaut de formation|manquement grave|volonté d’une ou des deux parties","Moment|dès la conclusion|après la conclusion|pendant l’exécution","Contrats|tous|synallagmatiques|surtout à durée indéterminée","Effet|rétroactif|rétroactif|pour l’avenir","Exemple|vente conclue par dol|prix jamais payé|congé donné par une locataire")}<p>Pour un contrat successif, la rétroactivité est limitée : on ne peut pas « rendre » des mois d’occupation.</p>`,
 "Malade à la naissance, blessé en route, ou arrêté volontairement.");
open("o3", "P|Cas pratique : le moteur fissuré", "ven", 9, `Inès achète une voiture d’occasion à un particulier. Deux semaines plus tard, le moteur casse à cause d’une fissure ancienne, impossible à voir. Le vendeur l’ignorait. Est-il responsable ? Et si la fissure était visible au moment de l’achat ? Et si le contrat excluait la garantie ?`,
 ["Obligation de garantie des vices cachés","Quatre conditions : non apparent, existant à la vente, nuisible à l’usage, grave","Application au cas : conditions réunies","Garantie due même si le vendeur ignorait le vice","Vice visible : agréation, plus de recours","Clause : le vendeur peut limiter sa garantie, sauf dol"],
 `<p><b>Oui.</b> Le vendeur garantit les vices cachés, même s’il les ignorait. Les quatre conditions sont réunies : le défaut n’était pas visible, il existait déjà, il empêche l’usage de la voiture, et Inès ne l’aurait pas achetée à ce prix.</p><p><b>Fissure visible.</b> Vice apparent : en prenant la voiture sans réserve, Inès l’a agréé. Pas de recours.</p><p><b>Clause d’exclusion.</b> Elle est permise entre particuliers : la garantie peut être limitée. Elle ne protège pas un vendeur qui <b>connaissait</b> le défaut et l’a caché : ce serait un dol.</p>`,
 "Caché, antérieur, nuisible, grave.");
open("o4", "P|Deux prêts", "pre", 8, `Compare le prêt à usage et le prêt de consommation : objet, propriété, risques, restitution, gratuité. Un exemple de chacun.`,
 ["Usage : chose d’espèce ; consommation : chose de genre","Usage : le prêteur reste propriétaire","Consommation : l’emprunteur devient propriétaire","Risque : prêteur ou emprunteur","Restitution de la même chose, ou d’une quantité équivalente","Usage : essentiellement gratuit ; consommation : gratuit ou avec intérêts","Nominalisme pour l’argent","Deux exemples corrects"],
 `${tb("#|Prêt à usage (commodat)|Prêt de consommation (mutuum)","Chose|d’espèce|de genre","Propriétaire pendant le prêt|le prêteur|l’emprunteur","Risque de perte fortuite|le prêteur, sauf exceptions|l’emprunteur","À rendre|la chose elle-même|même quantité et même qualité","Prix|essentiellement gratuit|gratuit ou avec intérêts","Exemple|une voiture|une somme d’argent")}<p>Dans les deux cas, c’est un contrat <b>réel</b>. Un prêt à usage payant serait une location.</p>`,
 "Rendre la même chose, ou une chose pareille ?");

syn("1. Durée du contrat", [
 ["Indéterminée",1,`<p>Résiliation à tout moment, avec congé et préavis fixé par la loi, le contrat, ou raisonnable.</p>`],
 ["Déterminée",1,`<p>Pas de fin anticipée, sauf accord, loi ou usages. Durée maximale : 99 ans. Le mandat reste révocable à tout moment.</p>`],
 ["Prorogation ou renouvellement",0,`<p>Prorogation : on repousse le terme, avant la fin. Renouvellement : nouveau contrat, parfois tacite, de durée indéterminée si rien n’est prévu.</p>`] ]);
syn("2. Inexécution fautive", [
 ["Mise en demeure",1,`<p>Rappel clair et ferme de l’obligation, sans forme particulière en principe. Effets : dommages et intérêts, transfert du <b>risque</b>, et interruption possible de la prescription si elle vient d’un avocat ou d’un huissier.</p>`],
 ["Quand elle est inutile",1,`<p>Clause ou loi, exécution impossible, délai essentiel dépassé, obligation de ne pas faire, refus déclaré.</p>`],
 ["Exécution en nature",1,`<p>La règle, sauf abus de droit. Le créancier peut être autorisé à faire exécuter par un tiers, aux frais du débiteur.</p>`],
 ["Par équivalent",0,`<p>Dommages et intérêts, quand l’exécution n’est plus possible.</p>`],
 ["Exception d’inexécution",1,`<p>Contrat synallagmatique : je suspends ma prestation tant que l’autre n’exécute pas la sienne. De bonne foi, <b>proportionnée</b>. Possible par anticipation, avec notification écrite.</p>`],
 ["Résolution",1,`<p>Manquement grave. Trois voies : <b>juge</b>, <b>clause résolutoire</b>, <b>notification</b> écrite aux risques de son auteur. Effet rétroactif.</p>`],
 ["Réduction du prix",0,`<p>Manquement moins grave : réduction proportionnelle à ce qui manque.</p>`],
 ["Clauses exonératoires",1,`<p>Permises, sauf règle impérative ou d’ordre public, élément essentiel du contrat, ou <b>dol</b>.</p>`] ]);
syn("3. Inexécution sans faute", [
 ["Force majeure",1,`<p>Événement étranger au débiteur, qui rend l’exécution impossible. Il n’est pas responsable. Chacun supporte son propre dommage.</p>`],
 ["Trois questions",1,`<ol><li>Obligation <b>principale</b> ou accessoire ?</li><li>Impossibilité <b>définitive</b> ou temporaire ?</li><li><b>Totale</b> ou partielle ?</li></ol>${tb("Obligation principale|Effet","définitive et totale|contrat dissous","définitive et partielle|partie concernée dissoute si le contrat est divisible, sinon tout","temporaire|suspension")}<p>Obligation accessoire : le contrat survit, avec une éventuelle réduction de prix.</p>`],
 ["Imprévision",1,`<p>Circonstances nouvelles et imprévisibles, exécution excessivement onéreuse : adaptation du contrat, ou sa fin.</p>`] ]);
syn("4. Dissolution", [
 ["Rétroactive (<i>ex tunc</i>)",1,`<ul><li><b>Annulation</b> : défaut de formation.</li><li><b>Rescision</b> : lésion.</li><li><b>Résolution</b> : manquement grave ou condition résolutoire.</li><li><b>Révocation</b> : donation (charge non exécutée, ingratitude, entre époux).</li></ul>`],
 ["Pour l’avenir (<i>ex nunc</i>)",1,`<ul><li><b>Résiliation</b> unilatérale ou bilatérale.</li><li>Fin d’un contrat <i>intuitu personae</i> : décès, perte des qualités.</li><li>Impossibilité <b>définitive</b> d’exécuter.</li></ul>`],
 ["Contrats successifs",1,`<p>En principe, aucun effet rétroactif. Restitution par équivalent.</p>`] ]);
syn("5. Vente et échange", [
 ["Vente",1,`<p>Chose contre prix en <b>argent</b>. Consensuelle. Propriété et risques passent dès l’accord, sauf clause. Interdite en principe entre époux, d’après ton syllabus.</p>`],
 ["Obligations du vendeur",1,`<ol><li><b>Délivrer</b> une chose conforme.</li><li>Garantir contre l’<b>éviction</b> : possession paisible.</li><li>Garantir contre les <b>vices cachés</b> : possession utile.</li></ol>`],
 ["Vice caché",1,`<p>Non apparent, existant à la vente, nuisible à l’usage, assez grave. Dû même si le vendeur l’ignorait.</p>`],
 ["Obligations de l’acheteur",1,`<p>Réceptionner (attention à l’<b>agréation</b>) et payer. Le prix est en argent, certain et sérieux.</p>`],
 ["Acheteur qui ne paie pas",0,`<p>Le vendeur peut suspendre la livraison, exiger le paiement, demander la résolution avec dommages et intérêts, ou récupérer son bien.</p>`],
 ["Contrat d’entreprise",0,`<p>Un « service vendu » est un contrat d’entreprise : un travail indépendant contre un prix.</p>`],
 ["Échange",0,`<p>Deux droits réels croisés. Différence compensée par une <b>soulte</b>, qui ne peut dépasser la valeur de la chose. Pas de rescision pour lésion. Frais partagés.</p>`] ]);
syn("6. Prêt et dépôt", [
 ["Prêt à usage",1,`<p>Chose d’espèce, gratuit. L’emprunteur use normalement, entretient, rend la chose. Dépenses extraordinaires urgentes : il avance, le prêteur rembourse.</p>`],
 ["Prêt de consommation",1,`<p>Choses de genre. L’emprunteur devient propriétaire, rend la même quantité. Avec intérêts, si c’est prévu. <b>Nominalisme</b> pour l’argent.</p>`],
 ["Dépôt ordinaire",1,`<p>Garder un meuble et le rendre à la première demande. Interdiction de s’en servir. Dépôt gratuit demandé par le déposant : soins que l’on donne à ses propres affaires.</p>`],
 ["Autres dépôts",0,`<p>Irrégulier : choses de genre. Nécessaire : forcé par les circonstances. Séquestre : chose disputée, même un immeuble.</p>`],
 ["Hôtel",0,`<p>Responsabilité renforcée, plafonnée à 100 fois le prix journalier. Pas de plafond si l’objet a été confié, refusé à tort ou si l’hôtel est en faute.</p>`] ]);
syn("7. Autres contrats", [
 ["Mandat",1,`<p>Accomplir un <b>acte juridique</b> au nom du mandant. Naturellement gratuit. Le mandataire exécute et rend compte ; le mandant rembourse et paie si c’est prévu. Exclus : mariage, testament.</p>`],
 ["Cautionnement",1,`<p>Contrat accessoire, sûreté <b>personnelle</b>. Bénéfices de <b>discussion</b> et de <b>division</b>, perdus en cas de solidarité. Caution gratuite : nullité si le montant est manifestement disproportionné. La caution qui paie est subrogée dans les droits du créancier.</p>`],
 ["Affacturage",0,`<p>Cession de créances à court terme à un factor, qui les recouvre contre commission.</p>`],
 ["Franchise",0,`<p>Marque, enseigne, savoir-faire et assistance, contre rémunération. Franchisé et franchiseur restent indépendants.</p>`],
 ["Leasing",0,`<p>Bail avec option d’achat pour une valeur résiduelle fixée au départ. Biens d’équipement professionnels, dans le régime légal.</p>`] ]);

_c.PATTERNS = [ { t:"Un débiteur qui n’exécute pas", n:"Chapitres 8 et 9", d:"Fautif : mise en demeure, exécution, résolution. Non fautif : force majeure. La première question est toujours la faute.", ex:["d8-p3","d8-p5","d8-p6","d8-p9","d8-o1"] }, { t:"Le mot juste pour la fin d’un contrat", n:"Liste fermée du chapitre 10", d:"Annulation, rescision, résolution, révocation, résiliation : cause et effet de chacune.", ex:["d8-p12","d8-p13","d8-p14","d8-o2"] }, { t:"Reconnaître un contrat spécial", n:"Neuf contrats décrits", d:"Un court récit, un seul élément distinctif : prix en argent, remise, acte juridique, cession, option d’achat.", ex:["d8-p19","d8-p25","d8-p28","d8-p29"] } ];
_c.TRAPS = [ ["Vocabulaire","Résolution et résiliation","Résolution : faute, on efface. Résiliation : volonté, on arrête."],["Raisonnement","Force majeure pour une chose de genre","Elle ne libère pas : il faut en trouver d’autres."],["Raisonnement","La propriété passe à la livraison","Non, dès l’accord, sauf clause."],["Énoncé","Vice visible","L’enlever sans réserve, c’est l’accepter."],["Raisonnement","Exception d’inexécution utilisée comme punition","Elle doit rester proportionnée."],["Calcul","Indexer un prêt d’argent sans clause","Nominalisme : même montant."],["Énoncé","« Solidairement » dans un cautionnement","Plus de discussion ni de division."],["Vocabulaire","Prêt et dépôt","On utilise la chose prêtée, on garde la chose déposée."] ];
_c.FORMULAS = [ ["Mise en demeure","Sommation claire d’exécuter l’obligation","Préalable, sauf exceptions"],["Exception d’inexécution","Suspendre sa prestation tant que l’autre n’exécute pas","Synallagmatique, proportionnée"],["Résolution","Effacer un contrat pour manquement grave","Juge, clause ou notification"],["Résiliation","Arrêter un contrat pour l’avenir","Unilatérale ou bilatérale"],["Force majeure","Événement étranger qui rend l’exécution impossible","Pas de responsabilité"],["Imprévision","Changement imprévisible qui rend le contrat excessivement onéreux","Adapter ou mettre fin"],["Agréation","Accepter la chose livrée","Plus de recours pour les vices apparents"],["Vice caché","Défaut non apparent, antérieur, nuisible et grave","Garantie du vendeur"],["Soulte","Argent qui compense la différence dans un échange","Au plus la valeur de la chose"],["Nominalisme","On rend le montant prêté, pas sa valeur","Sauf clause"],["Mandat","Accomplir un acte juridique au nom d’autrui","Engage le mandant"],["Bénéfice de discussion","La caution renvoie d’abord vers le débiteur","Sauf solidarité"],["Leasing","Bail avec option d’achat","Valeur résiduelle"] ];
_c.COMPARE = [ { t:"Vente, échange, entreprise, bail", h:["","On donne","On reçoit"], r:[["Vente","la propriété d’une chose","de l’argent"],["Échange","un droit réel","un droit réel"],["Entreprise","un travail indépendant","un prix"],["Bail","l’usage d’une chose","un loyer"]] }, { t:"Prêt à usage, prêt de consommation, dépôt", h:["","Prêt à usage","Prêt de consommation","Dépôt ordinaire"], r:[["But","utiliser","consommer","garder"],["Propriétaire","prêteur","emprunteur","déposant"],["À rendre","la chose","l’équivalent","la chose, à la demande"]] } ];
_c.REFLEXES = ["Faute ou force majeure ? Tout part de là.","Annulation, résolution : on efface. Résiliation : on arrête.","Le risque suit la propriété.","Caché, antérieur, nuisible, grave.","Solidaire : la caution paie tout, tout de suite."];
_c.CARDS = [ ["Fin d’un contrat à durée indéterminée ?","À tout moment, avec préavis raisonnable."],["Trois cas où la mise en demeure est inutile ?","Clause ou loi, exécution impossible ou trop tardive, obligation de ne pas faire violée."],["Mode normal d’exécution forcée ?","En nature."],["Trois voies de la résolution d’un contrat ?","Juge, clause résolutoire, notification."],["Force majeure temporaire ?","Le contrat est suspendu."],["Quatre modes rétroactifs de dissolution d’un contrat ?","Annulation, rescision, résolution, révocation."],["Trois causes de révocation d’une donation ?","Charge non exécutée, ingratitude, donation entre époux."],["Quand la propriété passe-t-elle dans une vente ?","Dès l’accord, sauf clause."],["Quatre conditions du vice caché ?","Non apparent, antérieur, nuisible, grave."],["Trois qualités du prix dans une vente ?","En argent, certain, sérieux."],["Prêt d’argent : qui devient propriétaire ?","L’emprunteur."],["Plafond de la responsabilité de l’hôtelier ?","100 fois le prix journalier du logement."],["Deux protections de la caution ?","Discussion et division."],["Affacturage ?","Cession de créances à un factor."] ];
