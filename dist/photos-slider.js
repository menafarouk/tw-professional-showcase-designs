import { css as f, LitElement as u, html as l } from "lit";
import { property as w } from "lit/decorators.js";
import { unsafeHTML as m } from "lit/directives/unsafe-html.js";
const b = f`
  :host {
    display: block;
    width: 100%;
    padding: 10px;
    box-sizing: border-box;
  }

  /* ===== Wrapper ===== */
  .ps-wrapper {
    width: 100%;
  }

  .ps-wrapper.contained {
    max-width: var(--container-max-width, 1200px);
    margin-inline: auto;
    padding-inline: var(--container-padding, 1rem);
  }

  .ps-wrapper.full-width {
    max-width: 100%;
    padding-inline: 0;
  }

  /* ===== Section ===== */
  .ps-section {
    background-color: var(--ps-bg, transparent);
    width: 100%;
    overflow: hidden;
    border-radius: 8px;
  }

  /* ===== Slider ===== */
  salla-slider {
    display: block;
    width: 100%;
  }

  /* ===== Slide ===== */
  .swiper-slide {
    width: 100%;
    line-height: 0;
  }

  .swiper-slide a {
    display: block;
    width: 100%;
    line-height: 0;
  }

  .swiper-slide img {
    display: block;
    width: 100%;
    height: 300px;
    object-fit: contain;
    border-radius: 8px;
  }
`;
var v = Object.defineProperty, y = (p, e, s, t) => {
  for (var i = void 0, r = p.length - 1, o; r >= 0; r--)
    (o = p[r]) && (i = o(e, s, i) || i);
  return i && v(e, s, i), i;
};
const a = class a extends u {
  constructor() {
    super(...arguments), this._sliderId = `photos-${Math.random().toString(36).substring(2, 7)}-slider`;
  }
  /** يحوّل أي قيمة صورة أو رابط إلى URL string */
  _resolveUrl(e) {
    if (e) {
      if (typeof e == "string") return e || void 0;
      if (typeof e == "object")
        return e.url || e.src || void 0;
    }
  }
  /** يبني HTML لشريحة واحدة */
  _renderSlide(e, s) {
    const t = this._resolveUrl(e.image);
    if (!t) return null;
    const i = this._resolveUrl(e.url), r = l`
      <img
        src="${t}"
        alt="slide-${s + 1}"
        loading="${s === 0 ? "eager" : "lazy"}"
        width="1200"
        height="300"
      />
    `;
    return l`
      <div class="swiper-slide">
        ${i ? l`<a href="${i}" target="_blank" rel="noopener noreferrer">${r}</a>` : r}
      </div>
    `;
  }
  render() {
    const {
      full_width: e = !1,
      background_color: s,
      custom_css: t,
      slides: i = []
    } = this.config ?? {}, r = i.filter((d) => this._resolveUrl(d.image));
    if (r.length === 0) return l``;
    const o = `ps-wrapper ${e ? "full-width" : "contained"}`, c = "ps-section", h = s ? `--ps-bg: ${s};` : "";
    return l`
      ${t ? m(`<style>${t}</style>`) : ""}
      <div class="${o}">
        <section class="${c}" style="${h}">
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
              ${r.map((d, g) => this._renderSlide(d, g))}
            </div>
          </salla-slider>
        </section>
      </div>
    `;
  }
};
a.styles = b;
let n = a;
y([
  w({ type: Object })
], n.prototype, "config");
typeof n < "u" && n.registerSallaComponent("salla-photos-slider");
export {
  n as default
};
