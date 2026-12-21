// 한국어 (Korean)
export default {
  docTitle: 'Kokyo Runner', howtoPageTitle: '게임 방법 - Kokyo Runner',
  loading: '불러오는 중…', loadCourse: '코스를 만드는 중…', loadCity: '도시를 만드는 중…',
  title: 'Kokyo Runner', sub: '로드바이크로 도쿄 고쿄(황거)를 한 바퀴 (약 6km).<br>러너, 보행자, 자동차, 오토바이를 피해 니주바시마에 골인을 노려라!',
  stage: '스테이지', start: '시작', howto: '게임 방법', lang: '언어 / Language',
  credit: '건물: 국토교통성 PLATEAU / 표고·수면: 일본 국토지리원 / 도로: © OpenStreetMap contributors / 도시 데이터: <a href="https://github.com/techgymjp/tarzan" target="_blank">Tarzan Dai-Tokyo</a>',
  pause: '일시정지', resume: '계속하기', toTitle: '타이틀', next: '다음 스테이지', retry: '다시 하기', share: '공유',
  brake: '브레이크', dash: '대시', stamina: '체력', passed: '추월', behindCam: '뒤쪽',
  tod_morning: '아침', tod_day: '낮', tod_dusk: '저녁', tod_night: '밤',
  locked: '🔒 이전 스테이지를 완주하면 열립니다',
  best: '최고 기록 ({s}): {t}  점수 {n}', bestNone: '최고 기록 ({s}): 아직 없음',
  go: '니주바시마에 출발! 오테몬으로', goal: '🏁 고쿄 한 바퀴 완주!', goalFlash: '🎆 골인!',
  resWhere: '{km} km 지점 ({p} 부근)',
  resStats: '점수 <b>{score}</b><br>추월 {passed}명 / 아슬아슬 {near}회 / 스침 {graze}회 / 최고 속도 {max} km/h',
  newBest: '🎉 최고 기록 경신!', bestShort: '최고 {t}', unlocked: '  🔓 스테이지 「{s}」 오픈!', allClear: '  🏆 모든 스테이지 클리어!',
  shareOk: '#KokyoRunner 에서 로드바이크로 고쿄 한 바퀴 {t} ({s} 스테이지) {stars} 점수 {score}',
  shareNg: '#KokyoRunner 에서 {km}km 지점에서 {why} ({s} 스테이지)',
  graze: '스쳤다!', slip: '빠져나가기 +50', near: '아슬아슬! +300', carBehind: '뒤에서 차!', motoBehind: '뒤에서 오토바이!',
  noStamina: '체력 바닥! 대시를 떼면 회복', chidori: '지도리가후치: 좁은 길은 마주 오는 차, 인도는 돌길. 어느 쪽으로?',
  oniNear: '👹 오니가 가까이! 대시!', event: '⚠ 사쿠라다몬 사건! 이이 나오스케의 행렬이 지나가는 중',
  hitOni: '오니에게 잡혔다!', hitHikyaku: '히캬쿠(파발꾼)와 충돌!', hitRunner: '러너와 충돌!', hitWalker: '보행자와 충돌!',
  hitCar: '차에 치였다!', hitCarBehind: '뒤에서 온 차에 치였다!', hitMoto: '오토바이와 충돌!',
  hitProcession: '이이 나오스케의 행렬에 돌진했다!', hitCarriage: '이이 나오스케의 마차에 돌진했다!',
  next_: '다음: {p} {m}m', goalNext: '골: 니주바시마에',
  zoneWalk: '인도', zoneCobble: '인도 (돌길)', zoneRunner: '러너 차로', zoneOneway: '차로 (뒤에서 차) ⚠', zoneOncoming: '반대 차로 ⚠',
  oniDist: '👹 오니 {m}m 뒤', up: '오르막 {g}%', down: '내리막 {g}%',
  howtoTitle: '게임 방법', back: '타이틀', privacy: '개인정보 처리방침', adSettings: '광고 설정',
  privacyUrl: 'https://techgym.jp/privacy-policy-en/',
  // web-only:start
  getAndroid: 'Android 앱 (Google Play)',
  howtoStore: '<p class="store-link">Android 앱도 있습니다: <a href="https://play.google.com/store/apps/details?id=jp.techgym.kokyo" target="_blank" rel="noopener">Google Play에서 보기</a></p>',
  // web-only:end
  redoWatch: '▶ 광고 보고 이어서 달리기', redoNote: '부딪히기 직전부터 재개 (남은 횟수 {n})', redoNext: '결과 보기 ({s})', redoLoading: '광고 불러오는 중…', redoFail: '광고를 불러오지 못했습니다',
  redoCount: '  다시 하기 {n}회', redoShare: ' (다시 하기 {n}회)',
  howtoBack: '← 게임으로 돌아가기',
  // 遊び方 (タイトル画面の「遊び方」と howto.html に出す)
  howtoHtml: `
<h1>Kokyo Runner 게임 방법</h1>
<p>로드바이크로 도쿄 고쿄(황거)를 한 바퀴 돕니다 (약 6km). 러너, 보행자, 자동차, 오토바이를 피하며 니주바시마에 골인을 노리세요.</p>
<h2>코스</h2>
<p>도쿄 도도 301호선의 니주바시마에에서 출발해 해자를 따라 시계 반대 방향으로 한 바퀴 돌고 니주바시마에로 돌아옵니다 (약 5.9km).</p>
<p class="route">니주바시마에 → 와다쿠라몬 → 오테몬 → 히라카와몬 → 다케바시 → 시미즈몬 → 구단시타 → 다야스몬 (일본 부도칸) → 구단자카 위 → 지도리가후치 → 지도리가후치 교차로 → 한조몬 → 국립극장 → 미야케자카 → 사쿠라다몬 → 이와이다바시 → 니주바시마에</p>
<p>도중의 명소 (도쿄역, 오테몬, 일본 부도칸, 지도리가후치, 한조몬, 국회의사당, TECH GYM Tokyo, 사쿠라다몬, 니주바시 등)에서는 카메라가 명소가 보이는 앵글로 바뀝니다.</p>
<h2>조작</h2>
<table class="keys">
  <tr><th></th><th>PC</th><th>스마트폰</th></tr>
  <tr><td>왼쪽 / 오른쪽</td><td>← → / A D</td><td>◀ ▶</td></tr>
  <tr><td>브레이크</td><td>↓ / S</td><td>브레이크</td></tr>
  <tr><td>대시</td><td>↑ / W / Space</td><td>대시</td></tr>
</table>
<h2>규칙</h2>
<ul class="rules">
  <li>스테이지는 아침 → 낮 → 저녁 → 밤 순서이며, 갈수록 사람과 차가 많아집니다. 스테이지를 완주하면 다음 스테이지가 열립니다</li>
  <li>시속 40km까지는 자동으로 페달을 밟습니다. <b>대시</b>는 시속 40km를 넘을 때만 체력을 씁니다. 체력이 0이면 40km를 넘어 대시할 수 없습니다 (쓰지 않으면 체력이 회복됩니다). 시속 40km까지의 가속은 체력을 쓰지 않습니다</li>
  <li>언덕은 실제 표고를 따릅니다. 구단자카는 느린 오르막, 미야케자카 내리막에서는 시속 80km까지!</li>
  <li>보행자, 러너, 자동차, 오토바이와 부딪히면 게임 오버 (가장자리를 스치기만 하면 대신 속도가 떨어집니다: "스쳤다!"). 2~3명이 나란히 달리는 러너 사이를 억지로 빠져나가도 스친 것으로 처리됩니다</li>
  <li>301호선 (이와이다바시 → 오테몬 → 다케바시)은 일방통행입니다. 가장 왼쪽 차로는 러너용이고, 다른 차로에서는 뒤에서 차가 옵니다. 그 밖의 구간에서는 반대 차로에서 차가 마주 옵니다</li>
  <li>지도리가후치에서는 좁은 1차로를 역방향으로 달리기 때문에 자동차와 오토바이가 정면으로 다가옵니다. 넓은 인도 (지도리가후치 녹도)는 울퉁불퉁한 돌길이고 사람도 많습니다. 어느 쪽으로 갈지는 당신의 선택입니다</li>
  <li>낮·저녁·밤 스테이지에서는 구름을 탄 오니가 뒤에서 쫓아옵니다. 잡히면 끝입니다</li>
  <li>사쿠라다몬 바로 앞에서는 이이 나오스케의 행렬이 길을 건너고 있습니다… 틈새를 빠져나가세요!</li>
  <li>앱에서는 충돌 후 광고를 보면 충돌 직전부터 이어서 달릴 수 있습니다 (한 판에 최대 5회, 결과에 다시 하기 횟수가 표시됩니다)</li>
</ul>
`,
  // 地名・名所 (コースのラベルと名所の名前)
  names: {
  '二重橋前': '니주바시마에', '和田倉門': '와다쿠라몬', '大手門': '오테몬', '竹橋': '다케바시', '清水門': '시미즈몬',
  '九段下': '구단시타', '田安門': '다야스몬', '九段坂上': '구단자카 위', '千鳥ヶ淵': '지도리가후치', '千鳥ヶ淵交差点': '지도리가후치 교차로',
  '半蔵門': '한조몬', '国立劇場': '국립극장', '三宅坂': '미야케자카', '桜田門': '사쿠라다몬', '祝田橋': '이와이다바시',
  '東京駅 丸の内駅舎': '도쿄역 마루노우치 역사', '和気清麻呂像': '와케노 기요마로 동상', '平川門': '히라카와몬',
  '日本武道館': '일본 부도칸', '国会議事堂': '국회의사당', 'テックジム東京本校': 'TECH GYM Tokyo', '二重橋': '니주바시', '和田倉噴水公園': '와다쿠라 분수공원',
  },
};
