import { css as b, LitElement as f, html as s } from "lit";
import { property as g } from "lit/decorators.js";
import { unsafeHTML as h } from "lit/directives/unsafe-html.js";
const m = b`
  :host {
    display: block;
    width: 100%;
    padding: 10px;
    box-sizing: border-box;
  }

  /* ===== Wrapper ===== */
  .bc-wrapper {
    width: 100%;
  }

  .bc-wrapper.contained {
    max-width: var(--container-max-width, 1200px);
    margin-inline: auto;
    padding-inline: var(--container-padding, 1rem);
  }

  .bc-wrapper.full-width {
    max-width: 100%;
    padding-inline: 0;
  }

  /* ===== Section ===== */
  .bc-section {
    background-color: var(--bc-bg, transparent);
    width: 100%;
  }

  /* ===== Grid — البنرات جنب بعض بـ gap ===== */
  .bc-grid {
    display: flex;
    gap: 8px;
    width: 100%;
    align-items: stretch;
  }

  /* ===== Banner Item — كل بنر يأخذ حصة متساوية ===== */
  .bc-item {
    flex: 1;
    min-width: 0;
    line-height: 0;
    overflow: hidden;
    border-radius: 4px;
  }

  .bc-item a {
    display: block;
    width: 100%;
    line-height: 0;
  }

  .bc-item img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    vertical-align: bottom;
  }
`;
var v = Object.defineProperty, w = (c, e, i, t) => {
  for (var r = void 0, n = c.length - 1, o; n >= 0; n--)
    (o = c[n]) && (r = o(e, i, r) || r);
  return r && v(e, i, r), r;
};
const d = class d extends f {
  /** يحوّل أي قيمة صورة أو رابط إلى URL string */
  _resolveUrl(e) {
    if (e) {
      if (typeof e == "string") return e || void 0;
      if (typeof e == "object")
        return e.url || e.src || void 0;
    }
  }
  /** يبني HTML لبنر واحد */
  _renderBanner(e) {
    const i = this._resolveUrl(e.image);
    if (!i) return null;
    const t = this._resolveUrl(e.link), r = s`<img src="${i}" alt="Banner" loading="lazy" />`;
    return s`
      <div class="bc-item">
        ${t ? s`<a href="${t}" target="_blank" rel="noopener noreferrer">${r}</a>` : r}
      </div>
    `;
  }
  render() {
    const {
      full_width: e = !1,
      background_color: i,
      custom_css: t,
      banners: r = []
    } = this.config ?? {}, n = r.filter((l) => this._resolveUrl(l.image)).slice(0, 3);
    if (n.length === 0) return s``;
    const o = `bc-wrapper ${e ? "full-width" : "contained"}`, p = i ? `--bc-bg: ${i};` : "";
    return s`
      ${t ? h(`<style>${t}</style>`) : ""}
      <div class="${o}">
        <div class="bc-section" style="${p}">
          <div class="bc-grid">
            ${n.map((l) => this._renderBanner(l))}
          </div>
        </div>
      </div>
    `;
  }
};
d.styles = m;
let a = d;
w([
  g({ type: Object })
], a.prototype, "config");
typeof a < "u" && a.registerSallaComponent("salla-banners-collection");
export {
  a as default
};
