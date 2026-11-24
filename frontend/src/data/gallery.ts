// Gallery page content data.
//
// Populated with all available school photographs organized by category.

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
  // Campus & Facilities
  {
    id: 'campus-main',
    src: '/images/gallery/campus_main.jpg',
    alt: 'Main school building at C.S. Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'campus-library',
    src: '/images/gallery/library.jpg',
    alt: 'School library at C.S. Noël Nyundo',
    category: 'campus',
  },
  {
    id: 'campus-gatefront',
    src: '/images/gallery/school_gatefront.jpg',
    alt: 'School gate and main entrance',
    category: 'campus',
  },
  {
    id: 'campus-area-flags',
    src: '/images/gallery/school_area_with_flags.jpg',
    alt: 'School grounds with flags',
    category: 'campus',
  },
  {
    id: 'campus-vegetable-farms',
    src: '/images/gallery/school_vegetable_farms.jpg',
    alt: 'School vegetable farms',
    category: 'campus',
  },
  {
    id: 'campus-buses',
    src: '/images/gallery/school_buses.jpg',
    alt: 'School buses',
    category: 'campus',
  },
  {
    id: 'campus-indoors',
    src: '/images/gallery/school_indoors.jpg',
    alt: 'School interior hallway',
    category: 'campus',
  },
  {
    id: 'campus-indoors-2',
    src: '/images/gallery/school_indoors2.jpg',
    alt: 'School interior corridor',
    category: 'campus',
  },
  {
    id: 'campus-indoors-4',
    src: '/images/gallery/school_indoors4.jpg',
    alt: 'School interior common area',
    category: 'campus',
  },
  {
    id: 'campus-classes-sanctuary',
    src: '/images/gallery/classes_sanctuary.jpg',
    alt: 'Classes in sanctuary area',
    category: 'campus',
  },
  {
    id: 'campus-classes3',
    src: '/images/gallery/classes3.jpg',
    alt: 'Classroom 3',
    category: 'campus',
  },
  {
    id: 'campus-classes1',
    src: '/images/gallery/classes1.jpg',
    alt: 'Classroom 1',
    category: 'campus',
  },
  {
    id: 'campus-classes2',
    src: '/images/gallery/classes2.jpg',
    alt: 'Classroom 2',
    category: 'campus',
  },
  {
    id: 'campus-leadership',
    src: '/images/gallery/school_leadership.jpg',
    alt: 'School leadership area',
    category: 'campus',
  },

  // Academic Life
  {
    id: 'academics-classroom-3',
    src: '/images/gallery/academics_classroom_3.jpg',
    alt: 'Students in a classroom at C.S. Noël Nyundo',
    category: 'academics',
  },
  {
    id: 'academics-classroom-2',
    src: '/images/gallery/academics_classroom_2.jpg',
    alt: 'Students learning in a modern classroom',
    category: 'academics',
  },
  {
    id: 'academics-students-classrooms',
    src: '/images/academics/hero_image.jpg',
    alt: 'Students in classrooms',
    category: 'academics',
  },
  {
    id: 'academics-teacher-library',
    src: '/images/school/library.jpg',
    alt: 'Teacher in library with students',
    category: 'academics',
  },
  {
    id: 'academics-classes3',
    src: '/images/gallery/classes3_2.jpg',
    alt: 'Classroom learning environment',
    category: 'academics',
  },

  // Faith & Spiritual Life
  {
    id: 'faith-catholic-mass',
    src: '/images/gallery/catholic_mass.jpg',
    alt: 'Catholic mass at C.S. Noël Nyundo',
    category: 'faith',
  },
  {
    id: 'faith-sacraments-day',
    src: '/images/gallery/sacraments_day.jpg',
    alt: 'Sacraments day celebration',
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
    id: 'faith-prayer-3',
    src: '/images/gallery/faith_prayer_3.jpg',
    alt: 'Catholic faith formation in the classroom',
    category: 'faith',
  },
  {
    id: 'faith-prayer-2',
    src: '/images/gallery/faith_prayer_2.jpg',
    alt: 'Morning prayer at C.S. Noël Nyundo School',
    category: 'faith',
  },
  {
    id: 'faith-prayer',
    src: '/images/gallery/faith_prayer.jpg',
    alt: 'Morning prayer at C.S. Noël Nyundo School',
    category: 'faith',
  },

  // Sports & Athletics
  {
    id: 'sports-playground-football',
    src: '/images/gallery/playground_football.jpg',
    alt: 'Football playground at C.S. Noël Nyundo',
    category: 'sports',
  },
  {
    id: 'sports-play-area',
    src: '/images/gallery/play_area.jpg',
    alt: 'Play area for younger children',
    category: 'sports',
  },
  {
    id: 'sports-basketball',
    src: '/images/gallery/basketball_field.jpg',
    alt: 'Basketball court at C.S. Noël Nyundo',
    category: 'sports',
  },
  {
    id: 'sports-basketball-2',
    src: '/images/gallery/basketball_field2.jpg',
    alt: 'Basketball court view 2',
    category: 'sports',
  },
  {
    id: 'sports-students-playground',
    src: '/images/gallery/students_in_playground.jpg',
    alt: 'Students in the playground',
    category: 'sports',
  },
  {
    id: 'sports-kids-play-area',
    src: '/images/gallery/kids_play_area.jpg',
    alt: 'Kids in play area',
    category: 'sports',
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
    id: 'sports-athletics-2',
    src: '/images/gallery/sports_athletics_2.jpg',
    alt: 'Athletics and physical education on the school field',
    category: 'sports',
  },
  {
    id: 'sports-athletics',
    src: '/images/gallery/sports_athletics.jpg',
    alt: 'Athletics and physical education on the school field',
    category: 'sports',
  },
  {
    id: 'sports-cricket',
    src: '/images/gallery/traditional_troop.jpg',
    alt: 'Kids in cricket / traditional troop activity',
    category: 'sports',
  },

  // Arts & Music
  {
    id: 'arts-nursery-creative',
    src: '/images/gallery/nursery_school_creative_area.jpg',
    alt: 'Nursery school creative area',
    category: 'arts',
  },
  {
    id: 'arts-nursery-graduation',
    src: '/images/gallery/nursery_graduation.jpg',
    alt: 'Nursery school graduation',
    category: 'arts',
  },
  {
    id: 'arts-music-3',
    src: '/images/gallery/arts_music_3.jpg',
    alt: 'Nursery children in creative arts area',
    category: 'arts',
  },
  {
    id: 'arts-music-2',
    src: '/images/gallery/arts_music_2.jpg',
    alt: 'Music and performing arts at school',
    category: 'arts',
  },
  {
    id: 'arts-music',
    src: '/images/gallery/arts_music.jpg',
    alt: 'Music and performing arts at school',
    category: 'arts',
  },

  // School Community
  {
    id: 'community-graduation',
    src: '/images/gallery/school_graduation.jpg',
    alt: 'School graduation ceremony',
    category: 'community',
  },
  {
    id: 'community-graduation-2',
    src: '/images/gallery/graduation2.jpg',
    alt: 'School graduation ceremony view 2',
    category: 'community',
  },
  {
    id: 'community-graduation-3',
    src: '/images/gallery/graduation3.jpg',
    alt: 'School graduation ceremony view 3',
    category: 'community',
  },
  {
    id: 'community-graduation-teachers',
    src: '/images/gallery/graduation_with_teachers.jpg',
    alt: 'Graduation with teachers',
    category: 'community',
  },
  {
    id: 'community-graduation-parents',
    src: '/images/gallery/graduation_with_parents.jpg',
    alt: 'Graduation with parents',
    category: 'community',
  },
  {
    id: 'community-graduation-eating',
    src: '/images/gallery/graduation_eating.jpg',
    alt: 'Graduation celebration meal',
    category: 'community',
  },
  {
    id: 'community-graduation-lake-kivu',
    src: '/images/gallery/graduation_lake_kivu.jpg',
    alt: 'Graduation on Lake Kivu',
    category: 'community',
  },
  {
    id: 'community-graduation-headmistress',
    src: '/images/gallery/graduation_headmistress.jpg',
    alt: 'Graduation with headmistress',
    category: 'community',
  },
  {
    id: 'community-public-speaking',
    src: '/images/gallery/public_speaking_graduation.jpg',
    alt: 'Public speaking at graduation',
    category: 'community',
  },
  {
    id: 'community-public-speaking-2',
    src: '/images/gallery/public_speaking2_graduation.jpg',
    alt: 'Public speaking at graduation view 2',
    category: 'community',
  },
  {
    id: 'community-confident-speaker',
    src: '/images/gallery/confident_student_speaker.jpg',
    alt: 'Confident student speaker',
    category: 'community',
  },
  {
    id: 'community-nursery-breakfast',
    src: '/images/gallery/nursery_breakfast.jpg',
    alt: 'Nursery kids breakfast',
    category: 'community',
  },
  {
    id: 'community-community-assembly-3',
    src: '/images/gallery/community_assembly_3.jpg',
    alt: 'Nursery children sharing breakfast together',
    category: 'community',
  },
  {
    id: 'community-community-assembly-2',
    src: '/images/gallery/community_assembly_2.jpg',
    alt: 'School community gathered together',
    category: 'community',
  },
  {
    id: 'community-community-assembly',
    src: '/images/gallery/community_assembly.jpg',
    alt: 'School community gathered together',
    category: 'community',
  },
  {
    id: 'community-community-debate-3',
    src: '/images/gallery/community_debate_3.jpg',
    alt: 'Student confidently speaking at graduation',
    category: 'community',
  },
  {
    id: 'community-community-debate-4',
    src: '/images/gallery/community_debate_4.jpg',
    alt: 'Public speaking during graduation ceremony',
    category: 'community',
  },
  {
    id: 'community-community-debate-2',
    src: '/images/gallery/community_debate_2.jpg',
    alt: 'Debate and leadership activity',
    category: 'community',
  },
  {
    id: 'community-community-debate',
    src: '/images/gallery/community_debate.jpg',
    alt: 'Debate and leadership activity',
    category: 'community',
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