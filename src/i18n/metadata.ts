import { cookies, headers } from 'next/headers';
import { LANG_COOKIE, Lang, resolveLang } from './lang';

/** Reads the visitor's language on the server (saved choice, then browser language). */
export async function getServerLang(): Promise<Lang> {
  const cookieStore = await cookies();
  const headerList = await headers();
  return resolveLang(cookieStore.get(LANG_COOKIE)?.value, headerList.get('accept-language'));
}

export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', id: 'id_ID' };

/** Browser-tab titles and search-engine descriptions for each page. */
export const PAGE_META = {
  site: {
    en: {
      title: 'Digilab by Haltev | IT Training, Tech Consulting & App Development',
      description:
        'Digilab by Haltev trains your team, gives technology advice, and designs, builds, and redesigns apps and websites for businesses in Indonesia.',
    },
    id: {
      title: 'Digilab by Haltev | Pelatihan IT, Konsultasi Teknologi & Pembuatan Aplikasi',
      description:
        'Digilab by Haltev melatih tim Anda, memberi saran teknologi, serta mendesain, membuat, dan meredesign aplikasi dan website untuk bisnis di Indonesia.',
    },
  },
  home: {
    en: {
      title: 'Digilab by Haltev | IT Training, Tech Consulting & App Development',
      description:
        'Practical IT training, honest technology advice, and apps and websites that people enjoy using. Talk to Digilab by Haltev for free.',
    },
    id: {
      title: 'Digilab by Haltev | Pelatihan IT, Konsultasi Teknologi & Pembuatan Aplikasi',
      description:
        'Pelatihan IT yang praktis, saran teknologi yang jujur, serta aplikasi dan website yang nyaman dipakai. Konsultasi gratis dengan Digilab by Haltev.',
    },
  },
  services: {
    en: {
      title: 'Our Services',
      description:
        'IT training, technology consulting, UI/UX design, app development, and app redesign from Digilab by Haltev.',
    },
    id: {
      title: 'Layanan Kami',
      description:
        'Pelatihan IT, konsultasi teknologi, desain UI/UX, pembuatan aplikasi, dan redesign aplikasi dari Digilab by Haltev.',
    },
  },
  portfolio: {
    en: {
      title: 'Our Work',
      description:
        'See the apps, websites, and training programs Digilab by Haltev has delivered for companies and small businesses across Indonesia.',
    },
    id: {
      title: 'Karya Kami',
      description:
        'Lihat aplikasi, website, dan program pelatihan yang sudah dikerjakan Digilab by Haltev untuk perusahaan dan UMKM di seluruh Indonesia.',
    },
  },
  about: {
    en: {
      title: 'About Us',
      description:
        'Get to know Digilab by Haltev: an IT training and technology consulting company in Jakarta that also designs and builds apps.',
    },
    id: {
      title: 'Tentang Kami',
      description:
        'Kenali Digilab by Haltev: perusahaan pelatihan IT dan konsultasi teknologi di Jakarta yang juga mendesain dan membuat aplikasi.',
    },
  },
  contact: {
    en: {
      title: 'Contact Us | Free Consultation',
      description:
        'Tell us about the training, consulting, design, or app you need. Our team replies within one business day.',
    },
    id: {
      title: 'Hubungi Kami | Konsultasi Gratis',
      description:
        'Ceritakan pelatihan, konsultasi, desain, atau aplikasi yang Anda butuhkan. Tim kami membalas dalam satu hari kerja.',
    },
  },
} satisfies Record<string, Record<Lang, { title: string; description: string }>>;
