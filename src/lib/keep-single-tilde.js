// 「66.7~91.7%」처럼 범위를 적은 물결표 하나는 글자 그대로 둔다. 취소선은 물결표 두 개(~~)만 받는다.
// 마크다운 처리기에 이것만 끄는 설정이 없어, 한 개짜리로 만들어진 취소선을 다시 글자로 푼다.
export const keepSingleTilde = {
  name: 'keep-single-tilde',
  options: { position: true },
  delete(node, ctx) {
    const start = node.position?.start?.offset;
    if (start === undefined || ctx.source.startsWith('~~', start)) return;
    const tilde = { type: 'text', value: '~' };
    ctx.replaceNode(node, [tilde, ...node.children, tilde]);
  },
};
