// 15 言語。端末 (ブラウザ) の言語で自動で選び、タイトル画面の切り替えで変えられる (localStorage の kokyo.lang に保存)
// 文言は js/lang/<言語>.js。足りない文言は英語 → 日本語の順に使う
import ja from './lang/ja.js?v=20261221113459';
import en from './lang/en.js?v=20261221113459';
import es from './lang/es.js?v=20261221113459';
import pt from './lang/pt.js?v=20261221113459';
import de from './lang/de.js?v=20261221113459';
import fr from './lang/fr.js?v=20261221113459';
import it from './lang/it.js?v=20261221113459';
import ko from './lang/ko.js?v=20261221113459';
import zhTW from './lang/zh-tw.js?v=20261221113459';
import id from './lang/id.js?v=20261221113459';
import ru from './lang/ru.js?v=20261221113459';
import vi from './lang/vi.js?v=20261221113459';
import tr from './lang/tr.js?v=20261221113459';
import th from './lang/th.js?v=20261221113459';
import ar from './lang/ar.js?v=20261221113459';

const D = { ja, en, es, pt, de, fr, it, ko, 'zh-TW': zhTW, id, ru, vi, tr, th, ar };
// タイトル画面の言語メニュー (その言語での名前)
export const LANGS = [
  ['ja', '日本語'], ['en', 'English'], ['es', 'Español'], ['pt', 'Português'], ['de', 'Deutsch'], ['fr', 'Français'], ['it', 'Italiano'],
  ['ko', '한국어'], ['zh-TW', '繁體中文'], ['id', 'Bahasa Indonesia'], ['ru', 'Русский'], ['vi', 'Tiếng Việt'], ['tr', 'Türkçe'], ['th', 'ไทย'], ['ar', 'العربية'],
];
const RTL = ['ar'];
// 端末の言語 (ja-JP, pt-BR, zh-Hant-TW など) をゲームの言語に
function pick(tag) {
  const l = String(tag || '').toLowerCase();
  if (l.startsWith('zh')) return /hant|tw|hk|mo/.test(l) ? 'zh-TW' : null; // 簡体字は用意していないので次の候補へ
  if (l.startsWith('in')) return 'id'; // 古い Android はインドネシア語を in と言う
  const p = l.split(/[-_]/)[0];
  return D[p] ? p : null;
}
const saved = (() => { try { const v = JSON.parse(localStorage.getItem('kokyo.lang')); return D[v] ? v : null; } catch (e) { return null; } })();
// ?lang=xx は Web 版の確認・撮影用。アプリには入れない
// web-only:start
const fromUrl = (() => { const m = location.search.match(/[?&]lang=([A-Za-z-]+)/); return m && D[m[1]] ? m[1] : null; })();
// web-only:end
// app-only: const fromUrl = null;
const fromDevice = () => { for (const l of navigator.languages || [navigator.language]) { const p = pick(l); if (p) return p; } return 'en'; };
export let LANG = fromUrl || saved || fromDevice();
export const DIR = RTL.includes(LANG) ? 'rtl' : 'ltr';
export function setLang(l) {
  LANG = l;
  try { localStorage.setItem('kokyo.lang', JSON.stringify(l)); } catch (e) { /* 保存できなくても遊べる */ }
}

export function has(k) { return k in D[LANG] || k in D.en; }
export function t(k, v = {}) {
  let s = D[LANG][k] ?? D.en[k] ?? D.ja[k] ?? k;
  for (const [a, b] of Object.entries(v)) s = s.split('{' + a + '}').join(b);
  return s;
}
// 地名・名所 (日本語はそのまま)
export const nm = (n) => (D[LANG].names && D[LANG].names[n]) || (LANG === 'ja' ? n : en.names[n] || n);

// data-i18n (textContent) と data-i18n-html (innerHTML) の文字を入れる
export function applyStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((e) => { e.textContent = t(e.dataset.i18n); });
  root.querySelectorAll('[data-i18n-html]').forEach((e) => { e.innerHTML = t(e.dataset.i18nHtml); });
  document.documentElement.lang = LANG;
  document.documentElement.dir = DIR;
  document.title = t('docTitle');
}
