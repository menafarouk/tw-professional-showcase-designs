import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { styles } from './styles';

/** الصورة ممكن تيجي كـ URL string مباشرة أو كـ Salla media object */
type SallaImage = string | { url?: string; src?: string };

interface WideBannerConfig {
  /** تفعيل العرض الكامل بدون كونتينر */
  full_width?: boolean;
  /** لون خلفية البنر */
  background_color?: string;
  /** صورة البنر — string URL أو Salla media object */
  image?: SallaImage;
  /** صورة البنر موبايل — اختياري، fallback لصورة الديسكتوب */
  image_mobile?: SallaImage;
  /** رابط البنر عند الضغط */
  link?: string | { url?: string };
  /** كود CSS مخصص */
  custom_css?: string;
}

export default class WideBanner extends LitElement {
  @property({ type: Object })
  config?: WideBannerConfig;

  static styles = styles;

  /**
   * يحوّل أي صيغة صورة لـ URL string
   * يدعم: plain string | { url } | { src }
   */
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

  private _renderImages() {
    const imageUrl       = this._resolveUrl(this.config?.image);
    const imageMobileUrl = this._resolveUrl(this.config?.image_mobile) || imageUrl;

    if (!imageUrl && !imageMobileUrl) return html``;

    return html`
      ${imageUrl
        ? html`<img class="banner-img banner-img--desktop" src="${imageUrl}" alt="Banner" loading="lazy" />`
        : ''}
      ${imageMobileUrl
        ? html`<img class="banner-img banner-img--mobile" src="${imageMobileUrl}" alt="Banner" loading="lazy" />`
        : ''}
    `;
  }

  render() {
    const { full_width = false, background_color, custom_css } = this.config ?? {};

    const linkUrl      = this._resolveUrl(this.config?.link as SallaImage);
    const wrapperClass = `banner-wrapper ${full_width ? 'full-width' : 'contained'}`;
    const images       = this._renderImages();
    const bgVar        = background_color ? `--banner-bg: ${background_color};` : '';

    const content = linkUrl
      ? html`<a class="banner-link" href="${linkUrl}" target="_blank" rel="noopener noreferrer">${images}</a>`
      : images;

    return html`
      ${custom_css ? unsafeHTML(`<style>${custom_css}</style>`) : ''}
      <div class="${wrapperClass}" style="${bgVar}">
        ${content}
      </div>
    `;
  }
}
