import { defineConfig } from 'vite';
import {
  sallaBuildPlugin,
  sallaDemoPlugin,
  sallaTransformPlugin,
} from '@salla.sa/twilight-bundles/vite-plugins';

const defaultData: Record<string, object> = {
  'wide-banner': {
    full_width: false,
    background_color: '#ffffff',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1440&h=500&fit=crop',
    image_mobile: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=768&h=400&fit=crop',
    link: 'https://salla.sa',
    custom_css: '',
  },
  'banners-collection': {
    full_width: false,
    background_color: '#ffffff',
    banners: [
      { image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&h=500&fit=crop', link: 'https://salla.sa' },
      { image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&h=500&fit=crop', link: '' },
      { image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=500&fit=crop', link: '' },
    ],
    custom_css: '',
  },
  'photos-slider': {
    full_width: false,
    background_color: '#ffffff',
    slides: [
      { image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=300&fit=crop', url: '' },
      { image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200&h=300&fit=crop', url: 'https://salla.sa' },
      { image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=300&fit=crop', url: '' },
    ],
    custom_css: '',
  },
  'royal-cats': {
    switchwide: false,
    title: 'أقسام المتجر',
    customtitlefc: false,
    seccontenttitlec: '#000000',
    radiuscontent: false,
    radiuscontentcat: false,
    custombg: false,
    secbgc: '#ffffff',
    custombgctwo: false,
    secbgctwo: '#ffffff',
    customfc: false,
    seccontentc: '#000000',
    links: [
      { image: 'https://cdn.salla.sa/form-builder/Zns3aBtGN565yjWc1xCwlNW0NfnamDq8wuwuw3Fr.png', title: 'عروض حصرية',     url: '', bgimage: '', custombgcs: false, custombgc: '#fff', custombgcstwo: false, custombgctwo: '#fff' },
      { image: 'https://cdn.salla.sa/form-builder/a7ap5wJoX0Qw52Z9pO65O7pvqmDqDu4Ercp66H0n.png', title: 'جوالات',          url: '', bgimage: '', custombgcs: false, custombgc: '#fff', custombgcstwo: false, custombgctwo: '#fff' },
      { image: 'https://cdn.salla.sa/form-builder/HSn30FfqT3zUmMsHduJfV8dulLADwCsHXckrF8ik.png', title: 'أجهزة لوحية',    url: '', bgimage: '', custombgcs: false, custombgc: '#fff', custombgcstwo: false, custombgctwo: '#fff' },
      { image: 'https://cdn.salla.sa/form-builder/eTx3lunL2Q9ufljsM2mckGo4LM0qPGnMK1BmsqZi.png', title: 'الساعات الذكية', url: '', bgimage: '', custombgcs: false, custombgc: '#fff', custombgcstwo: false, custombgctwo: '#fff' },
      { image: 'https://cdn.salla.sa/form-builder/pxJcvdGtOCP84Cn4bUxF3ajWXiQ0Osp7zxrscesz.png', title: 'السماعات',       url: '', bgimage: '', custombgcs: false, custombgc: '#fff', custombgcstwo: false, custombgctwo: '#fff' },
      { image: 'https://cdn.salla.sa/form-builder/J1LgpY92EwgKPJv0tJlSjkoNVXuqxjQAK9P24Da4.png', title: 'الشواحن والكيابل', url: '', bgimage: '', custombgcs: false, custombgc: '#fff', custombgcstwo: false, custombgctwo: '#fff' },
    ],
  },
  'hero-section': {
    full_width: false,
    swap: false,
    image: 'https://i.ibb.co/fdmtBLRZ/i-o-n-o-n-i-a-o-o-y-o-n-o-i-n-i.png',
    title: 'توفير المنتجات بجودة عالية',
    description: 'نوفر منتجات إلكترونية أصلية من علامات تجارية موثوقة بجودة عالية، ونحرص على اختيار المنتجات بعناية لضمان الأداء والكفاءة.',
    button_text: 'تسوق الآن',
    button_link: 'https://salla.sa',
    title_color: '#222222',
    description_color: '#444444',
    button_text_color: '#ffffff',
    button_bg_color: '#6B3FA0',
    background_color: '#DAD5E7',
    custom_css: '',
  },
};

export default defineConfig({
  plugins: [
    sallaTransformPlugin(),
    sallaBuildPlugin(),
    sallaDemoPlugin({
      js: `
        /* ── Inject default data for demo components ── */
        (function injectDefaultData() {
          const defaults = ${JSON.stringify(defaultData)};
          Object.entries(defaults).forEach(([name, data]) => {
            const key = 'form-builder::data_' + name;
            const stored = localStorage.getItem(key);
            /* إذا مفيش داتا، أو الداتا قديمة (فيها الحقول الثابتة banner_1_image بدل collection)، حدّثها */
            const needsReset = !stored || (() => {
              try { const p = JSON.parse(stored); return 'banner_1_image' in p; } catch { return true; }
            })();
            if (needsReset) {
              localStorage.setItem(key, JSON.stringify(data));
            }
          });
        })();
      `,
    }),
  ],
});
