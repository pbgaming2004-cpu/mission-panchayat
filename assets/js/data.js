export const categories = [
  { id: 'live', name: 'Live Classes PDF', description: 'Structured notes from live sessions', icon: 'radio', tone: 'violet' },
  { id: 'youtube', name: 'YouTube Classes PDF', description: 'Companion notes for video lessons', icon: 'play-circle', tone: 'orange' },
  { id: 'ebooks', name: 'E-Books', description: 'Essential books and reference guides', icon: 'library-big', tone: 'blue' },
  { id: 'others', name: 'Others', description: 'Practice sets, maps, and quick revision', icon: 'folder-open', tone: 'green' }
];

export const liveSubjects = [
  { id: 'static-gk', name: 'Static GK', icon: 'landmark', materialCount: 24, status: '✓ Complete', statusType: 'complete' },
  { id: 'rural-development', name: 'Rural Development', icon: 'sprout', materialCount: 7, status: '✓ Complete', statusType: 'complete' },
  { id: 'bengali', name: 'Bengali', icon: 'languages', materialCount: 16, status: '✓ Complete', statusType: 'complete' },
  { id: 'english', name: 'English', icon: 'book-open-text', materialCount: 0, status: '⏳ In Progress', statusType: 'progress' },
  { id: 'maths', name: 'Maths', icon: 'calculator', materialCount: 0, status: '⏳ In Progress', statusType: 'progress' },
  { id: 'current-affairs', name: 'Current Affairs', icon: 'newspaper', materialCount: 51, status: '⏳ In Progress', statusType: 'progress' },
  { id: 'geography', name: 'Geography', icon: 'map', materialCount: 0, status: '⏳ In Progress', statusType: 'progress' },
  { id: 'reasoning', name: 'Reasoning', icon: 'brain', materialCount: 14, status: '✓ Complete', statusType: 'complete' }
];

