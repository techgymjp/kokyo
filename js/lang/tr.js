// Türkçe (Turkish)
export default {
  docTitle: 'Kokyo Runner', howtoPageTitle: 'Nasıl oynanır - Kokyo Runner',
  loading: 'Yükleniyor…', loadCourse: 'Parkur hazırlanıyor…', loadCity: 'Şehir kuruluyor…',
  title: 'Kokyo Runner', sub: "Yol bisikletiyle Tokyo'daki İmparatorluk Sarayı'nın çevresini dolaşın (yaklaşık 6 km).<br>Koşuculardan, yayalardan, arabalardan ve motosikletlerden kaçın, Nijubashi-mae'de bitirin!",
  stage: 'Bölüm', start: 'Başla', howto: 'Nasıl oynanır', lang: 'Dil / Language',
  credit: 'Binalar: MLIT Project PLATEAU / Yükselti ve su: GSI Japan / Yollar: © OpenStreetMap katkıcıları / Şehir verisi: <a href="https://github.com/techgymjp/tarzan" target="_blank">Tarzan Dai-Tokyo</a>',
  pause: 'Duraklatıldı', resume: 'Devam et', toTitle: 'Ana ekran', next: 'Sonraki bölüm', retry: 'Tekrar dene', share: 'Paylaş',
  brake: 'Fren', dash: 'Hızlan', stamina: 'Enerji', passed: 'Geçilen', behindCam: 'Arka',
  tod_morning: 'Sabah', tod_day: 'Gündüz', tod_dusk: 'Akşam', tod_night: 'Gece',
  locked: '🔒 Açmak için önceki bölümü bitirin',
  best: 'Rekor ({s}): {t}  Skor {n}', bestNone: 'Rekor ({s}): henüz yok',
  go: "Nijubashi-mae'den başla! Otemon'a doğru", goal: '🏁 Sarayın çevresini tamamladınız!', goalFlash: '🎆 Bitiş!',
  resWhere: '{km} km ({p} yakını)',
  resStats: 'Skor <b>{score}</b><br>Geçilen {passed} / Kıl payı {near} / Sıyırma {graze} / En yüksek hız {max} km/sa',
  newBest: '🎉 Yeni rekor süre!', bestShort: 'Rekor {t}', unlocked: '  🔓 "{s}" bölümü açıldı!', allClear: '  🏆 Tüm bölümler tamamlandı!',
  shareOk: "#KokyoRunner'da İmparatorluk Sarayı'nın çevresini {t} sürede dolaştım ({s} bölümü) {stars} Skor {score}",
  shareNg: "#KokyoRunner'da {km} km gittim: {why} ({s} bölümü)",
  graze: 'Sıyırdın!', slip: 'Sıyrılış +50', near: 'Kıl payı! +300', carBehind: 'Arkada araba!', motoBehind: 'Arkada motosiklet!',
  noStamina: 'Enerji bitti! Toparlanmak için Hızlan’ı bırakın', chidori: 'Chidorigafuchi: dar yolda karşıdan araçlar, kaldırımda parke taşı. Hangi yol?',
  oniNear: '👹 Oni yaklaşıyor! Hızlan!', event: "⚠ Sakuradamon Olayı! Ii Naosuke'nin alayı yoldan geçiyor",
  hitOni: 'Oni yakaladı!', hitHikyaku: 'Bir hikyaku ulağına çarptın!', hitRunner: 'Bir koşucuya çarptın!', hitWalker: 'Bir yayaya çarptın!',
  hitCar: 'Araba çarptı!', hitCarBehind: 'Arkadan araba çarptı!', hitMoto: 'Bir motosiklete çarptın!',
  hitProcession: "Ii Naosuke'nin alayına daldın!", hitCarriage: "Ii Naosuke'nin arabasına daldın!",
  next_: 'Sıradaki: {p} {m} m', goalNext: 'Bitiş: Nijubashi-mae',
  zoneWalk: 'Kaldırım', zoneCobble: 'Kaldırım (parke)', zoneRunner: 'Koşu şeridi', zoneOneway: 'Araç şeridi (arkadan) ⚠', zoneOncoming: 'Karşı şerit ⚠',
  oniDist: '👹 Oni {m} m geride', up: 'Yokuş yukarı %{g}', down: 'Yokuş aşağı %{g}',
  howtoTitle: 'Nasıl oynanır', back: 'Ana ekran', privacy: 'Gizlilik politikası', adSettings: 'Reklam ayarları',
  privacyUrl: 'https://techgym.jp/privacy-policy-en/',
  // web-only:start
  getAndroid: 'Android uygulaması (Google Play)',
  howtoStore: '<p class="store-link">Android’de de var: <a href="https://play.google.com/store/apps/details?id=jp.techgym.kokyo" target="_blank" rel="noopener">Google Play’den edinin</a></p>',
  // web-only:end
  redoWatch: '▶ Reklam izleyip devam et', redoNote: 'Kazadan hemen önceden devam ({n} hak kaldı)', redoNext: 'Sonuçlar ({s})', redoLoading: 'Reklam yükleniyor…', redoFail: 'Reklam yüklenemedi',
  redoCount: '  Tekrar: {n}', redoShare: ' (tekrar: {n})',
  howtoBack: '← Oyuna dön',
  // 遊び方 (タイトル画面の「遊び方」と howto.html に出す)
  howtoHtml: `
<h1>Kokyo Runner: Nasıl oynanır</h1>
<p>Yol bisikletiyle Tokyo'daki İmparatorluk Sarayı'nın çevresini dolaşın (yaklaşık 6 km). Koşuculardan, yayalardan, arabalardan ve motosikletlerden kaçın, Nijubashi-mae'de bitirin.</p>
<h2>Parkur</h2>
<p>Nijubashi-mae'de Tokyo Metropoliten Yolu 301'den başlayın, saray hendekleri boyunca saat yönünün tersine ilerleyin ve Nijubashi-mae'ye geri dönün (yaklaşık 5,9 km).</p>
<p class="route">Nijubashi-mae → Wadakura-mon → Otemon Kapısı → Hirakawa-mon Kapısı → Takebashi → Shimizu-mon Kapısı → Kudanshita → Tayasu-mon Kapısı (Nippon Budokan) → Kudan-zaka Tepesi → Chidorigafuchi → Chidorigafuchi Kavşağı → Hanzomon Kapısı → Ulusal Tiyatro → Miyakezaka → Sakuradamon Kapısı → Iwaidabashi → Nijubashi-mae</p>
<p>Yol üzerindeki önemli yerlerde (Tokyo İstasyonu, Otemon Kapısı, Nippon Budokan, Chidorigafuchi, Hanzomon Kapısı, Ulusal Meclis Binası, TECH GYM Tokyo, Sakuradamon Kapısı, Nijubashi Köprüsü ve diğerleri) kamera, o yeri gösteren bir açıya geçer.</p>
<h2>Kontroller</h2>
<table class="keys">
  <tr><th></th><th>PC</th><th>Telefon</th></tr>
  <tr><td>Sol / Sağ</td><td>← → / A D</td><td>◀ ▶</td></tr>
  <tr><td>Fren</td><td>↓ / S</td><td>Fren</td></tr>
  <tr><td>Hızlan</td><td>↑ / W / Space</td><td>Hızlan</td></tr>
</table>
<h2>Kurallar</h2>
<ul class="rules">
  <li>Bölümler Sabah → Gündüz → Akşam → Gece sırasıyla ilerler; her seferinde insan ve trafik artar. Bir bölümü bitirince sonraki açılır</li>
  <li>Saatte 40 km'ye kadar otomatik pedal çevirirsiniz. <b>Hızlan</b> yalnızca hızınızı saatte 40 km'nin üzerine çıkardığında enerji harcar; enerji sıfırsa saatte 40 km'yi geçemezsiniz (kullanmadığınızda enerji dolar). Saatte 40 km'ye kadar hızlanmak hiç enerji harcamaz</li>
  <li>Eğimler gerçek yükseltiye göre: Kudan-zaka yavaş bir tırmanış, Miyakezaka inişinde ise hız saatte 80 km'ye çıkar!</li>
  <li>Bir yayaya, koşucuya, arabaya ya da motosiklete çarparsanız oyun biter (yalnızca kenarından sıyırırsanız yavaşlarsınız: "Sıyırdın!"). Yan yana koşan iki ya da üç koşucunun arasından zorla geçmek de sıyırma sayılır</li>
  <li>301 yolu (Iwaidabashi → Otemon → Takebashi) tek yönlüdür: en sol şerit koşuculara ayrılmıştır, diğer şeritlerde arabalar arkadan gelir. Diğer yerlerde arabalar karşı şeritlerden üzerinize gelir</li>
  <li>Chidorigafuchi'de dar, tek şeritli bir yolda ters yönde gidersiniz; arabalar ve motosikletler doğrudan karşınızdan gelir. Geniş kaldırım (Chidorigafuchi Ryokudo) ise sarsıntılı parke taşı ve kalabalıktır. Hangi yolu seçeceğiniz size kalmış</li>
  <li>Gündüz, Akşam ve Gece bölümlerinde bulutun üstündeki bir oni sizi arkadan kovalar. Yakalanırsanız oyun biter</li>
  <li>Sakuradamon'dan hemen önce Ii Naosuke'nin alayı yoldan geçiyor… aradaki boşluklardan sıyrılın!</li>
  <li>Uygulamada kazadan sonra reklam izleyerek kazadan hemen önceki andan devam edebilirsiniz (oyun başına en fazla 5 kez; sonuçlarda kaç tekrar kullandığınız görünür)</li>
</ul>
`,
  // 地名・名所 (コースのラベルと名所の名前)
  names: {
  '二重橋前': 'Nijubashi-mae', '和田倉門': 'Wadakura-mon', '大手門': 'Otemon Kapısı', '竹橋': 'Takebashi', '清水門': 'Shimizu-mon Kapısı',
  '九段下': 'Kudanshita', '田安門': 'Tayasu-mon Kapısı', '九段坂上': 'Kudan-zaka Tepesi', '千鳥ヶ淵': 'Chidorigafuchi', '千鳥ヶ淵交差点': 'Chidorigafuchi Kavşağı',
  '半蔵門': 'Hanzomon Kapısı', '国立劇場': 'Ulusal Tiyatro', '三宅坂': 'Miyakezaka', '桜田門': 'Sakuradamon Kapısı', '祝田橋': 'Iwaidabashi',
  '東京駅 丸の内駅舎': 'Tokyo İstasyonu Marunouchi Binası', '和気清麻呂像': 'Wake no Kiyomaro Heykeli', '平川門': 'Hirakawa-mon Kapısı',
  '日本武道館': 'Nippon Budokan', '国会議事堂': 'Ulusal Meclis Binası', 'テックジム東京本校': 'TECH GYM Tokyo', '二重橋': 'Nijubashi Köprüsü', '和田倉噴水公園': 'Wadakura Fıskiye Parkı',
  },
};
