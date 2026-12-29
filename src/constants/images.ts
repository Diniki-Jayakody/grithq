/** Centralized image imports. Components should not scatter asset paths. */

import landingBg from '@/assets/landing/grithq.webp'
import founderPhoto from '@/assets/founder/Mangala_Photo_3.webp'
import asayaSandsLegacyImg from '@/assets/projects/asaya_sands.webp'
import asayaSummitLegacyImg from '@/assets/projects/asaya_summit.webp'
import grithqProjectLegacyImg from '@/assets/projects/grithq.webp'
import southBeachLegacyImg from '@/assets/projects/south_beach.webp'
import southBeach2LegacyImg from '@/assets/projects/south_beach_2.webp'
import asayaSandsMainImg from '@/assets/projects/asaya_sands/asaya_sands_main.webp'
import asayaSands1Img from '@/assets/projects/asaya_sands/asaya_sands_5.webp'
import asayaSands2Img from '@/assets/projects/asaya_sands/asaya_sands_2.webp'
import asayaSands3Img from '@/assets/projects/asaya_sands/asaya_sands_3.webp'
import asayaSands4Img from '@/assets/projects/asaya_sands/asaya_sands_6.webp'
import asayaSandsWork1Img from '@/assets/projects/asaya_sands/asaya_sands_work_1.webp'
import asayaSandsWork2Img from '@/assets/projects/asaya_sands/asaya_sands_work_2.webp'
import asayaSandsWork3Img from '@/assets/projects/asaya_sands/asaya_sands_work_3.webp'
import asayaSummitMainImg from '@/assets/projects/asaya_summit/asaya_summit_main.webp'
import asayaSummit1Img from '@/assets/projects/asaya_summit/asaya_summit_1.webp'
import asayaSummit2Img from '@/assets/projects/asaya_summit/asaya_summit_2.webp'
import asayaSummit3Img from '@/assets/projects/asaya_summit/asaya_summit_3.webp'
import asayaSummitYogaImg from '@/assets/projects/asaya_summit/asaya_summit_yoga.webp'
import grithqMainImg from '@/assets/projects/gritHQ/grithq_main.webp'
import grithq2Img from '@/assets/projects/gritHQ/grithq2.webp'
import grithq3Img from '@/assets/projects/gritHQ/grithq3.webp'
import grithq4Img from '@/assets/projects/gritHQ/grithq4.webp'
import grithq5Img from '@/assets/projects/gritHQ/grithq5.webp'
import grithq6Img from '@/assets/projects/gritHQ/grithq6.webp'
import grithq7Img from '@/assets/projects/gritHQ/grithq7.webp'
import grithq8Img from '@/assets/projects/gritHQ/grithq8.webp'
import southBeachMainImg from '@/assets/projects/south_beach/south_beach_main.webp'
import southBeach1Img from '@/assets/projects/south_beach/south_beach_1.webp'
import volunteer1 from '@/assets/volunteer/volunteer_1.webp'
import volunteer2 from '@/assets/volunteer/volunteer_2.webp'
import volunteer3 from '@/assets/volunteer/volunteer_3.webp'
import volunteer4 from '@/assets/volunteer/volunteer_4.webp'
import volunteer5 from '@/assets/volunteer/volunteer_5.webp'
import heroArchitecture from '@/assets/hero.webp'
import gritLogo from '@/assets/logo/gritlogo.webp'
import identityQuoteImg from '@/assets/identity/quote-image.webp'
import focusRealEstateImg from '@/assets/investment-focus/real-estate.webp'
import focusHospitalityImg from '@/assets/projects/asaya_sands/asaya_sands_main.webp'
import focusBusinessesImg from '@/assets/investment-focus/businesses.webp'
import focusStrategicImg from '@/assets/investment-focus/strategic-investment.webp'
import flashHealthImg from '@/assets/projects/invested-projects/flashHealth.webp'
import dossiersImg from '@/assets/projects/invested-projects/Dossiers.webp'
import rootstoneImg from '@/assets/projects/invested-projects/Rootstone.webp'
import magicUnboundImg from '@/assets/projects/invested-projects/MagicUnbound.webp'
import viridianImg from '@/assets/projects/invested-projects/Viridian.webp'

