import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { styles } from './styles';

type SallaImage = string | { url?: string; src?: string };

/** كل شريحة في السلايدر */
interface SlideItem {
  /** رابط الصورة */
  image?: SallaImage;
  /** الرابط عند الضغط على الصورة */
  url?: string | { url?: string; type?: string };
}

interface PhotosSliderConfig {
  /** عرض كامل بدون كونتينر */
  full_width?: boolean;
  /** لون الخلفية */
  background_color?: string;
  /** كود CSS مخصص */
  custom_css?: string;
  /** الشرائح */
  slides?: SlideItem[];
}

export default class PhotosSlider extends LitElement {
  @property({ type: Object })
  config?: PhotosSliderConfig;

  static styles = styles;

  /** معرف فريد للسلايدر لتجنب تعارض المعرفات */
  private _sliderId = `photos-${Math.random().toString(36).substring(2, 7)}-slider`;

  /** يحوّل أي قيمة صورة أو رابط إلى URL string */
  private _resolveUrl(value: SallaImage | { url?: string; type?: string } | string | undefined): string | undefined {
    if (!value) return undefined;
    if (typeof value === 'string') return value || undefined;
    if (typeof value === 'object') {
      return (value as Record<string, string>).url
          || (value as Record<string, string>).src
          || undefined;
    }
    return undefined;
  }

  /** يبني HTML لشريحة واحدة */
  private _renderSlide(item: SlideItem, index: number) {
    const imageUrl = this._resolveUrl(item.image);
    if (!imageUrl) return null;

    const linkUrl = this._resolveUrl(item.url as SallaImage);
    const img = html`
      <img
        src="${imageUrl}"
        alt="slide-${index + 1}"
        loading="${index === 0 ? 'eager' : 'lazy'}"
        width="1200"
        height="300"
      />
    `;

    return html`
      <div class="swiper-slide">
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
      slides           = [],
    } = this.config ?? {};

    /* الشرائح النشطة فقط (اللي فيها صورة) */
    const activeSlides = slides.filter(s => this._resolveUrl(s.image));

    if (activeSlides.length === 0) return html``;

    const wrapperClass  = `ps-wrapper ${full_width ? 'full-width' : 'contained'}`;
    const sectionClass  = 'ps-section';
    const bgVar         = background_color ? `--ps-bg: ${background_color};` : '';

    return html`
      ${custom_css ? unsafeHTML(`<style>${custom_css}</style>`) : ''}
      <div class="${wrapperClass}">
        <section class="${sectionClass}" style="${bgVar}">
          <salla-slider
            type="carousel"
            class="photos-slider"
            centered
            auto-play
            pagination
            show-controls="false"
            id="${this._sliderId}"
          >
            <div slot="items">
              ${activeSlides.map((item, i) => this._renderSlide(item, i))}
            </div>
          </salla-slider>
        </section>
      </div>
    `;
  }
}
