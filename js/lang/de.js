// Deutsch
export default {
  docTitle: 'Kokyo Runner', howtoPageTitle: 'Spielanleitung - Kokyo Runner',
  loading: 'Wird geladen…', loadCourse: 'Strecke wird aufgebaut…', loadCity: 'Stadt wird aufgebaut…',
  title: 'Kokyo Runner', sub: 'Fahr mit dem Rennrad rund um den Kaiserpalast in Tokio (ca. 6 km).<br>Weich Läufern, Fußgängern, Autos und Motorrädern aus und komm in Nijubashi-mae ins Ziel!',
  stage: 'Level', start: 'Start', howto: 'Spielanleitung', lang: 'Sprache / Language',
  credit: 'Gebäude: MLIT Project PLATEAU / Höhen & Gewässer: GSI Japan / Straßen: © OpenStreetMap-Mitwirkende / Stadtdaten: <a href="https://github.com/techgymjp/tarzan" target="_blank">Tarzan Dai-Tokyo</a>',
  pause: 'Pause', resume: 'Weiter', toTitle: 'Titel', next: 'Nächstes Level', retry: 'Nochmal', share: 'Teilen',
  brake: 'Bremse', dash: 'Sprint', stamina: 'Ausdauer', passed: 'Überholt', behindCam: 'Hinten',
  tod_morning: 'Morgen', tod_day: 'Tag', tod_dusk: 'Dämmerung', tod_night: 'Nacht',
  locked: '🔒 Schaff das vorige Level, um es freizuschalten',
  best: 'Bestzeit ({s}): {t}  Punkte {n}', bestNone: 'Bestzeit ({s}): noch keine',
  go: 'Start in Nijubashi-mae! Auf zum Otemon', goal: '🏁 Einmal um den Palast!', goalFlash: '🎆 Ziel!',
  resWhere: '{km} km (bei {p})',
  resStats: 'Punkte <b>{score}</b><br>Überholt {passed} / Knapp vorbei {near} / Gestreift {graze} / Höchstgeschw. {max} km/h',
  newBest: '🎉 Neue Bestzeit!', bestShort: 'Bestzeit {t}', unlocked: '  🔓 Level „{s}“ freigeschaltet!', allClear: '  🏆 Alle Level geschafft!',
  shareOk: 'Ich bin bei #KokyoRunner in {t} um den Kaiserpalast geradelt (Level {s}) {stars} Punkte {score}',
  shareNg: 'Bei #KokyoRunner kam ich {km} km weit: {why} (Level {s})',
  graze: 'Gestreift!', slip: 'Durchgequetscht +50', near: 'Knapp! +300', carBehind: 'Auto von hinten!', motoBehind: 'Motorrad von hinten!',
  noStamina: 'Keine Ausdauer mehr! Sprint loslassen zum Erholen', chidori: 'Chidorigafuchi: Gegenverkehr auf der engen Straße, Kopfsteinpflaster auf dem Gehweg. Wohin?',
  oniNear: '👹 Der Oni ist nah! Sprint!', event: '⚠ Sakuradamon-Zwischenfall! Ii Naosukes Zug überquert die Straße',
  hitOni: 'Vom Oni erwischt!', hitHikyaku: 'Mit einem Hikyaku-Boten zusammengestoßen!', hitRunner: 'Mit einem Läufer zusammengestoßen!', hitWalker: 'Mit einem Fußgänger zusammengestoßen!',
  hitCar: 'Von einem Auto erfasst!', hitCarBehind: 'Von hinten von einem Auto erfasst!', hitMoto: 'Mit einem Motorrad zusammengestoßen!',
  hitProcession: 'In Ii Naosukes Zug gekracht!', hitCarriage: 'In Ii Naosukes Kutsche gekracht!',
  next_: 'Nächst.: {p} {m}m', goalNext: 'Ziel: Nijubashi-mae',
  zoneWalk: 'Gehweg', zoneCobble: 'Gehweg (Pflaster)', zoneRunner: 'Läuferspur', zoneOneway: 'Autospur (Autos von hinten) ⚠', zoneOncoming: 'Gegenspur ⚠',
  oniDist: '👹 Oni {m}m hinter dir', up: 'Steigung {g}%', down: 'Gefälle {g}%',
  howtoTitle: 'Spielanleitung', back: 'Titel', privacy: 'Datenschutzerklärung', adSettings: 'Werbeeinstellungen',
  privacyUrl: 'https://techgym.jp/privacy-policy-en/',
  // web-only:start
  getAndroid: 'Android-App (Google Play)',
  howtoStore: '<p class="store-link">Auch für Android: <a href="https://play.google.com/store/apps/details?id=jp.techgym.kokyo" target="_blank" rel="noopener">Jetzt bei Google Play</a></p>',
  // web-only:end
  redoWatch: '▶ Werbung ansehen und weiterfahren', redoNote: 'Kurz vor dem Unfall weiterfahren (noch {n})', redoNext: 'Ergebnis ({s})', redoLoading: 'Werbung wird geladen…', redoFail: 'Werbung konnte nicht geladen werden',
  redoCount: '  Neustarts: {n}', redoShare: ' (Neustarts: {n})',
  howtoBack: '← Zurück zum Spiel',
  // 遊び方 (タイトル画面の「遊び方」と howto.html に出す)
  howtoHtml: `
<h1>Kokyo Runner: Spielanleitung</h1>
<p>Fahr mit dem Rennrad rund um den Kaiserpalast in Tokio (ca. 6 km). Weich Läufern, Fußgängern, Autos und Motorrädern aus und komm in Nijubashi-mae ins Ziel.</p>
<h2>Strecke</h2>
<p>Start ist auf der Tokioter Präfekturstraße 301 in Nijubashi-mae. Von dort geht es gegen den Uhrzeigersinn an den Palastgräben entlang und zurück nach Nijubashi-mae (ca. 5,9 km).</p>
<p class="route">Nijubashi-mae → Wadakura-mon → Otemon-Tor → Hirakawa-mon-Tor → Takebashi → Shimizu-mon-Tor → Kudanshita → Tayasu-mon-Tor (Nippon Budokan) → Oberes Kudan-zaka → Chidorigafuchi → Chidorigafuchi-Kreuzung → Hanzomon-Tor → Nationaltheater → Miyakezaka → Sakuradamon-Tor → Iwaidabashi → Nijubashi-mae</p>
<p>An Sehenswürdigkeiten entlang der Strecke (Bahnhof Tokio, Otemon-Tor, Nippon Budokan, Chidorigafuchi, Hanzomon-Tor, Nationales Parlamentsgebäude, TECH GYM Tokyo, Sakuradamon-Tor, Nijubashi-Brücke und mehr) wechselt die Kamera in eine Perspektive, die sie zeigt.</p>
<h2>Steuerung</h2>
<table class="keys">
  <tr><th></th><th>PC</th><th>Smartphone</th></tr>
  <tr><td>Links / Rechts</td><td>← → / A D</td><td>◀ ▶</td></tr>
  <tr><td>Bremse</td><td>↓ / S</td><td>Bremse</td></tr>
  <tr><td>Sprint</td><td>↑ / W / Space</td><td>Sprint</td></tr>
</table>
<h2>Regeln</h2>
<ul class="rules">
  <li>Die Level laufen Morgen → Tag → Dämmerung → Nacht, mit jedem Mal mehr Menschen und Verkehr. Schaffst du ein Level, wird das nächste freigeschaltet</li>
  <li>Bis 40 km/h trittst du automatisch. Der <b>Sprint</b> kostet nur Ausdauer, wenn er dich über 40 km/h bringt; ohne Ausdauer kommst du nicht über 40 km/h (sie erholt sich, wenn du sie nicht nutzt). Beschleunigen bis 40 km/h kostet nie Ausdauer</li>
  <li>Die Steigungen folgen dem echten Gelände: Das Kudan-zaka ist ein zäher Anstieg, und bergab am Miyakezaka erreichst du 80 km/h!</li>
  <li>Wer einen Fußgänger, Läufer, ein Auto oder Motorrad rammt, hat verloren (nur am Rand streifen bremst dich bloß ab: „Gestreift!“). Sich zwischen zwei oder drei Läufern durchzudrängen zählt ebenfalls als Streifen</li>
  <li>Die Straße 301 (Iwaidabashi → Otemon → Takebashi) ist eine Einbahnstraße: Die linke Spur gehört den Läufern, auf den anderen Spuren kommen Autos von hinten. Auf dem Rest der Strecke kommen dir Autos auf der Gegenspur entgegen</li>
  <li>In Chidorigafuchi fährst du entgegen der Fahrtrichtung eine enge, einspurige Straße hinauf – Autos und Motorräder kommen direkt auf dich zu. Der breite Gehweg (Chidorigafuchi Ryokudo) hat holpriges Kopfsteinpflaster und ist voller Menschen. Welchen Weg du nimmst, entscheidest du</li>
  <li>In den Levels Tag, Dämmerung und Nacht jagt dich ein Oni auf einer Wolke von hinten. Erwischt er dich, bist du raus</li>
  <li>Kurz vor dem Sakuradamon überquert Ii Naosukes Zug die Straße… schlüpf durch die Lücken!</li>
  <li>In der App kannst du nach einem Unfall Werbung ansehen und kurz vor dem Unfall weiterfahren (bis zu 5-mal pro Spiel; das Ergebnis zeigt, wie oft du neu gestartet bist)</li>
</ul>
`,
  // 地名・名所 (コースのラベルと名所の名前)
  names: {
  '二重橋前': 'Nijubashi-mae', '和田倉門': 'Wadakura-mon', '大手門': 'Otemon-Tor', '竹橋': 'Takebashi', '清水門': 'Shimizu-mon-Tor',
  '九段下': 'Kudanshita', '田安門': 'Tayasu-mon-Tor', '九段坂上': 'Oberes Kudan-zaka', '千鳥ヶ淵': 'Chidorigafuchi', '千鳥ヶ淵交差点': 'Chidorigafuchi-Kreuzung',
  '半蔵門': 'Hanzomon-Tor', '国立劇場': 'Nationaltheater', '三宅坂': 'Miyakezaka', '桜田門': 'Sakuradamon-Tor', '祝田橋': 'Iwaidabashi',
  '東京駅 丸の内駅舎': 'Bahnhof Tokio (Marunouchi-Gebäude)', '和気清麻呂像': 'Statue von Wake no Kiyomaro', '平川門': 'Hirakawa-mon-Tor',
  '日本武道館': 'Nippon Budokan', '国会議事堂': 'Nationales Parlamentsgebäude', 'テックジム東京本校': 'TECH GYM Tokyo', '二重橋': 'Nijubashi-Brücke', '和田倉噴水公園': 'Wadakura-Brunnenpark',
  },
};