const staticGkDocuments = [
  { id: 'static-gk-class-01', title: 'Orientation Class', subject: 'Static GK', subjectId: 'static-gk', classNo: 1, description: 'Static GK orientation class material.', category: 'live', date: '21 Jul 2026', size: '2.6 MB', tags: ['static gk', 'orientation'], url: 'assets/pdfs/static-gk/class-01-orientation-class.pdf' },
  { id: 'static-gk-class-02', title: 'Art and Culture', subject: 'Static GK', subjectId: 'static-gk', classNo: 2, description: 'Static GK notes on art and culture.', category: 'live', date: '21 Jul 2026', size: '6.4 MB', tags: ['static gk', 'art', 'culture'], url: 'assets/pdfs/static-gk/class-02-art-and-culture.pdf' },
  { id: 'static-gk-class-03', title: 'Awards', subject: 'Static GK', subjectId: 'static-gk', classNo: 3, description: 'Static GK notes on important awards.', category: 'live', date: '21 Jul 2026', size: '7.3 MB', tags: ['static gk', 'awards'], url: 'assets/pdfs/static-gk/class-03-award.pdf' },
  { id: 'static-gk-class-04', title: 'International Organisations', subject: 'Static GK', subjectId: 'static-gk', classNo: 4, description: 'Static GK notes on international organisations.', category: 'live', date: '21 Jul 2026', size: '1.3 MB', tags: ['static gk', 'international organisations'], url: 'assets/pdfs/static-gk/class-04-international-organisations.pdf' },
  { id: 'static-gk-class-05', title: 'Books and Authors', subject: 'Static GK', subjectId: 'static-gk', classNo: 5, description: 'Static GK notes on books and authors.', category: 'live', date: '21 Jul 2026', size: '4.9 MB', tags: ['static gk', 'books', 'authors'], url: 'assets/pdfs/static-gk/class-05-books-and-authors.pdf' },
  { id: 'static-gk-class-06', title: 'National Highways', subject: 'Static GK', subjectId: 'static-gk', classNo: 6, description: 'Static GK notes on national highways.', category: 'live', date: '21 Jul 2026', size: '2.9 MB', tags: ['static gk', 'national highways'], url: 'assets/pdfs/static-gk/class-06-national-highways.pdf' },
  { id: 'static-gk-class-07', title: 'Largest, Biggest and Longest', subject: 'Static GK', subjectId: 'static-gk', classNo: 7, description: 'Static GK notes on important superlatives.', category: 'live', date: '21 Jul 2026', size: '3.9 MB', tags: ['static gk', 'largest', 'biggest', 'longest'], url: 'assets/pdfs/static-gk/class-07-largest-biggest-longest.pdf' },
  { id: 'static-gk-class-08', title: 'First in India and the World', subject: 'Static GK', subjectId: 'static-gk', classNo: 8, description: 'Static GK notes on important firsts.', category: 'live', date: '21 Jul 2026', size: '2.6 MB', tags: ['static gk', 'first in india', 'world'], url: 'assets/pdfs/static-gk/class-08-first-in-india-&-world.pdf' },
  { id: 'static-gk-class-09', title: 'Protected Areas I', subject: 'Static GK', subjectId: 'static-gk', classNo: 9, description: 'Static GK notes on protected areas.', category: 'live', date: '21 Jul 2026', size: '2.6 MB', tags: ['static gk', 'protected areas'], url: 'assets/pdfs/static-gk/class-09-protected-areas.pdf' },
  { id: 'static-gk-class-10', title: 'Protected Areas II', subject: 'Static GK', subjectId: 'static-gk', classNo: 10, description: 'Static GK notes on protected areas.', category: 'live', date: '21 Jul 2026', size: '3.4 MB', tags: ['static gk', 'protected areas'], url: 'assets/pdfs/static-gk/class-10-protected-areas.pdf' },
  { id: 'static-gk-class-11', title: 'Sports', subject: 'Static GK', subjectId: 'static-gk', classNo: 11, description: 'Static GK notes on sports.', category: 'live', date: '21 Jul 2026', size: '3.9 MB', tags: ['static gk', 'sports'], url: 'assets/pdfs/static-gk/class-11-sports.pdf' },
  { id: 'static-gk-class-12', title: 'Sports Tournaments, Terminology, Cups and Trophies', subject: 'Static GK', subjectId: 'static-gk', classNo: 12, description: 'Static GK notes on sports tournaments and terminology.', category: 'live', date: '21 Jul 2026', size: '8.4 MB', tags: ['static gk', 'sports', 'tournaments', 'trophies'], url: 'assets/pdfs/static-gk/class-12-sports-tournaments-terminology-cups-&-trophies.pdf' },
  { id: 'static-gk-class-13', title: 'Oceans, Lakes, Deserts, Mountains and Volcanoes', subject: 'Static GK', subjectId: 'static-gk', classNo: 13, description: 'Static GK notes on world and Indian physical features.', category: 'live', date: '21 Jul 2026', size: '2.2 MB', tags: ['static gk', 'oceans', 'lakes', 'mountains'], url: 'assets/pdfs/static-gk/class-13-oceans-lakes-deserts-mountains-volcanoes-of-the-world-and-india.pdf' },
  { id: 'static-gk-class-14', title: 'Important Days and GI Tags', subject: 'Static GK', subjectId: 'static-gk', classNo: 14, description: 'Static GK notes on important days and GI tags.', category: 'live', date: '21 Jul 2026', size: '3.8 MB', tags: ['static gk', 'important days', 'gi tags'], url: 'assets/pdfs/static-gk/class-14-important-days-and-gi-tags.pdf' },
  { id: 'static-gk-class-15', title: 'Country, Capital, Language and Currency', subject: 'Static GK', subjectId: 'static-gk', classNo: 15, description: 'Static GK notes on countries and capitals.', category: 'live', date: '21 Jul 2026', size: '5.2 MB', tags: ['static gk', 'countries', 'capitals', 'currency'], url: 'assets/pdfs/static-gk/class-15-country-capital-language-currency.pdf' },
  { id: 'static-gk-class-16', title: 'Schemes', subject: 'Static GK', subjectId: 'static-gk', classNo: 16, description: 'Static GK notes on important schemes.', category: 'live', date: '21 Jul 2026', size: '6.5 MB', tags: ['static gk', 'schemes'], url: 'assets/pdfs/static-gk/class-16-schemes.pdf' },
  { id: 'static-gk-class-17', title: 'Miscellaneous I', subject: 'Static GK', subjectId: 'static-gk', classNo: 17, description: 'Static GK miscellaneous revision material.', category: 'live', date: '21 Jul 2026', size: '4.3 MB', tags: ['static gk', 'miscellaneous'], url: 'assets/pdfs/static-gk/class-17-miscellaneous.pdf' },
  { id: 'static-gk-class-18', title: 'Miscellaneous II', subject: 'Static GK', subjectId: 'static-gk', classNo: 18, description: 'Static GK miscellaneous revision material.', category: 'live', date: '21 Jul 2026', size: '9.9 MB', tags: ['static gk', 'miscellaneous'], url: 'assets/pdfs/static-gk/class-18-miscellaneous.pdf.pdf' },
  { id: 'static-gk-class-19', title: 'Miscellaneous III', subject: 'Static GK', subjectId: 'static-gk', classNo: 19, description: 'Static GK miscellaneous revision material.', category: 'live', date: '21 Jul 2026', size: '2.3 MB', tags: ['static gk', 'miscellaneous'], url: 'assets/pdfs/static-gk/class-19-miscellaneous.pdf' },
  { id: 'static-gk-class-20', title: 'DPP I', subject: 'Static GK', subjectId: 'static-gk', classNo: 20, description: 'Static GK daily practice problem set.', category: 'live', date: '21 Jul 2026', size: '3.8 MB', tags: ['static gk', 'dpp', 'practice'], url: 'assets/pdfs/static-gk/class-20-dpp.pdf' },
  { id: 'static-gk-class-21', title: 'DPP II', subject: 'Static GK', subjectId: 'static-gk', classNo: 21, description: 'Static GK daily practice problem set.', category: 'live', date: '21 Jul 2026', size: '3.6 MB', tags: ['static gk', 'dpp', 'practice'], url: 'assets/pdfs/static-gk/class-21-dpp.pdf' },
  { id: 'static-gk-class-22', title: 'DPP III', subject: 'Static GK', subjectId: 'static-gk', classNo: 22, description: 'Static GK daily practice problem set.', category: 'live', date: '21 Jul 2026', size: '1.3 MB', tags: ['static gk', 'dpp', 'practice'], url: 'assets/pdfs/static-gk/class-22-dpp.pdf' },
  { id: 'static-gk-class-23', title: 'DPP IV', subject: 'Static GK', subjectId: 'static-gk', classNo: 23, description: 'Static GK daily practice problem set.', category: 'live', date: '21 Jul 2026', size: '4.2 MB', tags: ['static gk', 'dpp', 'practice'], url: 'assets/pdfs/static-gk/class-23-dpp.pdf' },
  { id: 'static-gk-class-24', title: 'DPP V', subject: 'Static GK', subjectId: 'static-gk', classNo: 24, description: 'Static GK daily practice problem set.', category: 'live', date: '21 Jul 2026', size: '1.8 MB', tags: ['static gk', 'dpp', 'practice'], url: 'assets/pdfs/static-gk/class-24-dpp.pdf' }
];

