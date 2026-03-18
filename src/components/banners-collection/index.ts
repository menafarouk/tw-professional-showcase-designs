import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { styles } from './styles';

type SallaImage = string | { url?: string; src?: string };

/** كل بنر في الـ collection */
interface BannerItem {
  image?: SallaImage;
  link?: string | { url?: string };
}

interface BannersCollectionConfig {
  /** عرض كامل بدون كونتينر */
  full_width?: boolean;
  /** لون خلفية القسم */
  background_color?: string;
  /** كود CSS مخصص */
  custom_css?: string;
  /** مجموعة البنرات الديناميكية (من collection field) */
  banners?: BannerItem[];
}

export default class BannersCollection extends LitElement {
  @property({ type: Object })
  config?: BannersCollectionConfig;

  static styles = styles;

  /** يحوّل أي قيمة صورة أو رابط إلى URL string */
  private _resolveUrl(value: SallaImage | { url?: string } | string | undefined): string | undefined {
    if (!value) return undefined;
    if (typeof value === 'string') return value || undefined;
    if (typeof value === 'object') {
      return (value as Record<string, string>).url
          || (value as Record<string, string>).src
          || undefined;
    }
    return undefined;
  }

  /** يبني HTML لبنر واحد */
  private _renderBanner(banner: BannerItem) {
    const imageUrl = this._resolveUrl(banner.image);
    if (!imageUrl) return null;

    const linkUrl = this._resolveUrl(banner.link as SallaImage);
    const img     = html`<img src="${imageUrl}" alt="Banner" loading="lazy" />`;

    return html`
      <div class="bc-item">
        ${linkUrl
          ? html`<a href="${linkUrl}" target="_blank" rel="noopener noreferrer">${img}</a>`
          : img}
      </div>
    `;
  }

  render() {
    const {
      full_width       = false,
      background_color,
      custom_css,
      banners          = [],
    } = this.config ?? {};

    /* البنرات النشطة فقط (فيها صورة) — بحد أقصى 3 */
    const activeBanners = banners
      .filter(b => this._resolveUrl(b.image))
      .slice(0, 3);

    if (activeBanners.length === 0) return html``;

    const wrapperClass = `bc-wrapper ${full_width ? 'full-width' : 'contained'}`;
    const bgVar        = background_color ? `--bc-bg: ${background_color};` : '';

    return html`
      ${custom_css ? unsafeHTML(`<style>${custom_css}</style>`) : ''}
      <div class="${wrapperClass}">
        <div class="bc-section" style="${bgVar}">
          <div class="bc-grid">
            ${activeBanners.map(b => this._renderBanner(b))}
          </div>
        </div>
      </div>
    `;
  }
}
