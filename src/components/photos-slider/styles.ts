import { css } from 'lit';

export const styles = css`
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