const uploadedSubjectDocuments = [
  { name: 'Rural Development', id: 'rural-development', dppClasses: [7], sizes: '3.1,2.8,2.9,3.2,2.6,1.4,1.2' },
  { name: 'Bengali', id: 'bengali', dppClasses: [15, 16], sizes: '1.1,1.1,1.1,1.4,1.4,0.2,0.1,0.2,0.8,0.8,0.9,0.9,0.9,0.9,3.0,3.0' },
  { name: 'Current Affairs', id: 'current-affairs', dppClasses: [], sizes: '5.0,3.0,5.0,7.3,0.2,6.2,0.6,6.0,3.6,2.7,0.5,0.6,0.5,2.2,1.7,5.4,3.5,7.4,7.4,0.5,1.7,4.5,7.3,4.3,1.7,4.3,4.7,5.9,6.3,10.3,6.3,10.3,3.2,8.7,5.8,5.8,0.7,2.6,0.7,0.7,1.0,1.0,1.2,1.0,2.7,1.1,3.1,3.1,1.2,1.5,0.9' },
  { name: 'Reasoning', id: 'reasoning', dppClasses: [11, 12, 13, 14], sizes: '4.7,2.9,2.1,14.8,4.8,4.6,4.4,3.3,4.2,1.2,0.7,1.1,0.4,1.7' }
].flatMap(({ name, id, dppClasses, sizes }) => sizes.split(',').map((size, index) => {
  const classNo = index + 1;
  const isDpp = dppClasses.includes(classNo);
  const fileName = `class-${String(classNo).padStart(2, '0')}${isDpp ? '-dpp' : ''}.pdf`;
  return {
    id: `${id}-class-${String(classNo).padStart(2, '0')}`,
    title: `${name} — ${isDpp ? 'DPP ' : 'Class '}${String(classNo).padStart(2, '0')}`,
    subject: name,
    subjectId: id,
    classNo,
    description: `${name} ${isDpp ? 'daily practice problem set' : 'class material'}.`,
    category: 'live',
    date: '21 Jul 2026',
    size: `${Number(size)} MB`,
    tags: [name.toLowerCase(), isDpp ? 'dpp' : `class ${classNo}`],
    url: `assets/pdfs/${id}/${fileName}`
  };
}));

// Replace `url` values with your Cloudflare R2, Google Drive direct, or other hosted PDF URLs.
export const documents = [
  ...staticGkDocuments,
  ...uploadedSubjectDocuments
];
