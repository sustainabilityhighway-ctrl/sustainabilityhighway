export interface Source {
    title: string;
    url: string;
}

/** Date of the last site-wide fact check and source update. */
export const ARTICLES_UPDATED = '2026-12-24';

const LEED_V4: Source = { title: 'USGBC: LEED v4', url: 'https://www.usgbc.org/leed/v4' };
const LEED_V4_TEXT: Source = {
    title: 'USGBC: LEED v4 BD+C rating system, July 2015 (PDF, copy hosted by the City of San Diego)',
    url: 'https://www.sandiego.gov/cip/pdf/stadiumeir/2015-07-01_leed-v4.pdf',
};
const LEED_V5: Source = { title: 'USGBC: LEED v5', url: 'https://www.usgbc.org/leed/v5' };
const LEED_CREDITS: Source = { title: 'USGBC: LEED credit library', url: 'https://www.usgbc.org/credits' };
const LEED_GUIDE: Source = { title: 'USGBC: Guide to LEED Certification', url: 'https://www.usgbc.org/cert-guide' };
const LEED_FEES: Source = { title: 'USGBC: LEED certification fees', url: 'https://www.usgbc.org/cert-guide/fees' };
const LEED_DATES: Source = {
    title: 'CAGBC: LEED v4/v4.1 registration extension and sunset dates (2026)',
    url: 'https://www.cagbc.org/news-resources/cagbc-news/leed-v4-4-1-registration-extension-and-updates-to-sunset-dates/',
};
const RP_LOOKUP: Source = { title: 'USGBC: Regional Priority credit lookup', url: 'https://www.usgbc.org/regional-priority-credits' };
const MOSTADAM_BASE = 'https://subdivision-prod.ruh-s3.bluvalt.com/s3fs-public/mostadam/2024-05/';
const MOSTADAM_RES: Source = {
    title: 'Mostadam for Residential Buildings, D+C Manual (PDF)',
    url: `${MOSTADAM_BASE}Mostadam%20for%20Residential%20Buildings%20(D+C).pdf`,
};
const MOSTADAM_COM: Source = {
    title: 'Mostadam for Commercial Buildings, D+C Manual (PDF)',
    url: `${MOSTADAM_BASE}Mostadam%20for%20Commercial%20Buildings%20(D+C).pdf`,
};
const ENVISION: Source = { title: 'Institute for Sustainable Infrastructure: Envision', url: 'https://sustainableinfrastructure.org/envision/' };
const ENVISION_VERIFY: Source = { title: 'Institute for Sustainable Infrastructure: verification and award levels', url: 'https://sustainableinfrastructure.org/verify-a-project/' };
const WELL: Source = { title: 'International WELL Building Institute: WELL v2 standard', url: 'https://standard.wellcertified.com/well' };
const SGI: Source = { title: 'Saudi Green Initiative: About SGI', url: 'https://www.sgi.gov.sa/about-sgi/' };
const THE_LINE: Source = {
    title: 'AGBI: status of The Line (July 2026)',
    url: 'https://www.agbi.com/analysis/giga-projects/2026/07/neom-rebrands-the-line-as-costs-and-complexity-bite/',
};
const HYDROGEN: Source = {
    title: 'Utilities Middle East: NEOM hydrogen project enters commissioning (2026)',
    url: 'https://www.utilities-me.com/news/neom-hydrogen-project-enters-commissioning',
};

const leed = (...extra: Source[]): Source[] => [LEED_V4, LEED_CREDITS, ...extra, LEED_V5, LEED_DATES];

const LEED_PROCESS: Source = { title: 'USGBC: LEED certification guide for commercial projects', url: 'https://www.usgbc.org/tools/leed-certification/commercial' };
const RIYADH_WASTE: Source = {
    title: 'Riyadh Municipality: demolition waste in road construction (July 2025)',
    url: 'https://alriyadh.gov.sa/en/news/Riyadh-News-253',
};
const SEMAFOR_LINE: Source = {
    title: 'Semafor: NEOM halts work on The Line until after 2030 (May 2026)',
    url: 'https://semafor.com/article/05/22/2026/saudis-neom-halts-work-on-the-line-until-after-2030',
};

