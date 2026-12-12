# Testeurs naïfs, tour 2 (2026-12-12), version 8b272e3

Notes : testeur 1 (Carlos, 38 ans, Floride, classe 3) 8 / 8 / 8 ; testeur 2 (Maya, 24 ans, Denver, aide, revenu incertain) 7 / 8 / 7 ; testeur 3 (Robert, 66 ans, New Jersey, classe 1, permis) 7 / 8 / 6. Moyennes : clarté 7,3 ; facilité 8,0 ; utilité 7,0.

| Difficulté | Testeurs | Décision |
|---|---|---|
| Parenthèses orphelines dans « Where you can ride » et « Sidewalks » (citations imbriquées mal retirées) | 1, 3 | corrigé : retrait équilibré des citations (`enClair`), test ajouté |
| Texte français dans un libellé de source (« site officiel bloqué… copie Wayback ») | 3 | corrigé : libellés remis en anglais à la fusion (« official site unavailable when checked; read on the Internet Archive copy of … ») |
| Bandeau « Example for a $1,500 bike » sans exemple affiché (page des aides) | 1, 3 | corrigé : bandeau seulement quand un État est choisi |
| « Next step » des aides contraire au mécanisme (remise en caisse au Colorado) | 2 | corrigé : étape propre au programme qui paie le plus (en caisse / après achat / dossier avant achat) |
| Montants différents entre l'accueil (« amount not published ») et l'outil (1 000 $, 675 $) | 2 | corrigé : l'accueil affiche le montant sous condition de revenu, ou « by price band » |
| « Not open yet, until March 22 » ambigu ; « Amount not published » puis 1 000 $ | 2 | corrigé : « Opens January 11, 2027 », « Only for qualifying households: $1,000 » |
| Hausse du crédit Colorado au 1er janvier 2027 cachée dans un repli | 2 | corrigé : la ligne d'état du programme s'affiche dans la carte (« $225 off in 2026, rising to $450… ») |
| Nom de Denver en double (zone + organisme) | 2 | corrigé : zone omise quand l'organisme la contient |
| Quel permis au New Jersey ? | 3 | corrigé : « a driver’s license, or an e-bike or moped license (available from 15) » |
| Chapeau de la page permis contraire au verdict du New Jersey | 3 | corrigé : « In most states (41 of the 51 we read) no license is needed…; a few, like New Jersey since 2026, now require one » |
| « standard amount » jargon | 2 | corrigé : « This is the amount anyone eligible gets; with a low enough income you may get more » |
| Plafond de revenu en dollars absent pour l'aide d'État du Colorado | 2 | non retenu : la page du Colorado Energy Office ne publie pas de montant par comté lisible ; on n'écrit pas un chiffre non lu |
| Démarche d'immatriculation au New Jersey (guichet, coût, délai) | 3 | non retenu : frais et délais non relevés sur une source officielle ; la page New Jersey cite la période de grâce et le renvoi à la MVC |
| Classe à choisir alors que le New Jersey n'a pas de classes | 3 | non retenu : la carte affiche déjà la catégorie du New Jersey (« New Jersey has its own categories… ») au-dessus des lignes |
| Phrase « a class 3 belongs on roads and in bike lanes » de la page classe 3, lue comme contraire au oui floridien | 1 | non retenu : la phrase suit « In 16 jurisdictions… unless the owner of the path opens them » ; le vérificateur donne la règle de chaque État |
| Âge prérempli à 35 | 1, 3 | non retenu : personnage d'exemple unique du site (§9.3), marqué « Example… not your result » |
| Accueil centré sur les lois, aides au 6e écran | 2 | non retenu : la requête du titre est « e-bike laws by state » ; le menu « Money » mène aux aides en un geste |
| Mot « jurisdictions » | 3 | non retenu : exact (50 États + DC) ; remplacé dans les chapeaux où il gênait (« of the 51 we read », « states (counting DC) ») |
