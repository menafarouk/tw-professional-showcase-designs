import { LitElement } from 'lit';

declare module '@salla.sa/twilight-bundles' {
  /**
   * Base class for all Salla Twilight components.
   * Extends LitElement and integrates with the Salla platform.
   */
  export class SallaComponent extends LitElement {
    key: string;
    data: Record<string, unknown>;
    imports: Record<string, unknown>;
    shadowRootMode: string | false;
    static register(tagName: string): Promise<void>;
  }
}