export const images = {
  landing: landingBg,
  gritLogo,
  founder: founderPhoto,
  heroArchitecture,
  projects: {
    asayaSands: asayaSandsLegacyImg,
    asayaSummit: asayaSummitLegacyImg,
    grithq: grithqProjectLegacyImg,
    southBeach: southBeachLegacyImg,
    southBeach2: southBeach2LegacyImg,
  },
  volunteer: {
    one: volunteer1,
    two: volunteer2,
    three: volunteer3,
    four: volunteer4,
    five: volunteer5,
  },
  identity: {
    editorial: identityQuoteImg,
  },
  investmentFocus: {
    realEstate: focusRealEstateImg,
    hospitality: focusHospitalityImg,
    businesses: focusBusinessesImg,
    selective: focusStrategicImg,
  },
  invested: {
    flashHealth: flashHealthImg,
    dossiers: dossiersImg,
    rootstone: rootstoneImg,
    magicUnbound: magicUnboundImg,
    viridian: viridianImg
  },
} as const

export const projectAssets = {
  asayaSands: {
    main: asayaSandsMainImg,
    gallery: [
      asayaSands1Img,
      asayaSands2Img,
      asayaSands3Img,
      asayaSands4Img,
      asayaSandsWork1Img,
      asayaSandsWork2Img,
      asayaSandsWork3Img,
    ],
  },
  asayaSummit: {
    main: asayaSummitMainImg,
    gallery: [
      asayaSummit1Img,
      asayaSummit2Img,
      asayaSummit3Img,
      asayaSummitYogaImg,
    ],
  },
  grithq: {
    main: grithqMainImg,
    gallery: [
      grithq2Img,
      grithq3Img,
      grithq4Img,
      grithq5Img,
      grithq6Img,
      grithq7Img,
      grithq8Img,
    ],
  },
  southBeach: {
    main: southBeachMainImg,
    gallery: [southBeach1Img],
  },
} as const

/** Portfolio gallery sets: main/cover image plus remaining images from each project folder. */
export const portfolioImages = {
  asayaSands: {
    hero: projectAssets.asayaSands.main,
    gallery: [...projectAssets.asayaSands.gallery],
  },
  asayaSummit: {
    hero: projectAssets.asayaSummit.main,
    gallery: [...projectAssets.asayaSummit.gallery],
  },
  grithq: {
    hero: projectAssets.grithq.main,
    gallery: [...projectAssets.grithq.gallery],
  },
  southBeach: {
    hero: projectAssets.southBeach.main,
    gallery: [...projectAssets.southBeach.gallery],
  },
} as const

/** @deprecated Use `images`. Kept for gradual migration. */
export const heroImages = {
  atmospheric: images.landing,
  architecture: images.heroArchitecture,
  skyline: images.landing,
} as const

export const developmentImages = {
  coastal: images.projects.southBeach,
  urban: images.projects.grithq,
  hospitality: images.projects.asayaSummit,
  residential: images.projects.asayaSands,
  commercial: images.projects.grithq,
  landscape: images.projects.southBeach2,
} as const

export const impactImages = {
  feeding: images.volunteer.one,
  children: images.volunteer.two,
  community: images.volunteer.three,
  volunteers: images.volunteer.four,
  school: images.volunteer.two,
  meals: images.volunteer.one,
  portrait1: images.volunteer.three,
  portrait2: images.volunteer.four,
  documentary1: images.volunteer.one,
  documentary2: images.volunteer.two,
  warm: images.volunteer.five,
} as const

export const leadershipImages = {
  chairman: images.founder,
} as const

export const philosophyImages = [
  images.projects.southBeach2,
  images.projects.grithq,
  images.projects.asayaSummit,
  images.projects.asayaSands,
] as const
