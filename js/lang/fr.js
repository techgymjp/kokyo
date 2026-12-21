// Français (French)
export default {
  docTitle: 'Kokyo Runner', howtoPageTitle: 'Comment jouer - Kokyo Runner',
  loading: 'Chargement…', loadCourse: 'Construction du parcours…', loadCity: 'Construction de la ville…',
  title: 'Kokyo Runner', sub: 'Faites le tour du Palais impérial de Tokyo à vélo de route (environ 6 km).<br>Évitez joggeurs, piétons, voitures et motos, et rejoignez l’arrivée à Nijubashi-mae !',
  stage: 'Étape', start: 'Départ', howto: 'Comment jouer', lang: 'Langue / Language',
  credit: 'Bâtiments : MLIT Project PLATEAU / Relief et eau : GSI Japan / Routes : © contributeurs OpenStreetMap / Données urbaines : <a href="https://github.com/techgymjp/tarzan" target="_blank">Tarzan Dai-Tokyo</a>',
  pause: 'Pause', resume: 'Reprendre', toTitle: 'Accueil', next: 'Étape suivante', retry: 'Rejouer', share: 'Partager',
  brake: 'Frein', dash: 'Sprint', stamina: 'Énergie', passed: 'Doublés', behindCam: 'Arrière',
  tod_morning: 'Matin', tod_day: 'Jour', tod_dusk: 'Soir', tod_night: 'Nuit',
  locked: '🔒 Terminez l’étape précédente pour débloquer',
  best: 'Record ({s}) : {t}  Score {n}', bestNone: 'Record ({s}) : aucun pour l’instant',
  go: 'Départ de Nijubashi-mae ! Direction Otemon', goal: '🏁 Tour du Palais bouclé !', goalFlash: '🎆 Arrivée !',
  resWhere: '{km} km (près de {p})',
  resStats: 'Score <b>{score}</b><br>Doublés {passed} / Frôlés de près {near} / Accrochages {graze} / Vitesse max {max} km/h',
  newBest: '🎉 Nouveau record !', bestShort: 'Record {t}', unlocked: '  🔓 Étape « {s} » débloquée !', allClear: '  🏆 Toutes les étapes terminées !',
  shareOk: 'J’ai fait le tour du Palais impérial en {t} sur #KokyoRunner (étape {s}) {stars} Score {score}',
  shareNg: 'Sur #KokyoRunner, j’ai tenu {km} km : {why} (étape {s})',
  graze: 'Accroché !', slip: 'Faufilé +50', near: 'De justesse ! +300', carBehind: 'Voiture derrière !', motoBehind: 'Moto derrière !',
  noStamina: 'Plus d’énergie ! Relâchez Sprint pour récupérer', chidori: 'Chidorigafuchi : voitures en face sur la route étroite, pavés sur le trottoir. Par où ?',
  oniNear: '👹 L’oni approche ! Sprintez !', event: '⚠ Incident de Sakuradamon ! Le cortège d’Ii Naosuke traverse',
  hitOni: 'Rattrapé par l’oni !', hitHikyaku: 'Collision avec un messager hikyaku !', hitRunner: 'Collision avec un joggeur !', hitWalker: 'Collision avec un piéton !',
  hitCar: 'Percuté par une voiture !', hitCarBehind: 'Percuté par une voiture par l’arrière !', hitMoto: 'Collision avec une moto !',
  hitProcession: 'Foncé dans le cortège d’Ii Naosuke !', hitCarriage: 'Foncé dans le carrosse d’Ii Naosuke !',
  next_: 'Suite : {p} {m} m', goalNext: 'Arrivée : Nijubashi-mae',
  zoneWalk: 'Trottoir', zoneCobble: 'Trottoir (pavés)', zoneRunner: 'Voie joggeurs', zoneOneway: 'Voie auto (par derrière) ⚠', zoneOncoming: 'Voie inverse ⚠',
  oniDist: '👹 Oni à {m} m', up: 'Montée {g}%', down: 'Descente {g}%',
  howtoTitle: 'Comment jouer', back: 'Accueil', privacy: 'Politique de confidentialité', adSettings: 'Paramètres des annonces',
  privacyUrl: 'https://techgym.jp/privacy-policy-en/',
  // web-only:start
  getAndroid: 'Appli Android (Google Play)',
  howtoStore: '<p class="store-link">Aussi sur Android : <a href="https://play.google.com/store/apps/details?id=jp.techgym.kokyo" target="_blank" rel="noopener">Disponible sur Google Play</a></p>',
  // web-only:end
  redoWatch: '▶ Regarder une pub pour continuer', redoNote: 'Reprise juste avant la chute ({n} restantes)', redoNext: 'Résultats ({s})', redoLoading: 'Chargement de la pub…', redoFail: 'Impossible de charger une pub',
  redoCount: '  Reprises : {n}', redoShare: ' (reprises : {n})',
  howtoBack: '← Retour au jeu',
  // 遊び方 (タイトル画面の「遊び方」と howto.html に出す)
  howtoHtml: `
<h1>Kokyo Runner : comment jouer</h1>
<p>Faites le tour du Palais impérial de Tokyo à vélo de route (environ 6 km). Évitez joggeurs, piétons, voitures et motos, et rejoignez l’arrivée à Nijubashi-mae.</p>
<h2>Parcours</h2>
<p>Départ sur la route métropolitaine 301 de Tokyo à Nijubashi-mae : on longe les douves du palais dans le sens inverse des aiguilles d’une montre pour revenir à Nijubashi-mae (environ 5,9 km).</p>
<p class="route">Nijubashi-mae → Wadakura-mon → Porte Otemon → Porte Hirakawa-mon → Takebashi → Porte Shimizu-mon → Kudanshita → Porte Tayasu-mon (Nippon Budokan) → Haut de Kudan-zaka → Chidorigafuchi → Carrefour de Chidorigafuchi → Porte Hanzomon → Théâtre national → Miyakezaka → Porte Sakuradamon → Iwaidabashi → Nijubashi-mae</p>
<p>Près des lieux remarquables (gare de Tokyo, porte Otemon, Nippon Budokan, Chidorigafuchi, porte Hanzomon, Palais de la Diète nationale, TECH GYM Tokyo, porte Sakuradamon, pont Nijubashi, etc.), la caméra change d’angle pour les mettre en valeur.</p>
<h2>Commandes</h2>
<table class="keys">
  <tr><th></th><th>PC</th><th>Mobile</th></tr>
  <tr><td>Gauche / Droite</td><td>← → / A D</td><td>◀ ▶</td></tr>
  <tr><td>Frein</td><td>↓ / S</td><td>Frein</td></tr>
  <tr><td>Sprint</td><td>↑ / W / Space</td><td>Sprint</td></tr>
</table>
<h2>Règles</h2>
<ul class="rules">
  <li>Les étapes s’enchaînent Matin → Jour → Soir → Nuit, avec de plus en plus de monde et de circulation. Terminez une étape pour débloquer la suivante</li>
  <li>Vous pédalez automatiquement jusqu’à 40 km/h. Le <b>Sprint</b> ne consomme de l’énergie qu’au-delà de 40 km/h ; à zéro, impossible de dépasser 40 km/h (l’énergie se recharge quand vous ne sprintez pas). Accélérer jusqu’à 40 km/h ne coûte jamais d’énergie</li>
  <li>Les pentes suivent le relief réel : Kudan-zaka est une montée lente, et la descente de Miyakezaka atteint 80 km/h !</li>
  <li>Percuter un piéton, un joggeur, une voiture ou une moto met fin à la partie (simplement frôler le bord vous ralentit : « Accroché ! »). Forcer le passage entre deux ou trois joggeurs côte à côte compte aussi comme un accrochage</li>
  <li>La route 301 (Iwaidabashi → Otemon → Takebashi) est à sens unique : la voie de gauche est réservée aux joggeurs et les voitures arrivent par derrière sur les autres voies. Ailleurs, les voitures arrivent en face sur les voies inverses</li>
  <li>À Chidorigafuchi, vous remontez à contresens une route étroite à une voie : voitures et motos foncent droit sur vous. Le large trottoir (Chidorigafuchi Ryokudo) est en pavés cahoteux et très fréquenté. À vous de choisir</li>
  <li>Aux étapes Jour, Soir et Nuit, un oni sur un nuage vous poursuit. S’il vous rattrape, c’est perdu</li>
  <li>Juste avant Sakuradamon, le cortège d’Ii Naosuke traverse la route… faufilez-vous dans les brèches !</li>
  <li>Dans l’appli, après une chute, vous pouvez regarder une pub pour reprendre juste avant l’accident (jusqu’à 5 fois par partie ; les résultats indiquent le nombre de reprises utilisées)</li>
</ul>
`,
  // 地名・名所 (コースのラベルと名所の名前)
  names: {
  '二重橋前': 'Nijubashi-mae', '和田倉門': 'Wadakura-mon', '大手門': 'Porte Otemon', '竹橋': 'Takebashi', '清水門': 'Porte Shimizu-mon',
  '九段下': 'Kudanshita', '田安門': 'Porte Tayasu-mon', '九段坂上': 'Haut de Kudan-zaka', '千鳥ヶ淵': 'Chidorigafuchi', '千鳥ヶ淵交差点': 'Carrefour de Chidorigafuchi',
  '半蔵門': 'Porte Hanzomon', '国立劇場': 'Théâtre national', '三宅坂': 'Miyakezaka', '桜田門': 'Porte Sakuradamon', '祝田橋': 'Iwaidabashi',
  '東京駅 丸の内駅舎': 'Gare de Tokyo (bâtiment Marunouchi)', '和気清麻呂像': 'Statue de Wake no Kiyomaro', '平川門': 'Porte Hirakawa-mon',
  '日本武道館': 'Nippon Budokan', '国会議事堂': 'Palais de la Diète nationale', 'テックジム東京本校': 'TECH GYM Tokyo', '二重橋': 'Pont Nijubashi', '和田倉噴水公園': 'Parc des fontaines de Wadakura',
  },
};
