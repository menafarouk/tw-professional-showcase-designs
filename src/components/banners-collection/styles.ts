import { css } from 'lit';

export const styles = css`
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
