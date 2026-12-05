// MOCK: temporary stock photos for the home hero slider (user-approved exception,
// 2026-12-02). They do not show Ecole Privée Enour or its pupils, are labelled as
// provisional in the UI, and must be replaced by the school's own photos (Q-05).
// Files are unmodified Pexels CDN renditions (no GPS data), checked 2026-12-02.
import desk640 from '@/assets/mock/home/5905466-640.jpg'
import desk1280 from '@/assets/mock/home/5905466-1280.jpg'
import hallway640 from '@/assets/mock/home/8456146-640.jpg'
import hallway1280 from '@/assets/mock/home/8456146-1280.jpg'
import corridor640 from '@/assets/mock/home/8617629-640.jpg'
import corridor1280 from '@/assets/mock/home/8617629-1280.jpg'
import window640 from '@/assets/mock/home/8926541-640.jpg'
import window960 from '@/assets/mock/home/8926541-960.jpg'
import window1280 from '@/assets/mock/home/8926541-1280.jpg'
import football640 from '@/assets/mock/home/8927012-640.jpg'
import football1120 from '@/assets/mock/home/8927012-1120.jpg'

export type Licence = {
  author: string
  authorUrl: string
  sourceUrl: string
  licence: 'Pexels License'
  licenceUrl: 'https://www.pexels.com/license/'
  retrievedOn: string
}

export type HomeSlide = {
  id: string
  /** Smallest rendition, used as `src`. */
  src: string
  /** Renditions with their widths, smallest first. */
  candidates: { src: string; width: number }[]
  /** Intrinsic size of the largest rendition (reserves the aspect ratio). */
  width: number
  height: number
  /** CSS object-position for the cropped hero frame. */
  objectPosition: string
  /** Suffix of the `mock.homeSlides.*` translation key for the alt text. */
  altKey: string
  licence: Licence
}

/** In display order; the first one is the hero's priority image. */
export const homeSlides: HomeSlide[] = [
  {
    id: '8926541',
    src: window640,
    candidates: [
      { src: window640, width: 640 },
      { src: window960, width: 960 },
      { src: window1280, width: 1280 },
    ],
    width: 1280,
    height: 853,
    objectPosition: '50% 85%',
    altKey: 'window',
    licence: {
      author: 'Thirdman',
      authorUrl: 'https://www.pexels.com/@thirdman/',
      sourceUrl:
        'https://www.pexels.com/photo/back-view-of-students-in-school-uniform-looking-outside-8926541/',
      licence: 'Pexels License',
      licenceUrl: 'https://www.pexels.com/license/',
      retrievedOn: '2026-12-02',
    },
  },
  {
    id: '8617629',
    src: corridor640,
    candidates: [
      { src: corridor640, width: 640 },
      { src: corridor1280, width: 1280 },
    ],
    width: 1280,
    height: 853,
    objectPosition: '50% 85%',
    altKey: 'corridor',
    licence: {
      author: 'Yan Krukau',
      authorUrl: 'https://www.pexels.com/@yankrukov/',
      sourceUrl:
        'https://www.pexels.com/photo/back-view-of-students-walking-on-the-corridor-8617629/',
      licence: 'Pexels License',
      licenceUrl: 'https://www.pexels.com/license/',
      retrievedOn: '2026-12-02',
    },
  },
  {
    id: '8456146',
    src: hallway640,
    candidates: [
      { src: hallway640, width: 640 },
      { src: hallway1280, width: 1280 },
    ],
    width: 1280,
    height: 853,
    objectPosition: '50% 45%',
    altKey: 'hallway',
    licence: {
      author: 'Norma Mortenson',
      authorUrl: 'https://www.pexels.com/@norma-mortenson/',
      sourceUrl:
        'https://www.pexels.com/photo/back-view-shot-of-students-walking-on-a-hallway-while-having-a-conversation-8456146/',
      licence: 'Pexels License',
      licenceUrl: 'https://www.pexels.com/license/',
      retrievedOn: '2026-12-02',
    },
  },
  {
    id: '5905466',
    src: desk640,
    candidates: [
      { src: desk640, width: 640 },
      { src: desk1280, width: 1280 },
    ],
    width: 1280,
    height: 853,
    objectPosition: '50% 40%',
    altKey: 'desk',
    licence: {
      author: 'Katerina Holmes',
      authorUrl: 'https://www.pexels.com/@katerina-holmes/',
      sourceUrl:
        'https://www.pexels.com/photo/crop-unrecognizable-diverse-pupils-sitting-at-desk-in-classroom-5905466/',
      licence: 'Pexels License',
      licenceUrl: 'https://www.pexels.com/license/',
      retrievedOn: '2026-12-02',
    },
  },
  {
    id: '8927012',
    src: football640,
    // 1120 rather than 1280 keeps this photo under the 150 KB budget.
    candidates: [
      { src: football640, width: 640 },
      { src: football1120, width: 1120 },
    ],
    width: 1120,
    height: 747,
    objectPosition: '50% 60%',
    altKey: 'football',
    licence: {
      author: 'Thirdman',
      authorUrl: 'https://www.pexels.com/@thirdman/',
      sourceUrl:
        'https://www.pexels.com/photo/children-running-towards-the-soccer-net-8927012/',
      licence: 'Pexels License',
      licenceUrl: 'https://www.pexels.com/license/',
      retrievedOn: '2026-12-02',
    },
  },
]
