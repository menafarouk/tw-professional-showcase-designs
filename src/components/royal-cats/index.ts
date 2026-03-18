import { html, LitElement, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { styles } from './styles';

type SallaImage = string | { url?: string; src?: string };

/** عنصر تصنيف واحد في القائمة */
interface LinkItem {
  /** صورة التصنيف */
  image?: SallaImage;
  /** اسم التصنيف */
  title?: string;
  /** الرابط عند الضغط */
  url?: string | { url?: string; type?: string };
  /** صورة خلفية بطاقة التصنيف */
  bgimage?: SallaImage;
  /** تفعيل لون خلفية مخصص للتصنيف */
  custombgcs?: boolean;
  /** لون خلفية التصنيف */
  custombgc?: string;
  /** تفعيل لون التدرج */
  custombgcstwo?: boolean;
  /** لون التدرج الثاني */
  custombgctwo?: string;
}

interface RoyalCatsConfig {
  /** عرض كامل بدون كونتينر */
  switchwide?: boolean;
  /** العنوان الرئيسي للقسم */
  title?: string;
  /** تخصيص لون عنوان القسم */
  customtitlefc?: boolean;
  /** لون عنوان القسم */
  seccontenttitlec?: string;
  /** شكل ورقة شجر بدلاً من المستطيل */
  radiuscontent?: boolean;
  /** صورة التصنيف دائرية بدلاً من مربعة */
  radiuscontentcat?: boolean;
  /** تخصيص خلفية القسم */
  custombg?: boolean;
  /** لون خلفية القسم (عند custombg=true) */
  secbgc?: string;
  /** تفعيل التدرج اللوني للخلفية */
  custombgctwo?: boolean;
  /** لون التدرج الثاني للخلفية */
  secbgctwo?: string;
  /** تخصيص لون النص */
  customfc?: boolean;
  /** لون النص */
  seccontentc?: string;
  /** قائمة التصنيفات */
  links?: LinkItem[];
}

export default class RoyalCats extends LitElement {
  @property({ type: Object })
  config?: RoyalCatsConfig;

  static styles = styles;

  /** معرف فريد للسلايدر لتجنب التعارض */
  private _sliderId = `royal-cats-${Math.random().toString(36).substring(2, 7)}`;

  /** يحوّل أي قيمة صورة أو رابط إلى URL string */
  private _resolveUrl(
    value: SallaImage | { url?: string; type?: string } | string | undefined
  ): string | undefined {
    if (!value) return undefined;
    if (typeof value === 'string') return value || undefined;
    if (typeof value === 'object') {
      return (
        (value as Record<string, string>).url ||
        (value as Record<string, string>).src ||
        undefined
      );
    }
    return undefined;
  }

  /** يبني HTML لبطاقة تصنيف واحدة */
  private _renderSlide(item: LinkItem): TemplateResult | null {
    const { image, title, url, bgimage, custombgcs, custombgc, custombgcstwo, custombgctwo } =
      item;

    const {
      radiuscontent = false,
      radiuscontentcat = false,
      customfc = false,
      seccontentc,
    } = this.config ?? {};

    const imageUrl = this._resolveUrl(image);
    if (!imageUrl && !title) return null;

    const linkUrl = this._resolveUrl(url as SallaImage);
    const bgImageUrl = this._resolveUrl(bgimage);

    /* بناء inline style لبطاقة التصنيف */
    let cardStyle = '';
    if (bgImageUrl) cardStyle += `background-image: url(${bgImageUrl}); `;
    if (custombgcs && custombgc) {
      if (custombgcstwo && custombgctwo) {
        /* التدرج اللوني يلغي background-image لأنه يستخدم shorthand */
        cardStyle += `background: linear-gradient(${custombgc}, ${custombgctwo}); `;
      } else {
        cardStyle += `background-color: ${custombgc}; `;
      }
    }

    const cardClass = `rc-product-item ${radiuscontent ? 'leaf' : 'rounded'}`;
    const imgClass = `rc-product-image ${radiuscontentcat ? 'circular' : 'rounded-rect'}`;

    /* يوجد خلفية إذا كان هناك صورة أو لون خلفية مفعّل */
    const hasBg = !!(bgImageUrl || custombgcs);
    const titleColorStyle =
      customfc && seccontentc ? `color: ${seccontentc};` : '';

    const cardContent = html`
      <div class="${cardClass}" style="${cardStyle}">
        ${title
          ? html`<div class="rc-product-title ${hasBg ? 'has-bg' : ''}" style="${titleColorStyle}">
              ${title}
            </div>`
          : ''}
        <div class="rc-image-container">
          ${imageUrl
            ? html`<img
                src="${imageUrl}"
                alt="${title ?? ''}"
                class="${imgClass}"
                loading="lazy"
              />`
            : ''}
        </div>
      </div>
    `;

    return html`
      <div class="swiper-slide rc-slide">
        ${linkUrl
          ? html`<a href="${linkUrl}">${cardContent}</a>`
          : cardContent}
      </div>
    `;
  }

  render() {
    const {
      switchwide = false,
      title,
      customtitlefc = false,
      seccontenttitlec,
      custombg = false,
      secbgc,
      custombgctwo = false,
      secbgctwo,
      links = [],
    } = this.config ?? {};

    /* التصنيفات النشطة فقط */
    const activeLinks = links.filter(
      (l) => this._resolveUrl(l.image) || l.title
    );
    if (activeLinks.length === 0) return html``;

    const wrapperClass = `rc-wrapper ${switchwide ? 'full-width' : 'contained'}`;

    /* بناء inline style للقسم الكامل */
    let sectionStyle = '';
    if (custombg && secbgc) {
      if (custombgctwo && secbgctwo) {
        sectionStyle += `background: linear-gradient(${secbgc}, ${secbgctwo}); `;
      } else {
        sectionStyle += `background-color: ${secbgc}; `;
      }
    }

    /* لون عنوان القسم */
    const titleStyle = customtitlefc && seccontenttitlec
      ? `color: ${seccontenttitlec};`
      : '';

    /* إذا كان أي تصنيف فيه خلفية مخصصة، نضيف margin للعنوان */
    const hascustombgcs = activeLinks.some((l) => l.custombgcs);

    return html`
      <div class="${wrapperClass}">
        <section class="rc-section" style="${sectionStyle}">
          ${title
            ? html`<div class="rc-title-wrapper ${hascustombgcs ? 'mb' : ''}">
                <h2 class="rc-title" style="${titleStyle}">${title}</h2>
              </div>`
            : ''}
          <salla-slider
            type="carousel"
            show-controls="false"
            id="${this._sliderId}"
            slider-config='{"grabCursor":"true","freeMode":"true","speed":3000,"slidesPerView":"auto","spaceBetween":8}'
            auto-play
          >
            <div slot="items">
              ${activeLinks.map((item) => this._renderSlide(item))}
            </div>
          </salla-slider>
        </section>
      </div>
    `;
  }
}
