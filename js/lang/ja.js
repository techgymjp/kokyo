// 日本語
export default {
  docTitle: '皇居ランナー', howtoPageTitle: '遊び方 - 皇居ランナー',
  loading: '読み込んでいます…', loadCourse: 'コースを作っています…', loadCity: '街を組み立てています…',
  title: '皇居ランナー', sub: 'ロードバイクで皇居を一周（約6km）。<br>ランナーや歩行者、車やバイクをよけながら、二重橋前のゴールをめざせ！',
  stage: 'ステージ', start: 'スタート', howto: '遊び方', lang: '言語 / Language',
  credit: '建物: 国土交通省 PLATEAU ／ 標高・水面: 国土地理院 ／ 道路: © OpenStreetMap contributors ／ 街の3Dデータ: <a href="https://github.com/techgymjp/tarzan" target="_blank">ターザン大東京</a>',
  pause: '一時停止', resume: 'つづける', toTitle: 'タイトルへ', next: '次のステージへ', retry: 'もう一度', share: 'シェアする',
  brake: 'ブレーキ', dash: 'ダッシュ', stamina: '体力', passed: '抜いた人', behindCam: 'うしろ',
  tod_morning: '朝', tod_day: '昼', tod_dusk: '夕方', tod_night: '夜',
  locked: '🔒 前のステージをゴールすると開きます',
  best: 'ベスト（{s}）: {t}　スコア {n}', bestNone: 'ベスト（{s}）: まだ記録なし',
  go: '二重橋前 スタート！ 大手門へ', goal: '🏁 皇居一周 ゴール！', goalFlash: '🎆 ゴール！',
  resWhere: '{km} km 地点（{p}のあたり）',
  resStats: 'スコア <b>{score}</b><br>抜いた人 {passed} 人 ／ ヒヤリ {near} 回 ／ かすった {graze} 回 ／ 最高 時速{max}km',
  newBest: '🎉 ベストタイム更新！', bestShort: 'ベスト {t}', unlocked: '　🔓 次のステージ「{s}」が開きました！', allClear: '　🏆 全ステージ制覇！',
  shareOk: '#皇居ランナー でロードバイク皇居一周 {t}（{s}のステージ）{stars} スコア{score}',
  shareNg: '#皇居ランナー で{km}km 地点で{why}…（{s}のステージ）',
  graze: 'かすった！', slip: 'すり抜け +50', near: 'ヒヤリ！ +300', carBehind: '後ろから車！', motoBehind: '後ろからバイク！',
  noStamina: '体力ぎれ！ ダッシュを離して回復', chidori: '千鳥ヶ淵へ：狭い道は対向車、歩道は石畳。どっちを行く？',
  oniNear: '👹 鬼が近い！ ダッシュ！', event: '⚠ 桜田門外の変！ 井伊直弼の行列が横断中',
  hitOni: '鬼に捕まった！', hitHikyaku: '飛脚と衝突！', hitRunner: 'ランナーと衝突！', hitWalker: '歩行者と衝突！',
  hitCar: '車にはねられた！', hitCarBehind: '後ろから来た車にはねられた！', hitMoto: 'バイクと衝突！',
  hitProcession: '井伊直弼の行列に突っこんだ！', hitCarriage: '井伊直弼の馬車に突っこんだ！',
  next_: '次: {p} {m}m', goalNext: 'ゴール 二重橋前',
  zoneWalk: '歩道', zoneCobble: '歩道（石畳）', zoneRunner: 'ランナー車線', zoneOneway: '車線（後ろから車）⚠', zoneOncoming: '対向車線 ⚠',
  oniDist: '👹 鬼まで {m}m', up: '上り坂 {g}%', down: '下り坂 {g}%',
  howtoTitle: '遊び方', back: 'タイトルへ', privacy: 'プライバシーポリシー', adSettings: '広告の設定',
  privacyUrl: 'https://techgym.jp/privacy-policy/',
  // web-only:start
  getAndroid: 'Android アプリ（Google Play）',
  howtoStore: '<p class="store-link">Android アプリ版もあります: <a href="https://play.google.com/store/apps/details?id=jp.techgym.kokyo" target="_blank" rel="noopener">Google Play で見る</a></p>',
  // web-only:end
  redoWatch: '▶ 広告を見て、続きから走る', redoNote: 'ぶつかる少し前から再開（残り {n} 回）', redoNext: '結果へ（{s}）', redoLoading: '広告を読み込んでいます…', redoFail: '広告を読み込めませんでした',
  redoCount: '　やり直し {n} 回', redoShare: '（やり直し {n} 回）',
  howtoBack: '← ゲームにもどる',
  // 遊び方 (タイトル画面の「遊び方」と howto.html に出す)
  howtoHtml: `
<h1>皇居ランナー 遊び方</h1>
<p>ロードバイクで皇居を一周（約6km）。ランナーや歩行者、車やバイクをよけながら、二重橋前のゴールをめざします。</p>
<h2>コース</h2>
<p>都道301号の二重橋前をスタートして、反時計回りにお濠沿いを一周し、二重橋前に戻ってきます（約5.9km）。</p>
<p class="route">二重橋前 → 和田倉門 → 大手門 → 平川門 → 竹橋 → 清水門 → 九段下 → 田安門（武道館）→ 九段坂上 → 千鳥ヶ淵 → 千鳥ヶ淵交差点 → 半蔵門 → 国立劇場 → 三宅坂 → 桜田門 → 祝田橋 → 二重橋前</p>
<p>途中の名所（東京駅・大手門・武道館・千鳥ヶ淵・半蔵門・国会議事堂・テックジム東京本校・桜田門・二重橋など）では、カメラが名所の見えるアングルに切り替わります。</p>
<h2>操作</h2>
<table class="keys">
  <tr><th></th><th>パソコン</th><th>スマホ</th></tr>
  <tr><td>右・左</td><td>← → ／ A D</td><td>◀ ▶</td></tr>
  <tr><td>ブレーキ</td><td>↓ ／ S</td><td>ブレーキ</td></tr>
  <tr><td>ダッシュ</td><td>↑ ／ W ／ Space</td><td>ダッシュ</td></tr>
</table>
<h2>ルール</h2>
<ul class="rules">
  <li>ステージは 朝 → 昼 → 夕方 → 夜 の順に、人も車も増えて難しくなります。ゴールすると次のステージが開きます</li>
  <li>ふだんは自動で時速40kmまでこぎます。<b>ダッシュ</b>で時速40kmを超えて速くするときだけ体力を使い、ゼロになると40kmより上へはダッシュできません（使っていないと回復）。40kmまでの加速は体力を使いません</li>
  <li>坂は実際の標高どおり。九段坂は上りで遅く、三宅坂の下りは時速80km！</li>
  <li>歩行者・ランナー・車・バイクにぶつかったらゲームオーバー（端をかすめただけなら「かすった！」で減速）。2人組・3人組の間を無理にすり抜けると「かすった！」で減速します</li>
  <li>都道301号（祝田橋〜大手門〜竹橋）は一方通行。左の1車線がランナー、ほかの車線は後ろから車が来ます。ほかの区間は対向車線から車が来ます</li>
  <li>千鳥ヶ淵の道は一方通行を逆に走る狭い道で、車もバイクも向こうから来ます。歩道（千鳥ヶ淵緑道）は石畳でガタガタ遅く、歩行者も多い。どちらを通るかが勝負どころ</li>
  <li>昼・夕方・夜のステージは、後ろから雲に乗った鬼が追いかけてきます。捕まったらアウト</li>
  <li>桜田門の手前では、井伊直弼の行列が横断中…？ 隙間をすり抜けろ</li>
  <li>アプリ版では、ぶつかったときに広告を見ると、ぶつかる少し前から続きを走れます（1 ゲーム 5 回まで。結果に「やり直し」の回数が出ます）</li>
</ul>
`,
  names: {},
};
