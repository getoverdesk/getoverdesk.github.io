// Responsive screenshots. Pages write a plain <img src="img/shots/x.webp"> (or a
// <source srcset="img/shots/x.webp">); the layout passes the page HTML through
// `responsiveImages`, which adds the smaller copies made by `npm run images`
// (srcset) and the width each image is shown at (sizes), so phones download less.
import images from '../data/images.json';

type Info = { width: number; height: number; widths: number[] };
const MANIFEST = images as Record<string, Info>;

// Width at which each kind of screenshot is shown, measured on the layout (style.css).
const SIZES = {
  phone: 'calc(100vw - 40px)', // <source media="(max-width:700px)">
  home: '(max-width: 1320px) calc(100vw - 40px), 1224px', // full-width shot on the home page
  feature: '(max-width: 860px) calc(100vw - 40px), 868px', // shots on the features page
  stage: '(max-width: 860px) calc(100vw - 40px), 434px', // shots beside the text (picture.stage-pic)
  sync: '(max-width: 860px) calc(100vw - 40px), 54vw', // the Activity panel (detail-sync)
  thumb: '(max-width: 700px) calc(100vw - 40px), 298px', // home page thumbnails
};

function srcset(prefix: string, name: string): string | null {
  const info = MANIFEST[name];
  if (!info || !info.widths.length) return null;
  return [...info.widths.map((w) => `${prefix}img/shots/w/${name}-${w}.webp ${w}w`), `${prefix}img/shots/${name}.webp ${info.width}w`].join(', ');
}

export function responsiveImages(html: string, slug: string): string {
  let picture = '';
  return html.replace(/<picture(?: class="([^"]*)")?>|<\/picture>|<source\b[^>]*>|<img\b[^>]*>/g, (tag, pictureClass) => {
    if (tag.startsWith('<picture')) { picture = pictureClass ?? ''; return tag; }
    if (tag === '</picture>') { picture = ''; return tag; }
    if (tag.startsWith('<source')) {
      const m = tag.match(/ srcset="((?:\.\.\/)*)img\/shots\/([\w-]+)\.webp"/);
      const set = m && srcset(m[1], m[2]);
      return set ? tag.replace(m[0], ` srcset="${set}" sizes="${SIZES.phone}"`) : tag;
    }
    const m = tag.match(/ src="((?:\.\.\/)*)img\/shots\/([\w-]+)\.webp"/);
    const set = m && srcset(m[1], m[2]);
    if (!m || !set) return tag;
    const name = m[2];
    const sizes = name.startsWith('thumb-') ? SIZES.thumb
      : name === 'detail-sync' ? SIZES.sync
      : /\bstage-pic\b/.test(picture) ? SIZES.stage
      : slug === 'home' ? SIZES.home
      : SIZES.feature;
    return tag.replace(m[0], `${m[0]} srcset="${set}" sizes="${sizes}"`);
  });
}
