// 12 linh vật con giáp — vẽ bằng SVG, cùng một khuôn dáng chibi.
// ZD.svg(key, {mood:'normal'|'happy'|'cheer', cls}) trả về chuỗi <svg>.
const ZD = (() => {
let uid = 0;
const LIST = [
  { k: 'ty', chi: 'Tý', n: 'Chuột Einstein', who: 'Albert Einstein', role: 'nhà vật lý', say: 'Tôi không có tài năng gì đặc biệt. Tôi chỉ say mê tò mò.' },
  { k: 'suu', chi: 'Sửu', n: 'Trâu Edison', who: 'Thomas Edison', role: 'nhà phát minh', say: 'Thiên tài là 1% cảm hứng và 99% mồ hôi.' },
  { k: 'dan', chi: 'Dần', n: 'Hổ Curie', who: 'Marie Curie', role: 'nhà khoa học, hai lần đoạt giải Nobel', say: 'Chúng ta phải kiên trì và trên hết là tin vào chính mình.' },
  { k: 'mao', chi: 'Mão', n: 'Mèo Katherine', who: 'Katherine Johnson', role: 'nhà toán học của NASA', say: 'Hãy yêu việc mình làm, rồi bạn sẽ làm tốt nhất.' },
  { k: 'thin', chi: 'Thìn', n: 'Rồng Gauss', who: 'Carl Friedrich Gauss', role: 'nhà toán học', say: 'Niềm vui lớn nhất không nằm ở hiểu biết, mà ở chính việc học.' },
  { k: 'ti', chi: 'Tỵ', n: 'Rắn Khổng Tử', who: 'Khổng Tử', role: 'nhà giáo dục', say: 'Học rồi thường xuyên ôn luyện, chẳng phải là vui sao?' },
  { k: 'ngo', chi: 'Ngọ', n: 'Ngựa Newton', who: 'Isaac Newton', role: 'nhà vật lý', say: 'Tôi nhìn xa hơn nhờ đứng trên vai những người khổng lồ.' },
  { k: 'mui', chi: 'Mùi', n: 'Dê Euclid', who: 'Euclid', role: 'nhà toán học', say: 'Không có đường tắt nào đến với hình học.' },
  { k: 'than', chi: 'Thân', n: 'Khỉ Archimedes', who: 'Archimedes', role: 'nhà toán học', say: 'Eureka! Tôi tìm ra rồi!' },
  { k: 'dau', chi: 'Dậu', n: 'Gà Pasteur', who: 'Louis Pasteur', role: 'nhà khoa học', say: 'May mắn chỉ đến với người đã chuẩn bị.' },
  { k: 'tuat', chi: 'Tuất', n: 'Chó Keller', who: 'Helen Keller', role: 'nhà văn', say: 'Một mình, ta làm được rất ít; cùng nhau, ta làm được rất nhiều.' },
  { k: 'hoi', chi: 'Hợi', n: 'Heo Hawking', who: 'Stephen Hawking', role: 'nhà vật lý', say: 'Hãy ngước nhìn các vì sao, đừng cúi nhìn đôi chân.' },
];
// màu: b thân, l sáng, d đậm, m mõm/bụng, x điểm nhấn
const C = {
  ty:   { b: '#b9b3cf', l: '#dcd8ec', d: '#8c84ab', m: '#f3effb', x: '#ff9fb6' },
  suu:  { b: '#6f7f9c', l: '#93a2be', d: '#4f5c78', m: '#c9d3e6', x: '#f4e6c4' },
  dan:  { b: '#ff9a3c', l: '#ffc27a', d: '#e0701b', m: '#fff6ea', x: '#3a2416' },
  mao:  { b: '#fbf3e8', l: '#ffffff', d: '#e2d4c2', m: '#fffaf3', x: '#ff9c4a' },
  thin: { b: '#3fbf8f', l: '#7fe0b8', d: '#24946b', m: '#fff1c2', x: '#ffcf3a' },
  ti:   { b: '#7ccf5a', l: '#b2ec8d', d: '#4f9e36', m: '#f2ffd9', x: '#ffd84a' },
  ngo:  { b: '#c9814a', l: '#e5a774', d: '#9d5a2c', m: '#f6d9bd', x: '#4a2b1a' },
  mui:  { b: '#f3e6cf', l: '#fffaf0', d: '#d9c3a0', m: '#fff6e6', x: '#b8854a' },
  than: { b: '#a86b45', l: '#c98b62', d: '#7f4b2c', m: '#f6d2b2', x: '#ffcf3a' },
  dau:  { b: '#ffe7a3', l: '#fff4d1', d: '#f5c95a', m: '#fff8e3', x: '#ff4d3d' },
  tuat: { b: '#e8a75c', l: '#f6c98d', d: '#c47f36', m: '#fff6e8', x: '#ff7a8a' },
  hoi:  { b: '#ffb3c4', l: '#ffd3dd', d: '#f08aa3', m: '#ffd9e2', x: '#e0607e' },
};
const INK = '#2a2342';

function svg(k, opt = {}) {
  const c = C[k] || C.ty, mood = opt.mood || 'normal', id = 'z' + (++uid);
  const cheer = mood === 'cheer', think = mood === 'think', happy = cheer || mood === 'happy';
  const g = `<defs><radialGradient id="${id}h" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="${c.l}"/><stop offset=".55" stop-color="${c.b}"/><stop offset="1" stop-color="${c.d}"/></radialGradient>`
    + `<radialGradient id="${id}b" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="${c.l}"/><stop offset=".7" stop-color="${c.b}"/><stop offset="1" stop-color="${c.d}"/></radialGradient></defs>`;
  const H = `url(#${id}h)`, B = `url(#${id}b)`;
  const P = PARTS[k](c);
  // tay: thường để hai bên; cổ vũ thì giơ lên
  const arm = P.noArms ? '' : cheer
    ? `<path d="M42 90 Q28 86 20 72" stroke="${c.d}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M78 90 Q92 86 100 72" stroke="${c.d}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="20" cy="71" r="5.5" fill="${c.b}"/><circle cx="100" cy="71" r="5.5" fill="${c.b}"/>`
    : `<ellipse cx="39" cy="96" rx="6" ry="9" fill="${c.d}" transform="rotate(25 39 96)"/><ellipse cx="81" cy="96" rx="6" ry="9" fill="${c.d}" transform="rotate(-25 81 96)"/>`;
  const eyes = think
    ? `<ellipse cx="47" cy="57" rx="5.6" ry="6.8" fill="${INK}"/><ellipse cx="73" cy="57" rx="5.6" ry="6.8" fill="${INK}"/><circle cx="48.5" cy="53" r="2.4" fill="#fff"/><circle cx="74.5" cy="53" r="2.4" fill="#fff"/><path d="M40 47q6-4 12-1M68 46q6-3 12 1" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    : happy
    ? `<path d="M41 58q6-8 12 0M67 58q6-8 12 0" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`
    : `<g class="blink"><ellipse cx="47" cy="57" rx="5.6" ry="6.8" fill="${INK}"/><ellipse cx="73" cy="57" rx="5.6" ry="6.8" fill="${INK}"/><circle cx="49.2" cy="54.2" r="2.2" fill="#fff"/><circle cx="75.2" cy="54.2" r="2.2" fill="#fff"/><circle cx="45.6" cy="59.8" r="1" fill="#fff"/><circle cx="71.6" cy="59.8" r="1" fill="#fff"/></g>`;
  const mouth = think && !P.thinkKeep ? `<ellipse cx="60" cy="${P.muzzle ? 75 : 69}" rx="3" ry="3.4" fill="#b7405a"/>` : P.mouth != null ? P.mouth(happy)
    : happy ? `<path d="M54 68q6 7 12 0z" fill="#b7405a"/><path d="M56 70q4 3 8 0" fill="#ff8fa3"/>`
    : `<path d="M55 68q2.5 3 5 0q2.5 3 5 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const qm = think ? `<text x="99" y="40" font-size="22" font-weight="800" fill="#3d7bfd" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="system-ui,sans-serif">?</text>` : '';
  const spark = cheer ? `<g fill="#ffcf3a"><path d="M18 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M102 34l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/><circle cx="104" cy="58" r="2"/><circle cx="14" cy="64" r="1.6"/></g>` : '';
  const body = P.body ? P.body(B) : `<ellipse cx="60" cy="96" rx="23" ry="18" fill="${B}"/><ellipse cx="60" cy="99" rx="14" ry="11" fill="${c.m}"/>`;
  const feet = P.feet != null ? P.feet : `<ellipse cx="50" cy="112" rx="7.5" ry="4.5" fill="${c.d}"/><ellipse cx="70" cy="112" rx="7.5" ry="4.5" fill="${c.d}"/>`;
  return `<svg viewBox="0 0 120 124" class="${opt.cls || ''}" aria-hidden="true">${g}`
    + `<ellipse cx="60" cy="117" rx="30" ry="4.5" fill="rgba(42,35,66,.16)"/>${spark}${qm}`
    + (P.tail || '') + body + feet + (cheer ? arm : '') + (P.back || '')
    + `<circle cx="60" cy="54" r="33" fill="${H}"${P.line ? ` stroke="${P.line}" stroke-width="1.6"` : ''}/>` + (P.head || '')
    + (P.muzzle || '') + eyes + `<circle cx="37" cy="67" r="5.2" fill="#ff8f9e" opacity=".45"/><circle cx="83" cy="67" r="5.2" fill="#ff8f9e" opacity=".45"/>`
    + (P.nose || '') + mouth + (P.front || '') + (cheer ? '' : arm) + (P.hand || '') + `</svg>`;
}

const PARTS = {
  // Tý — chuột: tai tròn to, răng cửa, ria, đuôi xoắn
  ty: c => ({
    thinkKeep: true,
    tail: `<path d="M80 104q26 4 24-14q-2-10-10-6" stroke="${c.d}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    back: `<circle cx="30" cy="30" r="16" fill="${c.b}"/><circle cx="30" cy="30" r="10" fill="${c.x}"/><circle cx="90" cy="30" r="16" fill="${c.b}"/><circle cx="90" cy="30" r="10" fill="${c.x}"/>`,
    nose: `<ellipse cx="60" cy="64" rx="3.6" ry="2.8" fill="#ff7f9c"/><path d="M42 64H28M42 68l-13 4M78 64h14M78 68l13 4" stroke="${c.d}" stroke-width="1.6" stroke-linecap="round"/>`,
    mouth: h => (h ? `<path d="M55 68q5 6 10 0z" fill="#b7405a"/>` : `<path d="M56 67.5q4 3 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`) + `<rect x="57.5" y="69" width="5" height="5" rx="1.2" fill="#fff" stroke="#e5e0f0" stroke-width=".8"/>`,
  }),
  // Sửu — trâu: sừng cong rộng, mõm to có lỗ mũi, tai ngang, chỏm lông
  suu: c => ({
    back: `<path d="M34 34C14 34 10 18 18 12c2 10 10 14 20 12z" fill="${c.x}"/><path d="M86 34c20 0 24-16 16-22-2 10-10 14-20 12z" fill="${c.x}"/><ellipse cx="25" cy="48" rx="11" ry="6" fill="${c.d}" transform="rotate(-20 25 48)"/><ellipse cx="95" cy="48" rx="11" ry="6" fill="${c.d}" transform="rotate(20 95 48)"/>`,
    head: `<path d="M52 23q4-8 8 0q4-8 8 0" stroke="${c.d}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    muzzle: `<ellipse cx="60" cy="72" rx="17" ry="11" fill="${c.m}"/>`,
    nose: `<ellipse cx="53" cy="71" rx="2.6" ry="3.4" fill="${c.d}"/><ellipse cx="67" cy="71" rx="2.6" ry="3.4" fill="${c.d}"/>`,
    mouth: h => h ? `<path d="M54 77q6 6 12 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : `<path d="M56 78q4 2 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    front: `<circle cx="60" cy="84" r="4" fill="#ffcf3a" stroke="#d9a21a" stroke-width="1.2"/><path d="M60 80v-3" stroke="#a0522d" stroke-width="1.6"/>`,
  }),
  // Dần — hổ: vằn trán chữ Vương, vằn má, tai tròn viền đen
  dan: c => ({
    tail: `<path d="M80 104q24 2 22-20" stroke="${c.b}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M98 92l6-3M96 98l7 0" stroke="${c.x}" stroke-width="3" stroke-linecap="round"/>`,
    back: `<circle cx="33" cy="28" r="11" fill="${c.b}"/><circle cx="33" cy="28" r="6" fill="${c.x}"/><circle cx="87" cy="28" r="11" fill="${c.b}"/><circle cx="87" cy="28" r="6" fill="${c.x}"/>`,
    head: `<path d="M53 30h14M55 36h10M53 42h14M60 30v12" stroke="${c.x}" stroke-width="3" stroke-linecap="round"/><path d="M28 52l9 2M27 60l9 0M92 52l-9 2M93 60l-9 0" stroke="${c.x}" stroke-width="3" stroke-linecap="round"/>`,
    muzzle: `<ellipse cx="52" cy="69" rx="9" ry="7" fill="${c.m}"/><ellipse cx="68" cy="69" rx="9" ry="7" fill="${c.m}"/>`,
    nose: `<path d="M56 63h8l-4 4.5z" fill="#3a2416"/>`,
    body: B => `<ellipse cx="60" cy="96" rx="23" ry="18" fill="${B}"/><ellipse cx="60" cy="99" rx="14" ry="11" fill="${C.dan.m}"/><path d="M38 90l7 2M37 98l7 0M82 90l-7 2M83 98l-7 0" stroke="${C.dan.x}" stroke-width="2.6" stroke-linecap="round"/>`,
  }),
  // Mão — mèo tam thể: trắng, đốm cam và đen, tai nhọn
  mao: c => ({
    line: '#e6d8c6',
    tail: `<path d="M80 104q26-2 20-28" stroke="#ff9c4a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M100 80q1-6-3-8" stroke="#3b3346" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    back: `<path d="M28 44l4-30 22 16z" fill="#ff9c4a"/><path d="M33 34l2-13 10 8z" fill="#ffb6c6"/><path d="M92 44l-4-30-22 16z" fill="#3b3346"/><path d="M87 34l-2-13-10 8z" fill="#ffb6c6"/>`,
    head: `<path d="M27 50c2-16 12-26 26-28-4 10-10 18-26 28z" fill="#ff9c4a"/><path d="M93 46c-4-12-12-20-24-22 4 9 12 16 24 22z" fill="#3b3346"/>`,
    nose: `<path d="M57 63.5h6l-3 3.5z" fill="#ff7f9c"/><path d="M42 64H28M42 68l-13 4M78 64h14M78 68l13 4" stroke="#cfc6d8" stroke-width="1.6" stroke-linecap="round"/>`,
    body: B => `<ellipse cx="60" cy="96" rx="23" ry="18" fill="${B}" stroke="#eee4d8" stroke-width="1"/><path d="M44 84q6 10 0 22q-8-8 0-22z" fill="#ff9c4a"/>`,
    feet: `<ellipse cx="50" cy="112" rx="7.5" ry="4.5" fill="#efe5d8"/><ellipse cx="70" cy="112" rx="7.5" ry="4.5" fill="#efe5d8"/>`,
  }),
  // Thìn — rồng ngọc kiểu Việt: sừng vàng, bờm, râu xoắn, bụng vảy
  thin: c => ({
    tail: `<path d="M80 104q28 0 24-26l-8 6z" fill="${c.d}"/><path d="M103 80l5-6 1 8z" fill="${c.x}"/>`,
    back: `<path d="M44 28l-8-18 14 10z" fill="${c.x}"/><path d="M76 28l8-18-14 10z" fill="${c.x}"/><path d="M28 40q-10-4-12 6 8-2 14 2zM92 40q10-4 12 6-8-2-14 2z" fill="#ff6f6f"/><path d="M52 23l8-12 8 12z" fill="#ff6f6f"/>`,
    muzzle: `<ellipse cx="60" cy="69" rx="14" ry="9" fill="${c.m}"/>`,
    nose: `<circle cx="55" cy="67" r="1.8" fill="${c.d}"/><circle cx="65" cy="67" r="1.8" fill="${c.d}"/><path d="M47 68q-12 0-14 10 2-4 8-4M73 68q12 0 14 10-2-4-8-4" stroke="${c.x}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    mouth: h => h ? `<path d="M54 72q6 6 12 0z" fill="#b7405a"/>` : `<path d="M55 72q5 3 10 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    body: B => `<ellipse cx="60" cy="96" rx="23" ry="18" fill="${B}"/><path d="M60 82c-10 0-14 8-14 16s6 14 14 14 14-6 14-14-4-16-14-16z" fill="${C.thin.m}"/><path d="M50 92h20M49 99h22M51 106h18" stroke="#f1d98a" stroke-width="2"/>`,
  }),
  // Tỵ — rắn: thân cuộn tròn thay cho chân, lưỡi chẻ, hoa văn trám
  ti: c => ({
    noArms: true,
    body: B => `<ellipse cx="60" cy="104" rx="34" ry="12" fill="${c.d}"/><ellipse cx="60" cy="100" rx="30" ry="11" fill="${B}"/><ellipse cx="60" cy="92" rx="22" ry="10" fill="${B}"/><path d="M36 102l4-3 4 3-4 3zM52 104l4-3 4 3-4 3zM68 104l4-3 4 3-4 3zM44 92l4-3 4 3-4 3zM68 92l4-3 4 3-4 3z" fill="${C.ti.x}"/><path d="M92 100q12-2 10-10" stroke="${c.d}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    feet: '',
    head: `<path d="M44 26l4 4 4-4-4-4zM56 23l4 4 4-4-4-4zM68 26l4 4 4-4-4-4z" fill="${c.x}"/>`,
    nose: `<circle cx="56" cy="64" r="1.4" fill="${c.d}"/><circle cx="64" cy="64" r="1.4" fill="${c.d}"/>`,
    mouth: h => (h ? `<path d="M52 68q8 7 16 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : `<path d="M54 68q6 4 12 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`) + `<path d="M60 71v6l-2 3M60 77l2 3" stroke="#ff4d6d" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  }),
  // Ngọ — ngựa: bờm chải, mõm dài sáng, tai nhọn, chỏm trán
  ngo: c => ({
    tail: `<path d="M80 100q26 0 22 18q-6-10-20-10z" fill="${c.x}"/>`,
    back: `<path d="M34 34l-2-20 14 12z" fill="${c.b}"/><path d="M86 34l2-20-14 12z" fill="${c.b}"/><path d="M36 30l0-10 6 6z" fill="${c.m}"/><path d="M84 30l0-10-6 6z" fill="${c.m}"/><path d="M88 30q14 10 10 34-4-8-10-10 6 12 0 22" fill="${c.x}"/>`,
    head: `<path d="M48 26q10-10 22-4-6 2-8 10-4-6-14-6z" fill="${c.x}"/>`,
    muzzle: `<ellipse cx="60" cy="75" rx="15" ry="10" fill="${c.m}"/>`,
    nose: `<path d="M53 72q2-2 4 0M63 72q2-2 4 0" stroke="${c.d}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    mouth: h => h ? `<path d="M54 78q6 6 12 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : `<path d="M56 79q4 2 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    feet: `<rect x="43" y="106" width="13" height="9" rx="3" fill="${c.x}"/><rect x="64" y="106" width="13" height="9" rx="3" fill="${c.x}"/>`,
  }),
  // Mùi — dê: sừng cuộn, lông bông trên đầu, râu dê, tai cụp
  mui: c => ({
    line: '#dcc7a6',
    tail: `<circle cx="83" cy="100" r="6" fill="#fff" stroke="${c.d}" stroke-width="1"/>`,
    back: `<path d="M36 36c-14 0-16-16-6-18 8-1 10 8 4 10" stroke="${c.x}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M84 36c14 0 16-16 6-18-8-1-10 8-4 10" stroke="${c.x}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="25" cy="52" rx="11" ry="6" fill="${c.d}" transform="rotate(25 25 52)"/><ellipse cx="95" cy="52" rx="11" ry="6" fill="${c.d}" transform="rotate(-25 95 52)"/>`,
    head: `<circle cx="50" cy="26" r="7" fill="#fff"/><circle cx="60" cy="23" r="8" fill="#fff"/><circle cx="70" cy="26" r="7" fill="#fff"/><circle cx="55" cy="30" r="6" fill="#fff"/><circle cx="65" cy="30" r="6" fill="#fff"/>`,
    nose: `<path d="M57 64h6l-3 3z" fill="#c98a92"/>`,
    front: `<path d="M56 75q4 12 8 0" fill="#f1e6d2" stroke="${c.d}" stroke-width="1"/>`,
    body: B => `<ellipse cx="60" cy="96" rx="23" ry="18" fill="${B}" stroke="#eee3cf" stroke-width="1"/><circle cx="46" cy="88" r="6" fill="#fff"/><circle cx="74" cy="88" r="6" fill="#fff"/><circle cx="60" cy="84" r="7" fill="#fff"/>`,
    feet: `<ellipse cx="50" cy="112" rx="7.5" ry="4.5" fill="#8a6a4a"/><ellipse cx="70" cy="112" rx="7.5" ry="4.5" fill="#8a6a4a"/>`,
  }),
  // Thân — khỉ: mặt hình tim sáng màu, tai tròn to, đuôi xoắn, cầm quả chuối
  than: c => ({
    tail: `<path d="M80 104q24 4 22-16q-2-12-12-8q-6 4 0 8" stroke="${c.d}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    back: `<circle cx="24" cy="56" r="11" fill="${c.b}"/><circle cx="24" cy="56" r="6.5" fill="${c.m}"/><circle cx="96" cy="56" r="11" fill="${c.b}"/><circle cx="96" cy="56" r="6.5" fill="${c.m}"/>`,
    head: `<path d="M60 44c-6-10-24-8-24 6 0 18 14 30 24 30s24-12 24-30c0-14-18-16-24-6z" fill="${c.m}"/><path d="M54 24q6-6 12 0" stroke="${c.d}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    nose: `<circle cx="57.5" cy="65" r="1.4" fill="${c.d}"/><circle cx="62.5" cy="65" r="1.4" fill="${c.d}"/>`,
    hand: `<path d="M88 84q8-6 10-16q2 10-6 18z" fill="#ffd84a" stroke="#d9a21a" stroke-width="1"/>`,
  }),
  // Dậu — gà: mào đỏ, mỏ cam, yếm, cánh, chân vàng
  dau: c => ({
    thinkKeep: true,
    tail: `<path d="M80 98q18-18 24-6q-10-2-14 10z" fill="#ff7a3c"/><path d="M80 102q22-10 24 2q-10-4-16 6z" fill="#2f8f6a"/>`,
    back: `<path d="M48 26q-4-12 6-12q0-8 8-6q6-6 10 2q8 0 6 10z" fill="${c.x}"/>`,
    nose: `<path d="M54 63l6 7 6-7z" fill="#ff9a2e" stroke="#e57a12" stroke-width="1"/>`,
    mouth: h => `<path d="M57 70q3 8 6 0" fill="${c.x}"/>` + (h ? `<path d="M55 63l5 3 5-3" stroke="#e57a12" stroke-width="1.4" fill="none"/>` : ''),
    body: B => `<ellipse cx="60" cy="96" rx="23" ry="18" fill="${B}"/><path d="M40 92q-6 12 8 14q-2-8 4-12z" fill="${C.dau.d}"/><path d="M80 92q6 12-8 14q2-8-4-12z" fill="${C.dau.d}"/>`,
    feet: `<path d="M49 108v7M45 115h8M71 108v7M67 115h8" stroke="#ff9a2e" stroke-width="3" stroke-linecap="round"/>`,
  }),
  // Tuất — chó: tai cụp nâu, đốm mắt, lưỡi thè, vòng cổ có chuông
  tuat: c => ({
    tail: `<path d="M80 100q22-4 18-22" stroke="${c.b}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    back: `<path d="M32 30c-14 4-16 26-8 34 6-8 12-18 14-30z" fill="${c.d}"/><path d="M88 30c14 4 16 26 8 34-6-8-12-18-14-30z" fill="${c.d}"/>`,
    head: `<ellipse cx="73" cy="55" rx="11" ry="10" fill="${c.d}" opacity=".55"/>`,
    muzzle: `<ellipse cx="60" cy="70" rx="13" ry="9" fill="${c.m}"/>`,
    nose: `<ellipse cx="60" cy="65" rx="4.2" ry="3.2" fill="${INK}"/><circle cx="58.6" cy="64" r="1" fill="#fff"/>`,
    mouth: h => `<path d="M54 70q3 3 6 0q3 3 6 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>` + (h ? `<path d="M57 71q3 9 6 0z" fill="${c.x}"/>` : ''),
    front: `<path d="M42 82q18 8 36 0" stroke="#3d7bfd" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="60" cy="87" r="4" fill="#ffcf3a" stroke="#d9a21a" stroke-width="1.2"/>`,
  }),
  // Hợi — heo: mõm tròn hai lỗ, tai tam giác, đuôi xoắn, má hồng đậm
  hoi: c => ({
    tail: `<path d="M82 100q10 2 10-6q0-6-5-4q-4 2 0 6q6 2 8-2" stroke="${c.d}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    back: `<path d="M30 40l2-20 16 10z" fill="${c.d}"/><path d="M90 40l-2-20-16 10z" fill="${c.d}"/>`,
    muzzle: `<ellipse cx="60" cy="68" rx="11" ry="8" fill="${c.m}" stroke="${c.d}" stroke-width="1.6"/>`,
    nose: `<ellipse cx="56" cy="68" rx="2.2" ry="3" fill="${c.x}"/><ellipse cx="64" cy="68" rx="2.2" ry="3" fill="${c.x}"/>`,
    mouth: h => h ? `<path d="M54 78q6 5 12 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>` : `<path d="M56 78q4 2 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    feet: `<ellipse cx="50" cy="112" rx="7" ry="4.5" fill="${c.d}"/><ellipse cx="70" cy="112" rx="7" ry="4.5" fill="${c.d}"/><path d="M50 108v8M70 108v8" stroke="#ffd3dd" stroke-width="1.4"/>`,
  }),
};

return { LIST, svg, C };
})();
if (typeof module !== 'undefined') module.exports = ZD;
