import { css } from 'lit';

export const styles = css`
  :host {
    display: block;
    width: 100%;
    padding: 10px;
    box-sizing: border-box;
  }

  /* ===== Wrapper ===== */
  .hero-wrapper {
    width: 100%;
  }

  .hero-wrapper.contained {
    max-width: var(--container-max-width, 1200px);
    margin-inline: auto;
    padding-inline: var(--container-padding, 1rem);
  }

  .hero-wrapper.full-width {
    max-width: 100%;
    padding-inline: 0;
  }

  /* ===== Section ===== */
  .hero-section {
    background-color: var(--hero-bg, #DAD5E7);
  }

  /* ===== Container ===== */
  .hero-container {
    border-radius: 16px;
    min-height: 360px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 40px 72px;
    gap: 40px;
    overflow: hidden;
    position: relative;
  }

  /* تبديل المحتوى والصورة */
  .hero-container.swapped {
    flex-direction: row-reverse;
  }

  /* ===== Content ===== */
  .hero-content {
    flex: 1;
    max-width: 520px;
    text-align: right;
  }

  .hero-content h2 {
    font-size: 2rem;
    font-weight: 800;
    color: var(--title-color, #222222);
    margin: 0 0 20px;
    line-height: 1.4;
  }

  .hero-content p {
    font-size: 1.05rem;
    color: var(--desc-color, #444444);
    line-height: 2;
    font-weight: 400;
    margin: 0 0 28px;
  }

  /* ===== Button ===== */
  .hero-btn {
    display: inline-block;
    padding: 12px 32px;
    background-color: var(--btn-bg, #6B3FA0);
    color: var(--btn-text, #ffffff);
    border-radius: 8px;
    text-decoration: none;
    font-weight: 600;
    font-size: 1rem;
    transition: opacity 0.2s;
    cursor: pointer;
  }

  .hero-btn:hover {
    opacity: 0.85;
  }

  /* ===== Illustration ===== */
  .hero-illustration {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    max-width: 517px;
    min-height: 320px;
    position: relative;
  }

  .hero-illustration img {
    width: 100%;
    height: auto;
    object-fit: contain;
  }

  /* ===== Responsive ===== */

  /* في الجوال: الصورة دايمًا فوق والمحتوى تحت — بغض النظر عن swap */
  @media (max-width: 900px) {
    .hero-container,
    .hero-container.swapped {
      flex-direction: column-reverse;
      padding: 32px 24px;
    }

    .hero-content {
      text-align: center;
      max-width: 100%;
    }

    .hero-illustration {
      max-width: 340px;
    }
  }

  @media (max-width: 480px) {
    .hero-content h2 {
      font-size: 1.4rem;
    }

    .hero-content p {
      font-size: 0.95rem;
    }
  }
`;
