// Italiano
export default {
  docTitle: 'Kokyo Runner', howtoPageTitle: 'Come si gioca - Kokyo Runner',
  loading: 'Caricamento…', loadCourse: 'Preparazione del percorso…', loadCity: 'Costruzione della città…',
  title: 'Kokyo Runner', sub: 'Fai il giro del Palazzo Imperiale di Tokyo in bici da corsa (circa 6 km).<br>Schiva podisti, pedoni, auto e moto e arriva al traguardo di Nijubashi-mae!',
  stage: 'Livello', start: 'Via', howto: 'Come si gioca', lang: 'Lingua / Language',
  credit: 'Edifici: MLIT Project PLATEAU / Altimetria e acque: GSI Giappone / Strade: © contributori di OpenStreetMap / Dati della città: <a href="https://github.com/techgymjp/tarzan" target="_blank">Tarzan Dai-Tokyo</a>',
  pause: 'In pausa', resume: 'Riprendi', toTitle: 'Menu', next: 'Livello successivo', retry: 'Riprova', share: 'Condividi',
  brake: 'Freno', dash: 'Scatto', stamina: 'Energia', passed: 'Superati', behindCam: 'Dietro',
  tod_morning: 'Mattina', tod_day: 'Giorno', tod_dusk: 'Tramonto', tod_night: 'Notte',
  locked: '🔒 Completa il livello precedente per sbloccarlo',
  best: 'Record ({s}): {t}  Punti {n}', bestNone: 'Record ({s}): ancora nessuno',
  go: 'Partenza da Nijubashi-mae! Verso Otemon', goal: '🏁 Hai fatto il giro del Palazzo!', goalFlash: '🎆 Traguardo!',
  resWhere: '{km} km (vicino a {p})',
  resStats: 'Punti <b>{score}</b><br>Superati {passed} / Per un pelo {near} / Sfiorati {graze} / Vel. max {max} km/h',
  newBest: '🎉 Nuovo record!', bestShort: 'Record {t}', unlocked: '  🔓 Livello "{s}" sbloccato!', allClear: '  🏆 Tutti i livelli completati!',
  shareOk: 'Ho fatto il giro del Palazzo Imperiale in {t} su #KokyoRunner (livello {s}) {stars} Punti {score}',
  shareNg: 'Su #KokyoRunner ho percorso {km} km: {why} (livello {s})',
  graze: 'Sfiorato!', slip: 'Nel varco +50', near: 'Per un pelo! +300', carBehind: 'Auto dietro!', motoBehind: 'Moto dietro!',
  noStamina: 'Energia finita! Rilascia Scatto per recuperare', chidori: 'Chidorigafuchi: auto contromano sulla strada stretta, pavé sul marciapiede. Da che parte vai?',
  oniNear: '👹 L\'oni è vicino! Scatta!', event: '⚠ Incidente di Sakuradamon! Sta passando il corteo di Ii Naosuke',
  hitOni: 'L\'oni ti ha preso!', hitHikyaku: 'Scontro con un messaggero hikyaku!', hitRunner: 'Scontro con un podista!', hitWalker: 'Scontro con un pedone!',
  hitCar: 'Un\'auto ti ha investito!', hitCarBehind: 'Un\'auto ti ha investito da dietro!', hitMoto: 'Scontro con una moto!',
  hitProcession: 'Schianto contro il corteo di Ii Naosuke!', hitCarriage: 'Schianto contro la carrozza di Ii Naosuke!',
  next_: 'Pross.: {p} {m}m', goalNext: 'Traguardo: Nijubashi-mae',
  zoneWalk: 'Marciapiede', zoneCobble: 'Marciapiede (pavé)', zoneRunner: 'Corsia podisti', zoneOneway: 'Corsia auto (da dietro) ⚠', zoneOncoming: 'Contromano ⚠',
  oniDist: '👹 Oni a {m}m', up: 'Salita {g}%', down: 'Discesa {g}%',
  howtoTitle: 'Come si gioca', back: 'Menu', privacy: 'Informativa sulla privacy', adSettings: 'Impostazioni annunci',
  privacyUrl: 'https://techgym.jp/privacy-policy-en/',
  // web-only:start
  getAndroid: 'App Android (Google Play)',
  howtoStore: '<p class="store-link">Disponibile anche per Android: <a href="https://play.google.com/store/apps/details?id=jp.techgym.kokyo" target="_blank" rel="noopener">Scaricala da Google Play</a></p>',
  // web-only:end
  redoWatch: '▶ Guarda un annuncio e continua a pedalare', redoNote: 'Riparti poco prima dell\'incidente (ne restano {n})', redoNext: 'Risultati ({s})', redoLoading: 'Caricamento annuncio…', redoFail: 'Impossibile caricare l\'annuncio',
  redoCount: '  Ripartenze: {n}', redoShare: ' (ripartenze: {n})',
  howtoBack: '← Torna al gioco',
  // 遊び方 (タイトル画面の「遊び方」と howto.html に出す)
  howtoHtml: `
<h1>Kokyo Runner: come si gioca</h1>
<p>Fai il giro del Palazzo Imperiale di Tokyo in bici da corsa (circa 6 km). Schiva podisti, pedoni, auto e moto e arriva al traguardo di Nijubashi-mae.</p>
<h2>Percorso</h2>
<p>Si parte sulla Strada Metropolitana 301 di Tokyo a Nijubashi-mae, si costeggiano i fossati del palazzo in senso antiorario e si torna a Nijubashi-mae (circa 5,9 km).</p>
<p class="route">Nijubashi-mae → Wadakura-mon → Porta Otemon → Porta Hirakawa-mon → Takebashi → Porta Shimizu-mon → Kudanshita → Porta Tayasu-mon (Nippon Budokan) → Cima del Kudan-zaka → Chidorigafuchi → Incrocio di Chidorigafuchi → Porta Hanzomon → Teatro Nazionale → Miyakezaka → Porta Sakuradamon → Iwaidabashi → Nijubashi-mae</p>
<p>Passando vicino ai luoghi simbolo (Stazione di Tokyo, Porta Otemon, Nippon Budokan, Chidorigafuchi, Porta Hanzomon, Palazzo della Dieta Nazionale, TECH GYM Tokyo, Porta Sakuradamon, Ponte Nijubashi e altri), la telecamera passa a un\'inquadratura che li mostra.</p>
<h2>Comandi</h2>
<table class="keys">
  <tr><th></th><th>PC</th><th>Smartphone</th></tr>
  <tr><td>Sinistra / Destra</td><td>← → / A D</td><td>◀ ▶</td></tr>
  <tr><td>Freno</td><td>↓ / S</td><td>Freno</td></tr>
  <tr><td>Scatto</td><td>↑ / W / Space</td><td>Scatto</td></tr>
</table>
<h2>Regole</h2>
<ul class="rules">
  <li>I livelli sono Mattina → Giorno → Tramonto → Notte, con sempre più gente e traffico. Completa un livello per sbloccare il successivo</li>
  <li>Pedali da solo fino a 40 km/h. Lo <b>Scatto</b> consuma energia solo quando ti porta oltre i 40 km/h; a energia zero non puoi superare i 40 km/h (l\'energia si ricarica quando non la usi). Accelerare fino a 40 km/h non consuma mai energia</li>
  <li>Le pendenze seguono l\'altimetria reale: il Kudan-zaka è una salita lenta, mentre in discesa sul Miyakezaka arrivi a 80 km/h!</li>
  <li>Se urti un pedone, un podista, un\'auto o una moto è game over (se lo sfiori soltanto rallenti: "Sfiorato!"). Anche infilarti a forza in mezzo a una coppia o a un trio di podisti conta come sfiorato</li>
  <li>La Strada 301 (Iwaidabashi → Otemon → Takebashi) è a senso unico: la corsia più a sinistra è per i podisti e nelle altre le auto arrivano da dietro. Nel resto del percorso le auto arrivano di fronte nelle corsie opposte</li>
  <li>A Chidorigafuchi sali contromano su una stretta strada a una corsia, quindi auto e moto ti vengono incontro. Il marciapiede largo (Chidorigafuchi Ryokudo) è in pavé sconnesso e affollato. A te la scelta</li>
  <li>Nei livelli Giorno, Tramonto e Notte un oni a cavallo di una nuvola ti insegue. Se ti prende, sei fuori</li>
  <li>Poco prima di Sakuradamon, il corteo di Ii Naosuke sta attraversando la strada… passa nei varchi!</li>
  <li>Nell\'app, dopo un incidente puoi guardare un annuncio per ripartire da poco prima dell\'incidente (fino a 5 volte per partita; i risultati mostrano quante ripartenze hai usato)</li>
</ul>
`,
  // 地名・名所 (コースのラベルと名所の名前)
  names: {
  '二重橋前': 'Nijubashi-mae', '和田倉門': 'Wadakura-mon', '大手門': 'Porta Otemon', '竹橋': 'Takebashi', '清水門': 'Porta Shimizu-mon',
  '九段下': 'Kudanshita', '田安門': 'Porta Tayasu-mon', '九段坂上': 'Cima del Kudan-zaka', '千鳥ヶ淵': 'Chidorigafuchi', '千鳥ヶ淵交差点': 'Incrocio di Chidorigafuchi',
  '半蔵門': 'Porta Hanzomon', '国立劇場': 'Teatro Nazionale', '三宅坂': 'Miyakezaka', '桜田門': 'Porta Sakuradamon', '祝田橋': 'Iwaidabashi',
  '東京駅 丸の内駅舎': 'Stazione di Tokyo (edificio Marunouchi)', '和気清麻呂像': 'Statua di Wake no Kiyomaro', '平川門': 'Porta Hirakawa-mon',
  '日本武道館': 'Nippon Budokan', '国会議事堂': 'Palazzo della Dieta Nazionale', 'テックジム東京本校': 'TECH GYM Tokyo', '二重橋': 'Ponte Nijubashi', '和田倉噴水公園': 'Parco della Fontana di Wadakura',
  },
};
