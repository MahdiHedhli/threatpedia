// @ts-check

/**
 * Articles are plain Markdown. Tags are shown as typed, and link and image
 * targets must be ordinary web addresses.
 */

const SAFE_SCHEMES = new Set(['http:', 'https:', 'mailto:']);
const NO_SCHEMES = new Set();

/** @param {unknown} value @param {Set<string>} schemes */
export function isSafeTarget(value, schemes = SAFE_SCHEMES) {
  if (typeof value !== 'string') return false;
  // Browsers ignore tabs, newlines and leading control characters in a scheme.
  const target = value.replace(/[\u0000-\u0020\u007f-\u009f]/g, '');
  if (target.startsWith('//') || target.startsWith('/\\') || target.startsWith('\\')) return false;
  const scheme = target.match(/^([a-z][a-z0-9+.-]*):/i);
  return scheme ? schemes.has(`${scheme[1].toLowerCase()}:`) : true;
}

/** Raw HTML in Markdown becomes visible text. */
export const literalHtml = {
  name: 'threatpedia-literal-html',
  /** @param {any} node */
  html(node) {
    return { type: 'text', value: node.value };
  },
};

/** Second line of defense on the rendered tree. */
export const safeTargets = {
  name: 'threatpedia-safe-targets',
  /** @param {any} node */
  raw(node) {
    return { type: 'text', value: node.value };
  },
  element: {
    filter: ['a', 'img'],
    /** @param {any} node @param {any} ctx */
    visit(node, ctx) {
      const isImage = node.tagName === 'img';
      const name = isImage ? 'src' : 'href';
      const value = node.properties?.[name];
      if (value === undefined || value === null) return;
      // Images must be local: a remote one lets its host track readers.
      if (!isSafeTarget(value, isImage ? NO_SCHEMES : SAFE_SCHEMES)) ctx.setProperty(node, name, null);
    },
  },
};

export default function articleTextOnly() {
  return {
    name: 'threatpedia-article-text-only',
    hooks: {
      /** @param {any} options */
      'astro:config:setup': ({ config }) => {
        const processor = config.markdown?.processor;
        if (processor?.name !== 'satteri') {
          // Fail closed: these plugins only work with this renderer.
          throw new Error(`article-text-only does not support the Markdown processor "${processor?.name}".`);
        }
        processor.options.mdastPlugins.push(literalHtml);
        processor.options.hastPlugins.push(safeTargets);
      },
    },
  };
}
