// Español (Latinoamérica)
export default {
  docTitle: 'Kokyo Runner', howtoPageTitle: 'Cómo jugar - Kokyo Runner',
  loading: 'Cargando…', loadCourse: 'Armando el recorrido…', loadCity: 'Armando la ciudad…',
  title: 'Kokyo Runner', sub: 'Da la vuelta al Palacio Imperial de Tokio en bici de ruta (unos 6 km).<br>¡Esquiva corredores, peatones, autos y motos, y llega a la meta en Nijubashi-mae!',
  stage: 'Etapa', start: 'Empezar', howto: 'Cómo jugar', lang: 'Idioma / Language',
  credit: 'Edificios: MLIT Project PLATEAU / Elevación y agua: GSI Japón / Calles: © colaboradores de OpenStreetMap / Datos de la ciudad: <a href="https://github.com/techgymjp/tarzan" target="_blank">Tarzan Dai-Tokyo</a>',
  pause: 'Pausa', resume: 'Continuar', toTitle: 'Inicio', next: 'Siguiente etapa', retry: 'Reintentar', share: 'Compartir',
  brake: 'Frenar', dash: 'Sprint', stamina: 'Energía', passed: 'Rebasados', behindCam: 'Atrás',
  tod_morning: 'Mañana', tod_day: 'Día', tod_dusk: 'Atardecer', tod_night: 'Noche',
  locked: '🔒 Termina la etapa anterior para desbloquearla',
  best: 'Mejor ({s}): {t}  Puntaje {n}', bestNone: 'Mejor ({s}): sin récord todavía',
  go: '¡Arranca en Nijubashi-mae! Rumbo a Otemon', goal: '🏁 ¡Le diste la vuelta al Palacio!', goalFlash: '🎆 ¡Meta!',
  resWhere: '{km} km (cerca de {p})',
  resStats: 'Puntaje <b>{score}</b><br>Rebasados {passed} / Por poco {near} / Roces {graze} / Vel. máx. {max} km/h',
  newBest: '🎉 ¡Nuevo mejor tiempo!', bestShort: 'Mejor {t}', unlocked: '  🔓 ¡Etapa "{s}" desbloqueada!', allClear: '  🏆 ¡Completaste todas las etapas!',
  shareOk: 'Le di la vuelta al Palacio Imperial en {t} en #KokyoRunner (etapa {s}) {stars} Puntaje {score}',
  shareNg: 'En #KokyoRunner llegué a {km} km: {why} (etapa {s})',
  graze: '¡Roce!', slip: 'Por el hueco +50', near: '¡Por poco! +300', carBehind: '¡Auto detrás!', motoBehind: '¡Moto detrás!',
  noStamina: '¡Sin energía! Suelta Sprint para recuperarte', chidori: 'Chidorigafuchi: autos de frente en la calle angosta, adoquines en la acera. ¿Por dónde vas?',
  oniNear: '👹 ¡El oni está cerca! ¡Sprint!', event: '⚠ ¡Incidente de Sakuradamon! Cruza el cortejo de Ii Naosuke',
  hitOni: '¡Te atrapó el oni!', hitHikyaku: '¡Chocaste con un mensajero hikyaku!', hitRunner: '¡Chocaste con un corredor!', hitWalker: '¡Chocaste con un peatón!',
  hitCar: '¡Te atropelló un auto!', hitCarBehind: '¡Te chocó un auto por detrás!', hitMoto: '¡Chocaste con una moto!',
  hitProcession: '¡Te estrellaste contra el cortejo de Ii Naosuke!', hitCarriage: '¡Te estrellaste contra el carruaje de Ii Naosuke!',
  next_: 'Sig.: {p} {m}m', goalNext: 'Meta: Nijubashi-mae',
  zoneWalk: 'Acera', zoneCobble: 'Acera (adoquines)', zoneRunner: 'Carril corredores', zoneOneway: 'Carril de autos (vienen detrás) ⚠', zoneOncoming: 'Contrasentido ⚠',
  oniDist: '👹 Oni a {m}m', up: 'Subida {g}%', down: 'Bajada {g}%',
  howtoTitle: 'Cómo jugar', back: 'Inicio', privacy: 'Política de privacidad', adSettings: 'Configuración de anuncios',
  privacyUrl: 'https://techgym.jp/privacy-policy-en/',
  // web-only:start
  getAndroid: 'App para Android (Google Play)',
  howtoStore: '<p class="store-link">También en Android: <a href="https://play.google.com/store/apps/details?id=jp.techgym.kokyo" target="_blank" rel="noopener">Disponible en Google Play</a></p>',
  // web-only:end
  redoWatch: '▶ Mira un anuncio y sigue pedaleando', redoNote: 'Reanuda justo antes del choque (quedan {n})', redoNext: 'Resultados ({s})', redoLoading: 'Cargando anuncio…', redoFail: 'No se pudo cargar el anuncio',
  redoCount: '  Reintentos: {n}', redoShare: ' (reintentos: {n})',
  howtoBack: '← Volver al juego',
  // 遊び方 (タイトル画面の「遊び方」と howto.html に出す)
  howtoHtml: `
<h1>Kokyo Runner: cómo jugar</h1>
<p>Da la vuelta al Palacio Imperial de Tokio en bici de ruta (unos 6 km). Esquiva corredores, peatones, autos y motos, y llega a la meta en Nijubashi-mae.</p>
<h2>Recorrido</h2>
<p>Sales por la Ruta Metropolitana 301 de Tokio en Nijubashi-mae, rodeas los fosos del palacio en sentido antihorario y vuelves a Nijubashi-mae (unos 5.9 km).</p>
<p class="route">Nijubashi-mae → Wadakura-mon → Puerta Otemon → Puerta Hirakawa-mon → Takebashi → Puerta Shimizu-mon → Kudanshita → Puerta Tayasu-mon (Nippon Budokan) → Cima de Kudan-zaka → Chidorigafuchi → Cruce de Chidorigafuchi → Puerta Hanzomon → Teatro Nacional → Miyakezaka → Puerta Sakuradamon → Iwaidabashi → Nijubashi-mae</p>
<p>Al pasar por los lugares emblemáticos (la Estación de Tokio, la Puerta Otemon, el Nippon Budokan, Chidorigafuchi, la Puerta Hanzomon, el Edificio de la Dieta Nacional, TECH GYM Tokyo, la Puerta Sakuradamon, el Puente Nijubashi y más), la cámara cambia a un ángulo que los muestra.</p>
<h2>Controles</h2>
<table class="keys">
  <tr><th></th><th>PC</th><th>Celular</th></tr>
  <tr><td>Izquierda / Derecha</td><td>← → / A D</td><td>◀ ▶</td></tr>
  <tr><td>Frenar</td><td>↓ / S</td><td>Frenar</td></tr>
  <tr><td>Sprint</td><td>↑ / W / Space</td><td>Sprint</td></tr>
</table>
<h2>Reglas</h2>
<ul class="rules">
  <li>Las etapas van Mañana → Día → Atardecer → Noche, con más gente y tráfico en cada una. Termina una etapa para desbloquear la siguiente</li>
  <li>Pedaleas solo hasta 40 km/h. El <b>Sprint</b> gasta energía únicamente cuando te lleva por encima de 40 km/h; sin energía no puedes pasar de 40 km/h (la energía se recupera cuando no la usas). Acelerar hasta 40 km/h nunca gasta energía</li>
  <li>Las cuestas siguen la elevación real: Kudan-zaka es una subida lenta, ¡y en la bajada de Miyakezaka llegas a 80 km/h!</li>
  <li>Si chocas con un peatón, corredor, auto o moto, se acaba el juego (si solo lo rozas, pierdes velocidad: "¡Roce!"). Meterte a la fuerza entre un par o un trío de corredores también cuenta como roce</li>
  <li>La Ruta 301 (Iwaidabashi → Otemon → Takebashi) es de un solo sentido: el carril izquierdo es para corredores y por los demás carriles vienen autos por detrás. En el resto del recorrido, los autos vienen de frente por los carriles contrarios</li>
  <li>En Chidorigafuchi subes en contrasentido por una calle angosta de un carril, así que autos y motos vienen directo hacia ti. La acera ancha (Chidorigafuchi Ryokudo) es de adoquines, con baches y mucha gente. Tú eliges por dónde ir</li>
  <li>En las etapas Día, Atardecer y Noche, un oni montado en una nube te persigue. Si te alcanza, quedas fuera</li>
  <li>Justo antes de Sakuradamon, el cortejo de Ii Naosuke está cruzando la calle… ¡pásate por los huecos!</li>
  <li>En la app, después de un choque puedes ver un anuncio para seguir desde justo antes del choque (hasta 5 veces por partida; en los resultados se muestra cuántos reintentos usaste)</li>
</ul>
`,
  // 地名・名所 (コースのラベルと名所の名前)
  names: {
  '二重橋前': 'Nijubashi-mae', '和田倉門': 'Wadakura-mon', '大手門': 'Puerta Otemon', '竹橋': 'Takebashi', '清水門': 'Puerta Shimizu-mon',
  '九段下': 'Kudanshita', '田安門': 'Puerta Tayasu-mon', '九段坂上': 'Cima de Kudan-zaka', '千鳥ヶ淵': 'Chidorigafuchi', '千鳥ヶ淵交差点': 'Cruce de Chidorigafuchi',
  '半蔵門': 'Puerta Hanzomon', '国立劇場': 'Teatro Nacional', '三宅坂': 'Miyakezaka', '桜田門': 'Puerta Sakuradamon', '祝田橋': 'Iwaidabashi',
  '東京駅 丸の内駅舎': 'Estación de Tokio (edificio Marunouchi)', '和気清麻呂像': 'Estatua de Wake no Kiyomaro', '平川門': 'Puerta Hirakawa-mon',
  '日本武道館': 'Nippon Budokan', '国会議事堂': 'Edificio de la Dieta Nacional', 'テックジム東京本校': 'TECH GYM Tokyo', '二重橋': 'Puente Nijubashi', '和田倉噴水公園': 'Parque de la Fuente Wadakura',
  },
};
