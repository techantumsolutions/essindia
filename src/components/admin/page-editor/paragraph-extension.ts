import Paragraph from '@tiptap/extension-paragraph';
import { Fragment } from '@tiptap/pm/model';

function isVisuallyEmptyParagraph(element: HTMLElement): boolean {
  const clone = element.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('br').forEach((br) => br.remove());
  const text = (clone.textContent || '').replace(/\u00a0/g, ' ').trim();
  return text === '' && clone.children.length === 0;
}

/**
 * Keep TipTap's editable paragraph node. Empty paragraphs stay empty in the
 * document model, including when saved HTML uses `<p><br></p>` so extra Enter
 * presses survive reload.
 */
export const PreserveEmptyParagraph = Paragraph.extend({
  parseHTML() {
    return [
      {
        tag: 'p',
        priority: 60,
        getAttrs: (node) => (isVisuallyEmptyParagraph(node as HTMLElement) ? null : false),
        getContent: () => Fragment.empty,
      },
      { tag: 'p' },
    ];
  },
});
