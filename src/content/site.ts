/**
 * Single source of truth for the site's words and links.
 * Photos are discovered automatically by `npm run photos` and can be
 * annotated with `photoNotes` below. Everything else lives here.
 */

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  highlights: string[];
  learned: string;
  url: string;
  featured?: boolean;
  note?: string;
};

export type SkillGroup = {
  title: string;
  caption: string;
  items: string[];
};

export const site = {
  name: 'Taha Mohamed',
  displayName: 'Taha',
  role: 'Computer Science student · AI & Data Science',
  location: 'Beni Suef, Egypt',
  university: 'Beni Suef University',
  github: 'https://github.com/Tahamohamed83e',
  linkedin: 'https://www.linkedin.com/in/taha-mohamed-eltahawy/',
  email: null as string | null,

  // Photo ids are the original filenames without extension. See `photoNotes`
  // at the bottom of this file. The portrait comes from `npm run portrait`.
  naturePhotoId: 'HXerU_5WsAAPbgy' as string | null,
  lensPhotoId: 'HXerU_6WQAACRH8' as string | null,
  heroPhotoIds: ['HXerU_6XQAAHz2e', 'HXerU_4XkAAV_Pz'],
  photoCategoryOrder: ['Green & Shadow', 'Warm Earth', 'Blue & Amber', 'Quiet Frames'],
  portrait: {
    src: '/portrait/taha.webp',
    alt: 'Portrait of Taha Mohamed',
  },

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Photography', href: '#photography' },
    { label: 'Beyond', href: '#beyond' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'A personal portfolio · Beni Suef',
    titleTop: 'Between code,',
    titleMiddle: 'soil, and',
    titleEmphasis: 'stories.',
    intro:
      "I'm Taha Mohamed, a Computer Science student exploring artificial intelligence and data science — with photography, the land, Spanish, and a good cup of coffee close by.",
    primaryCta: { label: 'Explore the work', href: '#work' },
    secondaryCta: { label: 'Through my lens', href: '#photography' },
  },

  about: {
    eyebrow: '01 — About me',
    title: 'The person behind the code.',
    paragraphs: [
      "I'm a Computer Science student at Beni Suef University. Most of my attention goes to artificial intelligence and data science: how machines learn from data, how we judge what they really learned, and how a small experiment can turn into understanding.",
      "I learn by building. That usually means a notebook, a dataset, a pipeline, and more questions than answers at the start. I like the honest part of the work — cleaning data, checking assumptions, and comparing models under fair conditions.",
      'Away from the screen, I stay close to farming and the land. It runs on a different clock: slower, seasonal, and patient. I think that perspective keeps me grounded. Photography does something similar — it makes me notice details I would otherwise walk past.',
      "I'm also learning Spanish, little by little. Not to be fluent overnight, but because every new word opens a small window onto another culture. And yes, there is usually coffee somewhere in the middle of all of it.",
    ],
    facts: [
      { label: 'Studying', value: 'Computer Science, Beni Suef University' },
      { label: 'Focus', value: 'Artificial intelligence · Data science' },
      { label: 'Also', value: 'Photography · Nature · Spanish · Coffee' },
    ],
  },

  skills: {
    eyebrow: '02 — Technical universe',
    title: 'What I work with.',
    intro:
      'A snapshot of the tools and ideas that show up in my public work — plus the areas I am actively studying.',
    groups: [
      {
        title: 'Programming',
        caption: 'Languages & scripting',
        items: ['Python', 'Jupyter Notebook', 'HTML', 'CSS', 'PowerShell', 'Batch scripting'],
      },
      {
        title: 'Data Science',
        caption: 'From raw data to a readable story',
        items: ['pandas', 'NumPy', 'SciPy', 'Matplotlib', 'Seaborn', 'Exploratory data analysis', 'Feature engineering'],
      },
      {
        title: 'Machine Learning',
        caption: 'Experiments with fair evaluation',
        items: [
          'scikit-learn',
          'Regression',
          'Classification',
          'Clustering',
          'Dimensionality reduction',
          'Cross-validation',
          'Grid search',
          'Model comparison',
        ],
      },
      {
        title: 'AI & Deep Learning',
        caption: 'Direction I am moving toward',
        items: ['Artificial intelligence', 'Deep learning fundamentals', 'Neural network concepts', 'Ongoing study'],
      },
      {
        title: 'Development Tools',
        caption: 'How the work is kept reproducible',
        items: ['Git & GitHub', 'Jupyter', 'scikit-learn Pipelines', 'joblib', 'OpenML & UCI datasets'],
      },
      {
        title: 'Currently Learning',
        caption: 'In progress, not mastered',
        items: ['Deep learning', 'ML documentation', 'Data storytelling', 'Spanish', 'Visual composition'],
      },
    ] satisfies SkillGroup[],
  },

  projects: {
    eyebrow: '03 — Selected work',
    title: 'Projects with a point of view.',
    intro:
      'Four pieces of public work I chose because each one shows a different way of thinking: building a learning system, testing a hypothesis, repairing something real, and practising until the picture is clear.',
    items: [
      {
        id: 'arabic-ml-learning-guide',
        number: '01',
        title: 'A machine learning guide in Arabic',
        category: 'Machine learning · Open source',
        year: '2026',
        summary:
          'A large, Arabic-first learning library where every algorithm is trained, evaluated, documented, and reproducible.',
        problem:
          'Arabic-speaking learners often meet machine learning through scattered snippets. The goal was a single, structured place where each idea is connected to real code, a real dataset, and a measured result.',
        solution:
          'I built 18 project folders across regression, classification, clustering, and dimensionality reduction, with shared modules for models, training, data loading, and metrics. A verification script checks the repository, and comparison notebooks evaluate algorithms under the same conditions.',
        technologies: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'UMAP', 'Jupyter'],
        highlights: [
          '18 algorithm projects, all trained and evaluated; 75 executed notebooks documented in the repository.',
          'Preprocessing lives inside scikit-learn Pipelines and is fitted after the split to avoid data leakage.',
          'GridSearchCV with KFold or StratifiedKFold; the test set is touched only after model selection.',
          'Arabic teaching notebooks, saved figures, metrics, summaries, and a repository verification script.',
        ],
        learned:
          'That reproducibility is a design choice. Small, deliberate grids and shared modules make experiments understandable — not just runnable.',
        url: 'https://github.com/Tahamohamed83e/arabic-ml-learning-guide',
        featured: true,
      },
      {
        id: 'netflix-data-science-project',
        number: '02',
        title: 'Netflix: a classification exercise',
        category: 'Data science · Classification',
        year: '2026',
        summary:
          'Cleaning, feature engineering, and comparing tree-based models on the Netflix titles dataset.',
        problem:
          'Can catalogue metadata tell a movie from a TV show? The interesting part was testing how the answer changes as the feature set changes.',
        solution:
          'I cleaned the dataset, engineered categorical features, used a stratified train/test split, and compared Decision Tree and Random Forest classifiers through a ColumnTransformer pipeline.',
        technologies: ['Python', 'pandas', 'scikit-learn', 'OneHotEncoder', 'Matplotlib', 'Seaborn'],
        highlights: [
          'OneHotEncoder(handle_unknown="ignore") inside a ColumnTransformer for categorical features.',
          'Stratified 80/20 split with a fixed random seed.',
          'Several feature sets compared side by side, with classification reports and confusion matrices.',
        ],
        learned:
          'Very high notebook scores are a prompt to inspect features, not a trophy. I keep those numbers as experiment outputs rather than real-world claims.',
        url: 'https://github.com/Tahamohamed83e/Netflix-Data-Science-Project',
      },
      {
        id: 'windows-bluetooth-pairing-fix',
        number: '03',
        title: 'A Bluetooth fix with a safety net',
        category: 'Systems · PowerShell',
        year: '2026',
        summary:
          'A diagnostic toolkit for Windows BTHUSB Event 16 pairing failures — with backups and rollback built in.',
        problem:
          'A Bluetooth device appears in the list but refuses to pair. The cause can be a service running under the wrong account and stale pairing keys — the kind of problem where careless fixes make things worse.',
        solution:
          'I wrote PowerShell scripts that identify the service logon configuration and pairing keys, export backups before changing anything, apply the fix, then verify and offer explicit rollback paths.',
        technologies: ['PowerShell', 'Batchfile', 'Windows services', 'Windows registry', 'WMI/CIM'],
        highlights: [
          'Backup-before-mutation: service logon values and registry keys are exported before edits.',
          'Dedicated rollback scripts for both service configuration and pairing data.',
          'Evidence captured with screenshots before, during, and after the repair.',
        ],
        learned:
          'A good fix is one you can undo. Defensive scripting matters as much as the diagnosis itself.',
        url: 'https://github.com/Tahamohamed83e/windows-bluetooth-pairing-fix',
      },
      {
        id: 'data-visualization-practice',
        number: '04',
        title: 'Data visualization practice',
        category: 'Practice · EDA',
        year: '2026',
        summary:
          'A small notebook series on reading the Titanic dataset with pandas, Seaborn, and Matplotlib.',
        problem:
          'Before modelling, I wanted to get better at simply looking at data carefully — structure, duplicates, and patterns.',
        solution:
          'I worked through the dataset in Jupyter, inspected columns and duplicated rows, and exported a set of charts as visual notes.',
        technologies: ['Python', 'pandas', 'Seaborn', 'Matplotlib', 'Jupyter'],
        highlights: ['Repeated practice with exported chart artifacts', 'Careful inspection before any modelling'],
        learned: 'Clear charts are arguments. They make the next question obvious.',
        url: 'https://github.com/Tahamohamed83e/Data-Visualization-Practice',
      },
    ] satisfies Project[],
  },

  photography: {
    eyebrow: '04 — Through my lens',
    title: 'The details I would otherwise miss.',
    intro:
      'Photography is how I slow down. I notice light, colour, and texture before I think about labels. These are my own photographs, grouped by the tones that connect them — green and shadow, warm earth, blue and amber, quiet frames.',
    note: 'My photographs · captions describe the visible tones · select an image to view it full-screen.',
  },

  beyond: {
    eyebrow: '05 — Beyond the screen',
    title: 'More than one way to grow.',
    intro:
      'Different parts of my life feed the same curiosity. The land teaches patience, Spanish opens a window, photography trains attention, and coffee makes the pauses longer.',
  },

  spanish: {
    eyebrow: 'Un poco de español',
    title: 'Learning out loud.',
    status: 'Learner — not fluent, and happy about that.',
    intro:
      "I'm learning Spanish slowly and deliberately. I like how one word can change the texture of a sentence, and how the language carries me somewhere new without leaving my desk.",
    sentence: 'Sigo aprendiendo español, poco a poco.',
    translation: 'I keep learning Spanish, little by little.',
    vocabulary: [
      { word: 'la tierra', meaning: 'the land / the soil' },
      { word: 'el campo', meaning: 'the field / the countryside' },
      { word: 'la luz', meaning: 'the light' },
      { word: 'una taza de café', meaning: 'a cup of coffee' },
      { word: 'seguir aprendiendo', meaning: 'to keep learning' },
    ],
  },

  exploring: {
    eyebrow: '06 — Currently exploring',
    title: 'On the desk right now.',
    items: [
      'Machine learning pipelines',
      'Deep learning foundations',
      'Data storytelling',
      'Arabic & English technical writing',
      'Spanish — poco a poco',
      'Photography and natural light',
      'Small, practical experiments',
    ],
  },

  coffee: {
    eyebrow: 'A small ritual',
    title: 'Una pausa para un café.',
    line: "Between one experiment and the next, there's usually a cup of coffee. It's where the ideas get room to breathe.",
  },

  contact: {
    eyebrow: '07 — Contact',
    title: 'Let’s keep the conversation going.',
    message:
      "If you're interested in AI and data, photography, nature, languages, or just a good conversation about code and coffee, I'd be glad to hear from you.",
  },

  /**
   * Add a caption, category, or featured flag to any photograph by its id
   * (the original filename without extension). Everything else is optional;
   * unlisted photos still appear in the gallery.
   */
  photoNotes: {
    'HXerU_6XQAAHz2e': {
      category: 'Warm Earth',
      caption: 'The only wide frame: charcoal, warm brown and a high density of detail.',
      featured: true,
    },
    'HXerU_4XkAAV_Pz': {
      category: 'Green & Shadow',
      caption: 'Green, blue and warm dark tones in one frame.',
      featured: true,
    },
    'HXerU_4W8AAkE_A': {
      category: 'Warm Earth',
      caption: 'Ochre and dark amber with a bright upper-right corner.',
      featured: true,
    },
    'HXerU_6WQAACRH8': {
      category: 'Blue & Amber',
      caption: 'Blue-grey above, amber below, with detail in the lower frame.',
      featured: true,
    },
    'HXerVAWWAAAF7h-': {
      category: 'Green & Shadow',
      caption: 'The greenest frame in the collection, fading into shadow.',
      featured: true,
    },
    'HXerU_6XwAExITv': {
      category: 'Blue & Amber',
      caption: 'Electric blue against dark, with a trace of green.',
    },
    'HXerU_9XUAAiSeV': {
      category: 'Blue & Amber',
      caption: 'Blue-grey, brown and dark — a cool-to-warm bridge.',
    },
    'HXep9QiW8AAiMAS': {
      category: 'Quiet Frames',
      caption: 'Muted olive and cream, with a bright band above.',
    },
    'HXerU_5WsAAPbgy': {
      category: 'Green & Shadow',
      caption: 'Soft sage and rose — the gentlest contrast here.',
    },
    'HXerU_6W0AAdI-P': {
      category: 'Green & Shadow',
      caption: 'A tall split: cool above, dark ochre below.',
    },
    'HXerU_9W8AA3Ga4': {
      category: 'Green & Shadow',
      caption: 'Deep green falling into charcoal.',
    },
    'HXerU__WAAA_8mg': {
      category: 'Warm Earth',
      caption: 'A warm amber field with almost no edges — pure colour.',
    },
    'HXerU_3XcAAW43n': {
      category: 'Warm Earth',
      caption: 'Warm brown held between black and grey.',
    },
    'HXerU_6WAAALgV7': {
      category: 'Quiet Frames',
      caption: 'A bright top band against an almost entirely black field.',
    },
    'HXerU_3WAAAOlxu': {
      category: 'Quiet Frames',
      caption: 'Square, near-monochrome, and deliberately spare.',
    },
    'HXerU__XQAAXCd0': {
      category: 'Quiet Frames',
      caption: 'Black above, warm light below — a quiet inversion.',
    },
    'HXerU_4XIAAsRKP': {
      category: 'Quiet Frames',
      caption: 'Near-black with a faint neutral structure.',
    },
    'HXerU_2X0AACTW6': {
      category: 'Quiet Frames',
      caption: 'A dim amber half-frame fading into black.',
    },
    'HXerU__WwAAOgkT': {
      category: 'Quiet Frames',
      caption: 'The darkest frame in the collection; almost all shadow.',
    },
    codenight: {
      category: 'Quiet Frames',
      caption: 'After-dark notes in near-black, with small points of light.',
    },
  } satisfies Record<string, { caption?: string; category?: string; featured?: boolean; alt?: string }>,
};
