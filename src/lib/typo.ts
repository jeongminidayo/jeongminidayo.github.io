// 아이폰 사파리(WebKit)는 word-break: keep-all에서 여는 낫표(「)와 괄호(() 뒤에서 줄을 끊는다.
// 부호만 줄 끝에 남거나 닫는 부호·가운뎃점(·)·조사가 다음 줄 첫머리로 떨어지지 않게 .nb(white-space: nowrap)로 묶는다.
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const PAIR_RE = /([「『(\[])([^」』)\]]+)([」』)\]])([가-힣]{0,2}[.,!?]?)/g;
// 가운뎃점(·)으로 이어진 단어 묶음(예: 주문·결제·배송은, 기업·기관)에서 ·가 줄 첫머리로 떨어지지 않게 묶는다.
const DOT_RE = /[가-힣A-Za-z0-9]+(?:·[가-힣A-Za-z0-9]+)+[.,!?]?/g;

function bindDots(escapedText: string): string {
  return escapedText.replace(DOT_RE, (m) => {
    if (m.length <= 12) return `<span class="nb">${m}</span>`;
    // 긴 가운뎃점 묶음은 각 `·`를 앞 단어에 붙여 줄 첫머리에 `·`가 오지 않게 한다.
    return m.replace(/([가-힣A-Za-z0-9]+·)/g, '<span class="nb">$1</span>');
  });
}

export function bindPunct(raw: string): string {
  const safe = esc(raw);
  const out: string[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  PAIR_RE.lastIndex = 0;
  while ((m = PAIR_RE.exec(safe)) !== null) {
    if (m.index > last) out.push(bindDots(safe.slice(last, m.index)));
    const [, open, inner, close, tail] = m;
    const full = `${open}${inner}${close}${tail}`;
    if (inner.length <= 14) {
      out.push(`<span class="nb">${full}</span>`);
    } else {
      const parts = inner.split(/(\s+)/);
      if (parts.length <= 1) {
        out.push(`<span class="nb">${full}</span>`);
      } else {
        const first = parts[0];
        const lastPart = parts[parts.length - 1];
        const mid = bindDots(parts.slice(1, -1).join(''));
        out.push(`<span class="nb">${open}\u2060${first}</span>${mid}<span class="nb">${lastPart}\u2060${close}${tail}</span>`);
      }
    }
    last = m.index + m[0].length;
  }
  if (last < safe.length) out.push(bindDots(safe.slice(last)));
  return out.join('');
}

/** `[글자](주소)` 링크를 살리면서 낫표·괄호·가운뎃점을 묶는다. */
export function bindPunctLinks(raw: string): string {
  const out: string[] = [];
  const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = LINK_RE.exec(raw)) !== null) {
    if (m.index > last) out.push(bindPunct(raw.slice(last, m.index)));
    const label = bindPunct(m[1]);
    const href = esc(m[2]);
    const ext = /^https?:\/\//.test(m[2]) ? ' target="_blank" rel="noopener"' : '';
    out.push(`<a href="${href}"${ext}>${label}</a>`);
    last = m.index + m[0].length;
  }
  if (last < raw.length) out.push(bindPunct(raw.slice(last)));
  return out.join('');
}
