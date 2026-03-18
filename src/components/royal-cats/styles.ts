import { css } from 'lit';

export const styles = css`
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
