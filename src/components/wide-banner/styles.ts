import { css } from 'lit';

export const styles = css`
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
