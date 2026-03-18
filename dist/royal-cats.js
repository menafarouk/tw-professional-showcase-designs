import { css as C, LitElement as U, html as o } from "lit";
import { property as z } from "lit/decorators.js";
const j = C`
  :host {
    display: block;
    width: 100%;
    padding: 10px;
    box-sizing: border-box;
  }

  /* ===== Wrapper ===== */
  .rc-wrapper {
    width: 100%;
  }

  .rc-wrapper.contained {
    max-width: var(--container-max-width, 1200px);
    margin-inline: auto;
    padding-inline: var(--container-padding, 1rem);
  }

  .rc-wrapper.full-width {
    max-width: 100%;
    padding-inline: 0;
  }

  /* ===== Section ===== */
  .rc-section {
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    padding: 1rem;
    border-radius: 8px;
    overflow: hidden;
  }

  /* ===== Title ===== */
  .rc-title-wrapper {
    padding: 0 2rem;
    margin-bottom: 0;
  }

  .rc-title-wrapper.mb {
    margin-bottom: 1rem;
  }

  .rc-title {
    font-size: 1.5rem;
    font-weight: bold;
    margin: 0 0 1rem;
  }

  /* ===== Slider ===== */
  salla-slider {
    display: block;
    width: 100%;
  }

  /* ===== Slide ===== */
  /* موبايل: 4 تصنيفات في الصف */
  .rc-slide {
    width: 25% !important;
    box-sizing: border-box;
    padding: 0 4px;
    flex-shrink: 0;
  }

  /* ديسكتوب: 6 تصنيفات في الصف */
  @media (min-width: 1024px) {
    .rc-slide {
      width: 16.666% !important;
    }
  }

  .rc-slide a {
    display: block;
    text-decoration: none;
    color: inherit;
  }

  /* ===== Card ===== */
  .rc-product-item {
    position: relative;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    overflow: hidden;
    min-height: 160px;
    padding-bottom: 4rem;
  }

  .rc-product-item.rounded {
    border-radius: 0.5rem;
  }

  .rc-product-item.leaf {
    border-radius: 0;
    border-top-left-radius: 3rem;
    border-bottom-right-radius: 3rem;
  }

  /* ===== Card title overlay ===== */
  .rc-product-title {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
    text-align: center;
    background-color: transparent;
    border-radius: 0.75rem;
  }

  .rc-product-title.has-bg {
    background-color: rgba(0, 0, 0, 0.5);
    color: #fff;
    border-radius: 0;
  }

  /* ===== Image container ===== */
  .rc-image-container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1.5rem 1rem 0;
  }

  .rc-product-image {
    width: 120px;
    height: 120px;
    object-fit: cover;
  }

  .rc-product-image.rounded-rect {
    border-radius: 1rem;
  }

  .rc-product-image.circular {
    border-radius: 50%;
  }
`;
var I = Object.defineProperty, P = (w, r, s, c) => {
  for (var e = void 0, a = w.length - 1, t; a >= 0; a--)
    (t = w[a]) && (e = t(r, s, e) || e);
  return e && I(r, s, e), e;
};
const v = class v extends U {
  constructor() {
    super(...arguments), this._sliderId = `royal-cats-${Math.random().toString(36).substring(2, 7)}`;
  }
  /** يحوّل أي قيمة صورة أو رابط إلى URL string */
  _resolveUrl(r) {
    if (r) {
      if (typeof r == "string") return r || void 0;
      if (typeof r == "object")
        return r.url || r.src || void 0;
    }
  }
  /** يبني HTML لبطاقة تصنيف واحدة */
  _renderSlide(r) {
    const { image: s, title: c, url: e, bgimage: a, custombgcs: t, custombgc: n, custombgcstwo: m, custombgctwo: u } = r, {
      radiuscontent: d = !1,
      radiuscontentcat: h = !1,
      customfc: l = !1,
      seccontentc: b
    } = this.config ?? {}, p = this._resolveUrl(s);
    if (!p && !c) return null;
    const i = this._resolveUrl(e), $ = this._resolveUrl(a);
    let f = "";
    $ && (f += `background-image: url(${$}); `), t && n && (m && u ? f += `background: linear-gradient(${n}, ${u}); ` : f += `background-color: ${n}; `);
    const x = `rc-product-item ${d ? "leaf" : "rounded"}`, k = `rc-product-image ${h ? "circular" : "rounded-rect"}`, _ = !!($ || t), S = l && b ? `color: ${b};` : "", y = o`
      <div class="${x}" style="${f}">
        ${c ? o`<div class="rc-product-title ${_ ? "has-bg" : ""}" style="${S}">
              ${c}
            </div>` : ""}
        <div class="rc-image-container">
          ${p ? o`<img
                src="${p}"
                alt="${c ?? ""}"
                class="${k}"
                loading="lazy"
              />` : ""}
        </div>
      </div>
    `;
    return o`
      <div class="swiper-slide rc-slide">
        ${i ? o`<a href="${i}">${y}</a>` : y}
      </div>
    `;
  }
  render() {
    const {
      switchwide: r = !1,
      title: s,
      customtitlefc: c = !1,
      seccontenttitlec: e,
      custombg: a = !1,
      secbgc: t,
      custombgctwo: n = !1,
      secbgctwo: m,
      links: u = []
    } = this.config ?? {}, d = u.filter(
      (i) => this._resolveUrl(i.image) || i.title
    );
    if (d.length === 0) return o``;
    const h = `rc-wrapper ${r ? "full-width" : "contained"}`;
    let l = "";
    a && t && (n && m ? l += `background: linear-gradient(${t}, ${m}); ` : l += `background-color: ${t}; `);
    const b = c && e ? `color: ${e};` : "", p = d.some((i) => i.custombgcs);
    return o`
      <div class="${h}">
        <section class="rc-section" style="${l}">
          ${s ? o`<div class="rc-title-wrapper ${p ? "mb" : ""}">
                <h2 class="rc-title" style="${b}">${s}</h2>
              </div>` : ""}
          <salla-slider
            type="carousel"
            show-controls="false"
            id="${this._sliderId}"
            slider-config='{"grabCursor":"true","freeMode":"true","speed":3000,"slidesPerView":"auto","spaceBetween":8}'
            auto-play
          >
            <div slot="items">
              ${d.map((i) => this._renderSlide(i))}
            </div>
          </salla-slider>
        </section>
      </div>
    `;
  }
};
v.styles = j;
let g = v;
P([
  z({ type: Object })
], g.prototype, "config");
typeof g < "u" && g.registerSallaComponent("salla-royal-cats");
export {
  g as default
};