export const ARTICLE_SOURCES: Record<string, Source[]> = {
    'leed-certification-saudi-arabia-complete-guide': leed(
        LEED_GUIDE,
        LEED_FEES,
        { title: 'Zawya: Saudi Arabia in the USGBC top 10 countries for LEED', url: 'https://www.zawya.com/en/projects/construction/saudi-arabia-uae-crack-top-10-global-rankings-for-green-building-projects-report-d87l937v' },
        { title: 'Zawya: KAPSARC LEED certifications', url: 'https://www.zawya.com/en/business/energy/kapsarc-achieves-new-leed-record-in-saudi-arabia-eesuaa4d' },
        SGI,
    ),
    'unsdg-2030-guide': [
        { title: 'United Nations: Transforming our world, the 2030 Agenda', url: 'https://sdgs.un.org/2030agenda' },
        { title: 'United Nations: The 17 Goals', url: 'https://sdgs.un.org/goals' },
        { title: 'UN Statistics Division: SDG indicators', url: 'https://unstats.un.org/sdgs/indicators/indicators-list/' },
        { title: 'UN DESA: Financing for Development facts and figures (PDF)', url: 'https://financing.desa.un.org/sites/default/files/documents/2025-05/Facts%26Figures_FFD4Conference_EN.pdf' },
        SGI,
        HYDROGEN,
        THE_LINE,
    ],
    'mostadam-rating-system-guide': [MOSTADAM_RES, MOSTADAM_COM],
    'wind-load-analysis': [
        { title: 'ASCE: ASCE/SEI 7, Minimum Design Loads', url: 'https://www.asce.org/publications-and-news/asce-7' },
        { title: 'RWDI: The Saudi Building Code', url: 'https://rwdi.com/en_ca/projects/the-saudi-building-code-1' },
    ],
    'extended-producer-responsibility-guide': [
        { title: 'MWAN: Saudi Waste Management Law', url: 'https://www.mwan.gov.sa/en/waste-management-system-v' },
        { title: 'European Commission: packaging waste', url: 'https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en' },
        { title: 'European Commission: EPR for small businesses', url: 'https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste/extended-producer-responsibility-packaging-small-businesses_en' },
        { title: 'World Bank: What a Waste 3.0 (2026)', url: 'https://www.worldbank.org/en/publication/what-a-waste' },
        { title: 'OECD: Global Plastics Outlook (2022)', url: 'https://www.oecd.org/en/publications/global-plastics-outlook_de747aef-en.html' },
        { title: 'OECD: Global Landscape of Extended Producer Responsibility', url: 'https://www.oecd.org/en/publications/global-landscape-of-extended-producer-responsibility_cdab7f59-en.html' },
    ],
    'leed-and-mostadam-certification': [MOSTADAM_RES, MOSTADAM_COM, ...leed(LEED_V4_TEXT)],
    'neoms-sustainability-goals': [{ title: 'NEOM: official website', url: 'https://www.neom.com/en-us' }, { title: 'NEOM: Nature', url: 'https://www.neom.com/en-us/regions/nature' }, SEMAFOR_LINE, THE_LINE, HYDROGEN],
    'how-leed-certification-is-awarded': leed(LEED_PROCESS, LEED_FEES),
    'leed-certification-process-step-by-step': leed(LEED_PROCESS, LEED_FEES),
    'leed-prerequisites-explained': leed(LEED_V4_TEXT),
    'leed-credits-vs-prerequisites': leed(LEED_V4_TEXT, MOSTADAM_COM),
    'leed-scorecard-explained': leed(LEED_V4_TEXT, RP_LOOKUP),
    'leed-documentation-requirements': leed(LEED_PROCESS, LEED_V4_TEXT),
    'leed-water-efficiency-strategies': leed(LEED_V4_TEXT, MOSTADAM_COM, { title: 'US EPA: WaterSense Water Budget Tool', url: 'https://www.epa.gov/watersense/water-budget-tool' }),
    'leed-sustainable-sites-requirements': leed(LEED_V4_TEXT, MOSTADAM_COM),
    'leed-innovation-credits-explained': leed(LEED_V4_TEXT, MOSTADAM_COM),
    'leed-regional-priority-credits': leed(RP_LOOKUP, LEED_V4_TEXT, MOSTADAM_COM),
    'leed-construction-waste-management-guide': leed(LEED_V4_TEXT, MOSTADAM_COM, RIYADH_WASTE),
    'leed-commissioning-requirements': leed(LEED_V4_TEXT, MOSTADAM_COM),
    'leed-fundamental-vs-enhanced-commissioning': leed(LEED_V4_TEXT),
    'leed-epd-requirements-explained': leed(LEED_V4_TEXT, MOSTADAM_COM, { title: 'ISO 14025: Type III environmental declarations', url: 'https://www.iso.org/standard/38131.html' }),
    'leed-vs-mostadam-comprehensive-comparison': [MOSTADAM_RES, MOSTADAM_COM, ...leed(LEED_FEES)],
    'understanding-mostadam-categories-certification-levels-benefits': [MOSTADAM_RES, MOSTADAM_COM],
    'envision-sustainability-framework-infrastructure-guide': [ENVISION, ENVISION_VERIFY],
    'which-sustainability-rating-system-is-right-for-your-project': [LEED_V5, MOSTADAM_RES, MOSTADAM_COM, ENVISION, WELL],
};

/** Articles whose credit thresholds are quoted from LEED v4. */
export const isLeedV4Article = (slug: string) => slug.startsWith('leed-') || slug.startsWith('how-leed-');
