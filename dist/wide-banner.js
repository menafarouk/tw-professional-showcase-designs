import { css as g, LitElement as m, html as t } from "lit";
import { property as f } from "lit/decorators.js";
import { unsafeHTML as h } from "lit/directives/unsafe-html.js";
const y = g`
  :host {
    display: block;
    width: 100%;
    padding: 10px;
    box-sizing: border-box;
  }

  /* ===== Wrapper ===== */
  .banner-wrapper {
    width: 100%;
    overflow: hidden;
    background-color: var(--banner-bg, transparent);
  }

  .banner-wrapper.contained {
    max-width: var(--banner-container-max-width, 1200px);
    margin-inline: auto;
    padding-inline: var(--banner-container-padding, 1rem);
  }

  .banner-wrapper.full-width {
    max-width: 100%;
    padding-inline: 0;
  }

  /* ===== Link ===== */
  .banner-link {
    display: block;
    width: 100%;
    line-height: 0;
  }

  /* ===== Images ===== */
  .banner-img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: cover;
  }

  .banner-img--desktop {
    display: block;
  }

  .banner-img--mobile {
    display: none;
  }

  @media (max-width: 768px) {
    .banner-img--desktop {
      display: none;
    }

    .banner-img--mobile {
      display: block;
    }
  }
`;
var w = Object.defineProperty, k = (d, n, r, i) => {
  for (var e = void 0, a = d.length - 1, o; a >= 0; a--)
    (o = d[a]) && (e = o(n, r, e) || e);
  return e && w(n, r, e), e;
};
const l = class l extends m {
  /**
   * يحوّل أي صيغة صورة لـ URL string
   * يدعم: plain string | { url } | { src }
   */
  _resolveUrl(n) {
    if (n) {
      if (typeof n == "string") return n || void 0;
      if (typeof n == "object")
        return n.url || n.src || void 0;
    }
  }
  _renderImages() {
    var i, e;
    const n = this._resolveUrl((i = this.config) == null ? void 0 : i.image), r = this._resolveUrl((e = this.config) == null ? void 0 : e.image_mobile) || n;
    return !n && !r ? t`` : t`
      ${n ? t`<img class="banner-img banner-img--desktop" src="${n}" alt="Banner" loading="lazy" />` : ""}
      ${r ? t`<img class="banner-img banner-img--mobile" src="${r}" alt="Banner" loading="lazy" />` : ""}
    `;
  }
  render() {
    var p;
    const { full_width: n = !1, background_color: r, custom_css: i } = this.config ?? {}, e = this._resolveUrl((p = this.config) == null ? void 0 : p.link), a = `banner-wrapper ${n ? "full-width" : "contained"}`, o = this._renderImages(), c = r ? `--banner-bg: ${r};` : "", b = e ? t`<a class="banner-link" href="${e}" target="_blank" rel="noopener noreferrer">${o}</a>` : o;
    return t`
      ${i ? h(`<style>${i}</style>`) : ""}
      <div class="${a}" style="${c}">
        ${b}
      </div>
    `;
  }
};
l.styles = y;
let s = l;
k([
  f({ type: Object })
], s.prototype, "config");
typeof s < "u" && s.registerSallaComponent("salla-wide-banner");
export {
  s as default
};
