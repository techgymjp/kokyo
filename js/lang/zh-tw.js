// 繁體中文（台灣） (Traditional Chinese, Taiwan)
export default {
  docTitle: 'Kokyo Runner', howtoPageTitle: '玩法說明 - Kokyo Runner',
  loading: '載入中…', loadCourse: '正在建立賽道…', loadCity: '正在建立城市…',
  title: 'Kokyo Runner', sub: '騎公路車繞東京皇居一圈（約 6 公里）。<br>閃過跑者、行人、汽車和機車，衝向二重橋前的終點！',
  stage: '關卡', start: '開始', howto: '玩法說明', lang: '語言 / Language',
  credit: '建築: 日本國土交通省 PLATEAU / 標高・水面: 日本國土地理院 / 道路: © OpenStreetMap contributors / 城市資料: <a href="https://github.com/techgymjp/tarzan" target="_blank">Tarzan Dai-Tokyo</a>',
  pause: '暫停', resume: '繼續', toTitle: '回標題', next: '下一關', retry: '再玩一次', share: '分享',
  brake: '煞車', dash: '衝刺', stamina: '體力', passed: '超越', behindCam: '後方',
  tod_morning: '早晨', tod_day: '白天', tod_dusk: '傍晚', tod_night: '夜晚',
  locked: '🔒 完成上一關即可解鎖',
  best: '最佳（{s}）: {t}  分數 {n}', bestNone: '最佳（{s}）: 尚無紀錄',
  go: '從二重橋前出發！前往大手門', goal: '🏁 繞皇居一圈完成！', goalFlash: '🎆 抵達終點！',
  resWhere: '{km} 公里處（{p}附近）',
  resStats: '分數 <b>{score}</b><br>超越 {passed} 人 / 驚險 {near} 次 / 擦撞 {graze} 次 / 最高時速 {max} km',
  newBest: '🎉 刷新最佳時間！', bestShort: '最佳 {t}', unlocked: '  🔓 關卡「{s}」已解鎖！', allClear: '  🏆 全關卡制霸！',
  shareOk: '我在 #KokyoRunner 騎公路車繞皇居一圈 {t}（{s}關卡）{stars} 分數 {score}',
  shareNg: '我在 #KokyoRunner 騎了 {km} 公里：{why}（{s}關卡）',
  graze: '擦到了！', slip: '鑽過去 +50', near: '好險！ +300', carBehind: '後方來車！', motoBehind: '後方來機車！',
  noStamina: '體力耗盡！放開衝刺來恢復', chidori: '千鳥之淵：窄路有對向車，人行道是石板路。要走哪邊？',
  oniNear: '👹 鬼逼近了！快衝刺！', event: '⚠ 櫻田門外之變！井伊直弼的隊伍正在穿越馬路',
  hitOni: '被鬼抓到了！', hitHikyaku: '撞上了飛腳（信差）！', hitRunner: '撞上了跑者！', hitWalker: '撞上了行人！',
  hitCar: '被車撞了！', hitCarBehind: '被後方來車撞了！', hitMoto: '撞上了機車！',
  hitProcession: '衝進了井伊直弼的隊伍！', hitCarriage: '衝撞了井伊直弼的馬車！',
  next_: '下一站: {p} {m}m', goalNext: '終點: 二重橋前',
  zoneWalk: '人行道', zoneCobble: '人行道（石板）', zoneRunner: '跑者車道', zoneOneway: '車道（後方來車）⚠', zoneOncoming: '對向車道 ⚠',
  oniDist: '👹 鬼在後方 {m}m', up: '上坡 {g}%', down: '下坡 {g}%',
  howtoTitle: '玩法說明', back: '回標題', privacy: '隱私權政策', adSettings: '廣告設定',
  privacyUrl: 'https://techgym.jp/privacy-policy-en/',
  // web-only:start
  getAndroid: 'Android App（Google Play）',
  howtoStore: '<p class="store-link">也有 Android 版: <a href="https://play.google.com/store/apps/details?id=jp.techgym.kokyo" target="_blank" rel="noopener">前往 Google Play 下載</a></p>',
  // web-only:end
  redoWatch: '▶ 觀看廣告繼續騎', redoNote: '從撞到前一刻繼續（剩餘 {n} 次）', redoNext: '查看結果（{s}）', redoLoading: '廣告載入中…', redoFail: '無法載入廣告',
  redoCount: '  重來 {n} 次', redoShare: '（重來 {n} 次）',
  howtoBack: '← 回到遊戲',
  // 遊び方 (タイトル画面の「遊び方」と howto.html に出す)
  howtoHtml: `
<h1>Kokyo Runner 玩法說明</h1>
<p>騎公路車繞東京皇居一圈（約 6 公里）。閃過跑者、行人、汽車和機車，目標是抵達二重橋前的終點。</p>
<h2>賽道</h2>
<p>從東京都道 301 號的二重橋前出發，沿著護城河逆時針繞一圈，再回到二重橋前（約 5.9 公里）。</p>
<p class="route">二重橋前 → 和田倉門 → 大手門 → 平川門 → 竹橋 → 清水門 → 九段下 → 田安門（日本武道館）→ 九段坂上 → 千鳥之淵 → 千鳥之淵路口 → 半藏門 → 國立劇場 → 三宅坂 → 櫻田門 → 祝田橋 → 二重橋前</p>
<p>經過沿途名勝（東京車站、大手門、日本武道館、千鳥之淵、半藏門、國會議事堂、TECH GYM Tokyo、櫻田門、二重橋等）時，鏡頭會切換到看得見名勝的角度。</p>
<h2>操作</h2>
<table class="keys">
  <tr><th></th><th>電腦</th><th>手機</th></tr>
  <tr><td>左 / 右</td><td>← → / A D</td><td>◀ ▶</td></tr>
  <tr><td>煞車</td><td>↓ / S</td><td>煞車</td></tr>
  <tr><td>衝刺</td><td>↑ / W / Space</td><td>衝刺</td></tr>
</table>
<h2>規則</h2>
<ul class="rules">
  <li>關卡依序為早晨 → 白天 → 傍晚 → 夜晚，人車會越來越多。完成一關即可解鎖下一關</li>
  <li>時速 40 公里以內會自動踩踏板。<b>衝刺</b>只有在超過時速 40 公里時才會消耗體力；體力歸零時無法衝刺超過 40 公里（不使用時體力會恢復）。加速到時速 40 公里不會消耗體力</li>
  <li>坡道依照真實地形高低：九段坂是緩慢的上坡，三宅坂下坡可達時速 80 公里！</li>
  <li>撞到行人、跑者、汽車或機車就遊戲結束（只擦到邊緣則會減速：「擦到了！」）。硬是從兩三人並排的跑者之間鑽過去，也算擦撞</li>
  <li>301 號（祝田橋 → 大手門 → 竹橋）是單行道：最左側車道是跑者專用，其他車道的車會從後方駛來。其他路段則有對向車道的來車迎面而來</li>
  <li>在千鳥之淵要逆向騎上狹窄的單線道，汽車和機車會正面衝來。寬敞的人行道（千鳥之淵綠道）是顛簸的石板路，而且人很多。要走哪邊由你決定</li>
  <li>在白天、傍晚、夜晚關卡，乘著雲的鬼會從後方追來。被抓到就出局</li>
  <li>櫻田門前方，井伊直弼的隊伍正在穿越馬路…從空隙中鑽過去吧！</li>
  <li>在 App 中，撞到後可以觀看廣告，從撞到前一刻繼續騎（每局最多 5 次；結果畫面會顯示重來次數）</li>
</ul>
`,
  // 地名・名所 (コースのラベルと名所の名前)
  names: {
  '二重橋前': '二重橋前', '和田倉門': '和田倉門', '大手門': '大手門', '竹橋': '竹橋', '清水門': '清水門',
  '九段下': '九段下', '田安門': '田安門', '九段坂上': '九段坂上', '千鳥ヶ淵': '千鳥之淵', '千鳥ヶ淵交差点': '千鳥之淵路口',
  '半蔵門': '半藏門', '国立劇場': '國立劇場', '三宅坂': '三宅坂', '桜田門': '櫻田門', '祝田橋': '祝田橋',
  '東京駅 丸の内駅舎': '東京車站丸之內站舍', '和気清麻呂像': '和氣清麻呂像', '平川門': '平川門',
  '日本武道館': '日本武道館', '国会議事堂': '國會議事堂', 'テックジム東京本校': 'TECH GYM Tokyo', '二重橋': '二重橋', '和田倉噴水公園': '和田倉噴水公園',
  },
};
