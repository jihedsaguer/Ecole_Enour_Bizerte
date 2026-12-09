// MOCK: temporary stock photos for the football academy and school life pages
// (user-approved, 2026-12-04). They do not show Ecole Privée Enour or its pupils,
// are labelled as provisional in the UI, and must be replaced by the school's own
// photos (Q-33, Q-05). Pexels License. Files are unmodified Pexels CDN renditions
// (no GPS data), checked 2026-12-04. Some widths are below 1280 to stay within the
// image size budget.
//
// Authors: the Pexels photo pages could not be fetched (HTTP 403), so each author is
// the handle from the CDN filename; the profile is unverified.
import heroHuddle640 from '@/assets/mock/sport/38116595-640.jpg'
import heroHuddle1280 from '@/assets/mock/sport/38116595-1280.jpg'
import heroHuddle1920 from '@/assets/mock/sport/38116595-1920.jpg'
import pitchWalk640 from '@/assets/mock/sport/8941563-640.jpg'
import pitchWalk1024 from '@/assets/mock/sport/8941563-1024.jpg'
import cones560 from '@/assets/mock/sport/2128220-560.jpg'
import cones1024 from '@/assets/mock/sport/2128220-1024.jpg'
import ballNet480 from '@/assets/mock/sport/35579075-480.jpg'
import ballNet800 from '@/assets/mock/sport/35579075-800.jpg'
import hallSilhouette640 from '@/assets/mock/sport/8736743-640.jpg'
import hallSilhouette1280 from '@/assets/mock/sport/8736743-1280.jpg'
import type { HomeSlide, Licence } from './home-slides.ts'

const pexels = (id: string, username: string): Licence => ({
  // Author per CDN filename, profile unverified.
  author: username,
  authorUrl: `https://www.pexels.com/@${username}`,
  sourceUrl: `https://www.pexels.com/photo/${id}/`,
  licence: 'Pexels License',
  licenceUrl: 'https://www.pexels.com/license/',
  retrievedOn: '2026-12-04',
})

/** Football academy hero (16:9 source, cropped by the hero frame). */
export const footballHeroPhoto: HomeSlide = {
  id: '38116595',
  src: heroHuddle640,
  candidates: [
    { src: heroHuddle640, width: 640 },
    { src: heroHuddle1280, width: 1280 },
    { src: heroHuddle1920, width: 1920 },
  ],
  width: 1920,
  height: 1080,
  objectPosition: '50% 45%',
  altKey: 'heroHuddle',
  licence: pexels('38116595', 'franco-monsalvo-252430633'),
}

/** Football academy bands, in display order: coaches and training, equipment, competitions. */
export const footballBandPhotos = {
  training: {
    id: '8941563',
    src: pitchWalk640,
    candidates: [
      { src: pitchWalk640, width: 640 },
      { src: pitchWalk1024, width: 1024 },
    ],
    width: 1024,
    height: 683,
    objectPosition: '50% 50%',
    altKey: 'pitchWalk',
    licence: pexels('8941563', 'kampus'),
  },
  equipment: {
    id: '2128220',
    src: cones560,
    candidates: [
      { src: cones560, width: 560 },
      { src: cones1024, width: 1024 },
    ],
    width: 1024,
    height: 683,
    objectPosition: '50% 50%',
    altKey: 'cones',
    licence: pexels('2128220', 'oskelaq'),
  },
  competitions: {
    id: '35579075',
    src: ballNet480,
    candidates: [
      { src: ballNet480, width: 480 },
      { src: ballNet800, width: 800 },
    ],
    width: 800,
    height: 533,
    objectPosition: '50% 50%',
    altKey: 'ballNet',
    licence: pexels('35579075', 'atelierbyvineeth-35579075'),
  },
} satisfies Record<string, HomeSlide>

/** School life, individual sports. */
export const individualSportsPhoto: HomeSlide = {
  id: '8736743',
  src: hallSilhouette640,
  candidates: [
    { src: hallSilhouette640, width: 640 },
    { src: hallSilhouette1280, width: 1280 },
  ],
  width: 1280,
  height: 853,
  objectPosition: '50% 50%',
  altKey: 'hallSilhouette',
  licence: pexels('8736743', 'ron-lach'),
}
