// Gallery page content data.
//
// No approved school photographs are stored in the project yet. The entries
// below are expected upload locations grouped into categories that are
// supported by information already documented in the project (facilities,
// academics, Catholic identity, and "Beyond the Classroom" activities).
// The SchoolImage component renders a graceful placeholder for any missing
// photograph, and the lightbox still works once real images are added.
//
// Alternative text stays descriptive and generic. No captions, dates, events,
// or identities are invented here.

export type GalleryCategory = {
  id: string
  label: string
}

export type GalleryPhoto = {
  id: string
  src: string
  alt: string
  category: string
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'campus', label: 'Campus & Facilities' },
  { id: 'academics', label: 'Academic Life' },
  { id: 'faith', label: 'Faith & Spiritual Life' },
  { id: 'sports', label: 'Sports & Athletics' },
  { id: 'arts', label: 'Arts & Music' },
  { id: 'community', label: 'School Community' },
]

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'campus-campus-1',
    src: '/images/gallery/campus_1.jpg',
    alt: 'School campus grounds at C.S Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'campus-campus-2',
    src: '/images/gallery/campus_2.jpg',
    alt: 'School campus building exterior',
    category: 'campus',
  },
  {
    id: 'campus-campus-3',
    src: '/images/gallery/campus_3.jpg',
    alt: 'School campus entrance and grounds',
    category: 'campus',
  },
  {
    id: 'campus-interior-1',
    src: '/images/gallery/interior_1.jpg',
    alt: 'School interior hallway at C.S Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'campus-interior-2',
    src: '/images/gallery/interior_2.jpg',
    alt: 'School interior classroom area at C.S Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'campus-interior-3',
    src: '/images/gallery/interior_3.jpg',
    alt: 'School interior common area at C.S Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'campus-interior-4',
    src: '/images/gallery/interior_4.jpg',
    alt: 'School interior corridor at C.S Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'campus-interior-5',
    src: '/images/gallery/interior_5.jpg',
    alt: 'School interior study space at C.S Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'academics-classroom',
    src: '/images/gallery/academics-classroom.jpg',
    alt: 'Students learning in a classroom',
    category: 'academics',
  },
  {
    id: 'faith-prayer',
    src: '/images/gallery/faith-prayer.jpg',
    alt: 'Morning prayer at C.S Noël Nyundo School',
    category: 'faith',
  },
  {
    id: 'sports-athletics',
    src: '/images/gallery/sports-athletics.jpg',
    alt: 'Athletics and physical education on the school field',
    category: 'sports',
  },
  {
    id: 'arts-music',
    src: '/images/gallery/arts-music.jpg',
    alt: 'Music and performing arts at school',
    category: 'arts',
  },
  {
    id: 'community-assembly',
    src: '/images/gallery/community-assembly.jpg',
    alt: 'School community gathered together',
    category: 'community',
  },
  {
    id: 'community-debate',
    src: '/images/gallery/community-debate.jpg',
    alt: 'Debate and leadership activity',
    category: 'community',
  },
  {
    id: 'campus-campus-4',
    src: '/images/gallery/campus_4.jpg',
    alt: 'C.S. Noël Nyundo School campus grounds',
    category: 'campus',
  },
  {
    id: 'campus-campus-5',
    src: '/images/gallery/campus_5.jpg',
    alt: 'School building exterior at C.S. Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'campus-interior-6',
    src: '/images/gallery/interior_6.jpg',
    alt: 'School interior hallway at C.S. Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'campus-interior-7',
    src: '/images/gallery/interior_7.jpg',
    alt: 'School interior common area at C.S. Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'academics-classroom-2',
    src: '/images/gallery/academics_classroom_2.jpg',
    alt: 'Students learning in a modern classroom',
    category: 'academics',
  },
  {
    id: 'faith-prayer-2',
    src: '/images/gallery/faith_prayer_2.jpg',
    alt: 'Morning prayer at C.S. Noël Nyundo School',
    category: 'faith',
  },
  {
    id: 'sports-athletics-2',
    src: '/images/gallery/sports_athletics_2.jpg',
    alt: 'Athletics and physical education on the school field',
    category: 'sports',
  },
  {
    id: 'arts-music-2',
    src: '/images/gallery/arts_music_2.jpg',
    alt: 'Music and performing arts at school',
    category: 'arts',
  },
  {
    id: 'community-assembly-2',
    src: '/images/gallery/community_assembly_2.jpg',
    alt: 'School community gathered together',
    category: 'community',
  },
  {
    id: 'community-debate-2',
    src: '/images/gallery/community_debate_2.jpg',
    alt: 'Debate and leadership activity',
    category: 'community',
  },
  {
    id: 'academics-classroom-3',
    src: '/images/gallery/academics_classroom_3.jpg',
    alt: 'Students in a classroom at C.S. Noël Nyundo',
    category: 'academics',
  },
  {
    id: 'faith-prayer-3',
    src: '/images/gallery/faith_prayer_3.jpg',
    alt: 'Catholic faith formation in the classroom',
    category: 'faith',
  },
  {
    id: 'faith-prayer-4',
    src: '/images/gallery/faith_prayer_4.jpg',
    alt: 'Students attending Catholic mass',
    category: 'faith',
  },
  {
    id: 'faith-prayer-5',
    src: '/images/gallery/faith_prayer_5.jpg',
    alt: 'Sacraments day celebration at C.S. Noël Nyundo',
    category: 'faith',
  },
  {
    id: 'sports-athletics-3',
    src: '/images/gallery/sports_athletics_3.jpg',
    alt: 'Students playing in the school playground',
    category: 'sports',
  },
  {
    id: 'sports-athletics-4',
    src: '/images/gallery/sports_athletics_4.jpg',
    alt: 'Children enjoying the play area',
    category: 'sports',
  },
  {
    id: 'sports-athletics-5',
    src: '/images/gallery/sports_athletics_5.jpg',
    alt: 'Students lined up for physical education',
    category: 'sports',
  },
  {
    id: 'arts-music-3',
    src: '/images/gallery/arts_music_3.jpg',
    alt: 'Nursery children in creative arts area',
    category: 'arts',
  },
  {
    id: 'community-assembly-3',
    src: '/images/gallery/community_assembly_3.jpg',
    alt: 'Nursery children sharing breakfast together',
    category: 'community',
  },
  {
    id: 'community-debate-3',
    src: '/images/gallery/community_debate_3.jpg',
    alt: 'Student confidently speaking at graduation',
    category: 'community',
  },
  {
    id: 'community-debate-4',
    src: '/images/gallery/community_debate_4.jpg',
    alt: 'Public speaking during graduation ceremony',
    category: 'community',
  },
  {
    id: 'campus-interior-8',
    src: '/images/gallery/interior_8.jpg',
    alt: 'School interior hallway and classrooms',
    category: 'campus',
  },
  {
    id: 'campus-interior-9',
    src: '/images/gallery/interior_9.jpg',
    alt: 'School interior corridor and learning spaces',
    category: 'campus',
  },
  {
    id: 'campus-interior-10',
    src: '/images/gallery/interior_10.jpg',
    alt: 'School interior common area',
    category: 'campus',
  },
]

export const galleryPage = {
  eyebrow: 'GALLERY',
  title: 'Moments from School Life',
  description:
    'A look at the facilities, learning, faith, and activities that make up life at C.S Noël Nyundo.',
  imagesPendingNotice:
    'Official school photographs have been added. Browse the categories below to explore our campus and community.',
  emptyStateTitle: 'No photos in this category yet',
  emptyStateDescription:
    'Approved photographs for this category will be added once available.',
}
