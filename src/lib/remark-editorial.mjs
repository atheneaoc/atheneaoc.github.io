/**
 * Editorial blocks for Markdown.
 *
 * Write blocks with three colons, e.g.
 *
 *   :::full
 *   ![Alt text](./image.jpg)
 *   Optional caption
 *   :::
 *
 * Blocks: full, wide, offset{side=left|right}, grid{cols=2|3}, drawing{scale="1:100"},
 *         quote{cite="Name"}, spacefile{title="…"}, materials, process, aside, chapter{n="02"}
 *
 * Any other `:word` in the text is left untouched.
 */
import { visit, SKIP } from 'unist-util-visit';

const FIGURE_BLOCKS = new Set(['full', 'wide', 'offset', 'drawing']);

const textOf = (node) => {
  if (!node) return '';
  if (node.type === 'text' || node.type === 'inlineCode') return node.value;
  return (node.children || []).map(textOf).join('');
};

// (kept for reference) image-only paragraph test
const isImageParagraph = (node) =>
  node.type === 'paragraph' &&
  node.children.length > 0 &&
  node.children.every((c) => c.type === 'image' || (c.type === 'text' && !c.value.trim()));

const setH = (node, hName, hProperties = {}) => {
  node.data = node.data || {};
  node.data.hName = hName;
  node.data.hProperties = { ...(node.data.hProperties || {}), ...hProperties };
};

/** Paragraphs with only images stay; other paragraphs become captions. */
function figureChildren(node) {
  const caption = [];
  const media = [];
  for (const child of node.children) {
    if (child.data?.directiveLabel) continue;
    if (child.type === 'paragraph') {
      // An image followed by text on the next line is one Markdown paragraph:
      // images go to the media area, the rest becomes the caption.
      const images = child.children.filter((c) => c.type === 'image');
      const rest = child.children.filter((c) => c.type !== 'image' && c.type !== 'break');
      if (images.length) {
        media.push({ type: 'paragraph', children: images, data: { hName: 'div', hProperties: { className: ['ed-media'] } } });
      }
      const text = rest.map(textOf).join('').trim();
      if (text) {
        if (rest[0]?.type === 'text') rest[0] = { ...rest[0], value: rest[0].value.replace(/^\s+/, '') };
        caption.push(...rest, { type: 'text', value: ' ' });
      }
    } else {
      media.push(child);
    }
  }
  if (caption.length) {
    caption.pop();
    media.push({ type: 'paragraph', children: caption, data: { hName: 'figcaption' } });
  }
  node.children = media;
}

/** "- Key: value" list → definition list. */
function listToDl(list) {
  const rows = [];
  for (const item of list.children) {
    const para = item.children[0];
    if (!para || para.type !== 'paragraph') continue;
    const first = para.children[0];
    if (first?.type === 'text' && first.value.includes(':')) {
      const i = first.value.indexOf(':');
      const key = first.value.slice(0, i).trim();
      const rest = [{ ...first, value: first.value.slice(i + 1).replace(/^\s+/, '') }, ...para.children.slice(1)];
      rows.push({ type: 'paragraph', children: [{ type: 'text', value: key }], data: { hName: 'dt' } });
      rows.push({ type: 'paragraph', children: rest, data: { hName: 'dd' } });
    } else {
      rows.push({ type: 'paragraph', children: para.children, data: { hName: 'dd', hProperties: { className: ['ed-dd-full'] } } });
    }
  }
  return { type: 'list', children: rows, data: { hName: 'dl' } };
}

