import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { styles } from './styles';

type SallaImage = string | { url?: string; src?: string };

interface HeroSectionConfig {
  /** عرض كامل */
  full_width?: boolean;
  /** تبديل مكان المحتوى والصورة */
  swap?: boolean;
  /** الصورة */
  image?: SallaImage;
  /** العنوان */
  title?: string;
  /** الوصف */
  description?: string;
  /** نص الزر */
  button_text?: string;
  /** رابط الزر */
  button_link?: SallaImage;
  /** لون العنوان */
  title_color?: string;
  /** لون الوصف */
  description_color?: string;
  /** لون نص الزر */
  button_text_color?: string;
  /** لون خلفية الزر */
  button_bg_color?: string;
  /** لون خلفية العنصر */
  background_color?: string;
  /** كود CSS مخصص */
  custom_css?: string;
}

export default class HeroSection extends LitElement {
  @property({ type: Object })
  config?: HeroSectionConfig;

  static styles = styles;

  private _resolveUrl(value: SallaImage | undefined): string | undefined {
    if (!value) return undefined;
    if (typeof value === 'string') return value || undefined;
    if (typeof value === 'object') {
      return (value as Record<string, string>).url
          || (value as Record<string, string>).src
          || undefined;
    }
    return undefined;
  }

  render() {
    const {
      full_width      = false,
      swap            = false,
      title           = '',
      description     = '',
      button_text     = '',
      title_color,
      description_color,
      button_text_color,
      button_bg_color,
      background_color,
      custom_css,
    } = this.config ?? {};

    const imageUrl = this._resolveUrl(this.config?.image);
    const linkUrl  = this._resolveUrl(this.config?.button_link);

    const wrapperClass   = `hero-wrapper ${full_width ? 'full-width' : 'contained'}`;
    const containerClass = `hero-container${swap ? ' swapped' : ''}`;

    /* CSS custom properties للألوان الديناميكية */
    const colorVars = [
      title_color       ? `--title-color: ${title_color};`    : '',
      description_color ? `--desc-color: ${description_color};` : '',
      button_text_color ? `--btn-text: ${button_text_color};`  : '',
      button_bg_color   ? `--btn-bg: ${button_bg_color};`      : '',
      background_color  ? `--hero-bg: ${background_color};`    : '',
    ].filter(Boolean).join(' ');

    return html`
      ${custom_css ? unsafeHTML(`<style>${custom_css}</style>`) : ''}
      <div class="${wrapperClass}">
        <div class="hero-section" style="${colorVars}">
          <div class="${containerClass}">

            <div class="hero-content">
              ${title       ? html`<h2>${title}</h2>`       : ''}
              ${description ? html`<p>${description}</p>`   : ''}
              ${button_text && linkUrl
                ? html`<a class="hero-btn" href="${linkUrl}" target="_blank" rel="noopener noreferrer">${button_text}</a>`
                : ''}
            </div>

            <div class="hero-illustration">
              ${imageUrl
                ? html`<img src="${imageUrl}" alt="${title || 'Hero'}" loading="lazy" />`
                : ''}
            </div>

          </div>
        </div>
      </div>
    `;
  }
}
