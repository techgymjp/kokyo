// English
export default {
  docTitle: 'Kokyo Runner', howtoPageTitle: 'How to play - Kokyo Runner',
  loading: 'Loading…', loadCourse: 'Building the course…', loadCity: 'Building the city…',
  title: 'Kokyo Runner', sub: 'Ride a road bike around the Imperial Palace in Tokyo (about 6 km).<br>Dodge runners, pedestrians, cars and motorbikes, and finish at Nijubashi-mae!',
  stage: 'Stage', start: 'Start', howto: 'How to play', lang: 'Language',
  credit: 'Buildings: MLIT Project PLATEAU / Elevation & water: GSI Japan / Roads: © OpenStreetMap contributors / City data: <a href="https://github.com/techgymjp/tarzan" target="_blank">Tarzan Dai-Tokyo</a>',
  pause: 'Paused', resume: 'Resume', toTitle: 'Title', next: 'Next stage', retry: 'Retry', share: 'Share',
  brake: 'Brake', dash: 'Dash', stamina: 'Stamina', passed: 'Passed', behindCam: 'Behind',
  tod_morning: 'Morning', tod_day: 'Day', tod_dusk: 'Dusk', tod_night: 'Night',
  locked: '🔒 Finish the previous stage to unlock',
  best: 'Best ({s}): {t}  Score {n}', bestNone: 'Best ({s}): no record yet',
  go: 'Start at Nijubashi-mae! Head to Otemon', goal: '🏁 You rode around the Palace!', goalFlash: '🎆 Goal!',
  resWhere: '{km} km (near {p})',
  resStats: 'Score <b>{score}</b><br>Passed {passed} / Close calls {near} / Grazes {graze} / Top speed {max} km/h',
  newBest: '🎉 New best time!', bestShort: 'Best {t}', unlocked: '  🔓 Stage "{s}" unlocked!', allClear: '  🏆 All stages cleared!',
  shareOk: 'I rode around the Imperial Palace in {t} on #KokyoRunner ({s} stage) {stars} Score {score}',
  shareNg: 'On #KokyoRunner I got {km} km: {why} ({s} stage)',
  graze: 'Grazed!', slip: 'Squeeze +50', near: 'Close call! +300', carBehind: 'Car behind!', motoBehind: 'Motorbike behind!',
  noStamina: 'Out of stamina! Release Dash to recover', chidori: 'Chidorigafuchi: oncoming cars on the narrow road, cobbles on the sidewalk. Which way?',
  oniNear: '👹 The oni is close! Dash!', event: '⚠ Sakuradamon Incident! Ii Naosuke\'s procession is crossing',
  hitOni: 'Caught by the oni!', hitHikyaku: 'Hit a hikyaku messenger!', hitRunner: 'Hit a runner!', hitWalker: 'Hit a pedestrian!',
  hitCar: 'Hit by a car!', hitCarBehind: 'Hit by a car from behind!', hitMoto: 'Hit a motorbike!',
  hitProcession: 'Crashed into Ii Naosuke\'s procession!', hitCarriage: 'Crashed into Ii Naosuke\'s carriage!',
  next_: 'Next: {p} {m}m', goalNext: 'Goal: Nijubashi-mae',
  zoneWalk: 'Sidewalk', zoneCobble: 'Sidewalk (cobbles)', zoneRunner: 'Runner lane', zoneOneway: 'Car lane (cars behind) ⚠', zoneOncoming: 'Oncoming lane ⚠',
  oniDist: '👹 Oni {m}m behind', up: 'Uphill {g}%', down: 'Downhill {g}%',
  howtoTitle: 'How to play', back: 'Title', privacy: 'Privacy policy', adSettings: 'Ad settings',
  privacyUrl: 'https://techgym.jp/privacy-policy-en/',
  // web-only:start
  getAndroid: 'Android app (Google Play)',
  howtoStore: '<p class="store-link">Also on Android: <a href="https://play.google.com/store/apps/details?id=jp.techgym.kokyo" target="_blank" rel="noopener">Get it on Google Play</a></p>',
  // web-only:end
  redoWatch: '▶ Watch an ad to keep riding', redoNote: 'Resume just before the crash ({n} left)', redoNext: 'Results ({s})', redoLoading: 'Loading ad…', redoFail: 'Could not load an ad',
  redoCount: '  Retries: {n}', redoShare: ' (retries: {n})',
  howtoBack: '← Back to the game',
  // 遊び方 (タイトル画面の「遊び方」と howto.html に出す)
  howtoHtml: `
<h1>Kokyo Runner: How to play</h1>
<p>Ride a road bike around the Imperial Palace in Tokyo (about 6 km). Dodge runners, pedestrians, cars and motorbikes, and finish at Nijubashi-mae.</p>
<h2>Course</h2>
<p>Start on Tokyo Metropolitan Route 301 at Nijubashi-mae, ride counterclockwise along the palace moats, and come back to Nijubashi-mae (about 5.9 km).</p>
<p class="route">Nijubashi-mae → Wadakura-mon → Otemon Gate → Hirakawa-mon Gate → Takebashi → Shimizu-mon Gate → Kudanshita → Tayasu-mon Gate (Nippon Budokan) → Top of Kudan-zaka → Chidorigafuchi → Chidorigafuchi Crossing → Hanzomon Gate → National Theatre → Miyakezaka → Sakuradamon Gate → Iwaidabashi → Nijubashi-mae</p>
<p>At landmarks along the way (Tokyo Station, Otemon Gate, Nippon Budokan, Chidorigafuchi, Hanzomon Gate, the National Diet Building, TECH GYM Tokyo, Sakuradamon Gate, Nijubashi Bridge and more), the camera switches to an angle that shows the landmark.</p>
<h2>Controls</h2>
<table class="keys">
  <tr><th></th><th>PC</th><th>Phone</th></tr>
  <tr><td>Left / Right</td><td>← → / A D</td><td>◀ ▶</td></tr>
  <tr><td>Brake</td><td>↓ / S</td><td>Brake</td></tr>
  <tr><td>Dash</td><td>↑ / W / Space</td><td>Dash</td></tr>
</table>
<h2>Rules</h2>
<ul class="rules">
  <li>Stages go Morning → Day → Dusk → Night, with more people and traffic each time. Finish a stage to unlock the next one</li>
  <li>You pedal automatically up to 40 km/h. <b>Dash</b> uses stamina only when it takes you above 40 km/h; at zero stamina you can't dash above 40 km/h (stamina recovers when you're not using it). Accelerating up to 40 km/h never uses stamina</li>
  <li>Hills follow the real elevation: Kudan-zaka is a slow climb, and the Miyakezaka descent hits 80 km/h!</li>
  <li>Hit a pedestrian, runner, car or motorbike and it's game over (just grazing the edge slows you down instead: "Grazed!"). Forcing your way between a pair or trio of runners also counts as a graze</li>
  <li>Route 301 (Iwaidabashi → Otemon → Takebashi) is one-way: the leftmost lane is for runners and cars come from behind in the other lanes. Elsewhere, cars come toward you in the oncoming lanes</li>
  <li>At Chidorigafuchi you ride the wrong way up a narrow one-lane road, so cars and motorbikes come straight at you. The wide sidewalk (Chidorigafuchi Ryokudo) is bumpy cobblestone and crowded. Which way you take is up to you</li>
  <li>On the Day, Dusk and Night stages, an oni riding a cloud chases you from behind. Get caught and you're out</li>
  <li>Just before Sakuradamon, Ii Naosuke's procession is crossing the road… slip through the gaps!</li>
  <li>In the app, after a crash you can watch an ad to keep riding from just before the crash (up to 5 times per game; the results show how many retries you used)</li>
</ul>
`,
  // 地名・名所 (コースのラベルと名所の名前)
  names: {
  '二重橋前': 'Nijubashi-mae', '和田倉門': 'Wadakura-mon', '大手門': 'Otemon Gate', '竹橋': 'Takebashi', '清水門': 'Shimizu-mon Gate',
  '九段下': 'Kudanshita', '田安門': 'Tayasu-mon Gate', '九段坂上': 'Top of Kudan-zaka', '千鳥ヶ淵': 'Chidorigafuchi', '千鳥ヶ淵交差点': 'Chidorigafuchi Crossing',
  '半蔵門': 'Hanzomon Gate', '国立劇場': 'National Theatre', '三宅坂': 'Miyakezaka', '桜田門': 'Sakuradamon Gate', '祝田橋': 'Iwaidabashi',
  '東京駅 丸の内駅舎': 'Tokyo Station Marunouchi Building', '和気清麻呂像': 'Statue of Wake no Kiyomaro', '平川門': 'Hirakawa-mon Gate',
  '日本武道館': 'Nippon Budokan', '国会議事堂': 'National Diet Building', 'テックジム東京本校': 'TECH GYM Tokyo', '二重橋': 'Nijubashi Bridge', '和田倉噴水公園': 'Wadakura Fountain Park',
  },
};