/** "- #C9B8A6 Oak: oiled finish" → swatch + name + finish. Images are kept as swatches too. */
function materialsList(list) {
  for (const item of list.children) {
    const para = item.children[0];
    if (!para || para.type !== 'paragraph') continue;
    const first = para.children[0];
    const swatch = { type: 'paragraph', children: [], data: { hName: 'span', hProperties: { className: ['ed-swatch'], ariaHidden: 'true' } } };
    if (first?.type === 'text') {
      const m = first.value.match(/^\s*(#[0-9a-fA-F]{3,8})\s+/);
      if (m) {
        swatch.data.hProperties.style = `background:${m[1]}`;
        first.value = first.value.slice(m[0].length);
      }
    }
    const img = para.children.findIndex((c) => c.type === 'image');
    if (img > -1) {
      swatch.children.push(para.children[img]);
      para.children.splice(img, 1);
      if (para.children[0]?.type === 'text') para.children[0].value = para.children[0].value.replace(/^\s+/, '');
    }
    const t = para.children[0];
    if (t?.type === 'text' && t.value.includes(':')) {
      const i = t.value.indexOf(':');
      const name = t.value.slice(0, i).trim();
      const rest = t.value.slice(i + 1).trim();
      para.children = [
        { type: 'strong', children: [{ type: 'text', value: name }] },
        { type: 'text', value: ' ' },
        { type: 'emphasis', children: [{ type: 'text', value: rest }], data: { hName: 'span' } },
        ...para.children.slice(1),
      ];
    }
    setH(para, 'span', { className: ['ed-material-text'] });
    item.children = [swatch, ...item.children];
  }
  setH(list, 'ul', { className: ['ed-materials'] });
  return list;
}

export default function remarkEditorial() {
  return (tree) => {
    visit(tree, (node, index, parent) => {
      if (node.type === 'textDirective' || node.type === 'leafDirective') {
        // Not an editorial block: give back the original text.
        const prefix = node.type === 'leafDirective' ? '::' : ':';
        const label = textOf(node);
        const value = `${prefix}${node.name}${label ? `[${label}]` : ''}`;
        parent.children.splice(index, 1, { type: 'text', value });
        return [SKIP, index];
      }
      if (node.type !== 'containerDirective') return;
      const a = node.attributes || {};
      const name = node.name;

      if (FIGURE_BLOCKS.has(name)) {
        figureChildren(node);
        const cls = ['ed-figure', `ed-${name}`];
        if (name === 'offset') cls.push(a.side === 'left' ? 'ed-offset--left' : 'ed-offset--right');
        const props = { className: cls };
        if (name === 'drawing' && a.scale) props.dataScale = a.scale;
        setH(node, 'figure', props);
        if (name === 'drawing' && a.scale) {
          node.children.push({
            type: 'paragraph',
            children: [{ type: 'text', value: `Scale ${a.scale}` }],
            data: { hName: 'span', hProperties: { className: ['ed-scale'] } },
          });
        }
        return;
      }

      switch (name) {
        case 'grid': {
          const cols = a.cols === '3' ? '3' : '2';
          figureChildren(node);
          setH(node, 'figure', { className: ['ed-figure', 'ed-grid', `ed-grid--${cols}`, a.uneven !== undefined ? 'ed-grid--uneven' : ''].filter(Boolean) });
          return;
        }
        case 'quote': {
          const children = node.children.filter((c) => !c.data?.directiveLabel);
          if (a.cite) {
            children.push({ type: 'paragraph', children: [{ type: 'text', value: a.cite }], data: { hName: 'footer' } });
          }
          node.children = children;
          setH(node, 'blockquote', { className: ['ed-quote'] });
          return;
        }
        case 'spacefile': {
          const children = [];
          children.push({
            type: 'paragraph',
            children: [{ type: 'text', value: a.title || 'Space file' }],
            data: { hName: 'p', hProperties: { className: ['ed-label'] } },
          });
          for (const c of node.children) {
            if (c.data?.directiveLabel) continue;
            children.push(c.type === 'list' ? listToDl(c) : c);
          }
          node.children = children;
          setH(node, 'aside', { className: ['ed-spacefile'], ariaLabel: a.title || 'Space file' });
          return;
        }
        case 'materials': {
          node.children = node.children.filter((c) => !c.data?.directiveLabel).map((c) => (c.type === 'list' ? materialsList(c) : c));
          node.children.unshift({
            type: 'paragraph',
            children: [{ type: 'text', value: a.title || 'Materials' }],
            data: { hName: 'p', hProperties: { className: ['ed-label'] } },
          });
          setH(node, 'section', { className: ['ed-materials-block'], ariaLabel: a.title || 'Materials' });
          return;
        }
        case 'process': {
          node.children = node.children.filter((c) => !c.data?.directiveLabel);
          for (const c of node.children) if (c.type === 'list') setH(c, 'ol', { className: ['ed-process'] });
          setH(node, 'div', { className: ['ed-process-block'] });
          return;
        }
        case 'aside': {
          setH(node, 'aside', { className: ['ed-aside'] });
          return;
        }
        case 'chapter': {
          node.children = node.children.filter((c) => !c.data?.directiveLabel);
          if (a.n) {
            node.children.unshift({
              type: 'paragraph',
              children: [{ type: 'text', value: a.n }],
              data: { hName: 'span', hProperties: { className: ['ed-chapter-n'], ariaHidden: 'true' } },
            });
          }
          setH(node, 'div', { className: ['ed-chapter'] });
          return;
        }
        default:
          setH(node, 'div', { className: [`ed-${name}`] });
      }
    });
  };
}
