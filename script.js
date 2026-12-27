// Small, dependency-free interactions for the portfolio.

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('is-open');
    });
  });
}

// Project filters update both the visible cards and the active button state.
const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('.project-card[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach((card) => {
      const shouldShow = selectedFilter === 'all' || card.dataset.category === selectedFilter;
      card.classList.toggle('is-hidden', !shouldShow);
    });
  });
});

// Each project opens an on-page detail view. Repository links are only attached
// where a matching public repository could be confirmed.
const githubProfile = 'https://github.com/goelnitya07';
const projectDetails = {
  research: {
    index: 'SELECTED WORK / 01',
    category: 'AI / NATURAL LANGUAGE PROCESSING',
    title: 'Research Paper Assistant',
    summary: 'A question-answering tool for exploring research papers without having to search through every page manually.',
    overview: 'The project turns uploaded research PDFs into a searchable knowledge source. The documented workflow extracts text, breaks it into semantic chunks, creates embeddings, stores them in a FAISS vector index, retrieves relevant passages and uses a language model to generate context-aware answers.',
    points: [
      'Upload research papers in PDF format and extract their text.',
      'Create semantic chunks and embeddings for retrieval.',
      'Use FAISS to find relevant passages before answering a question.',
      'The repository README documents a local Qwen3 + Ollama answering pipeline.'
    ],
    tags: ['Python', 'Streamlit', 'RAG', 'FAISS', 'Ollama', 'Qwen3', 'PyPDF'],
    status: 'PUBLIC REPOSITORY · README & SOURCE',
    repo: 'https://github.com/goelnitya07/Research-Paper-Assistant',
    repoLabel: 'View source on GitHub'
  },
  jharkhand: {
    index: 'SELECTED WORK / 02',
    category: 'WEB / SMART INDIA HACKATHON',
    title: 'Discover Jharkhand',
    summary: 'A travel website prototype shaped around helping people discover the places and experiences of Jharkhand.',
    overview: 'A web prototype developed during the Smart India Hackathon. The idea was to present Jharkhand as a travel destination through a visitor-facing digital experience. This portfolio entry describes the prototype rather than claiming it is a deployed travel product.',
    points: [
      'Explore a destination-focused web experience.',
      'Organise regional places and visitor information into a clear journey.',
      'Developed as a prototype for the Smart India Hackathon.'
    ],
    tags: ['HTML / CSS / JavaScript', 'Web Prototype', 'Travel'],
    status: 'PROTOTYPE · CREATED FOR SIH',
    repo: null
  },
  lumilamps: {
    index: 'SELECTED WORK / 03',
    category: 'IoT / AUTOMATION',
    title: 'LumiLamps',
    summary: 'An IoT smart street-lighting prototype that received second place at SIT’s Internal Ideation Summit.',
    overview: 'LumiLamps explores how connected sensing and automation can make street lighting more responsive. The prototype was developed during the Internal Ideation Summit organised by CodeX at Symbiosis Institute of Technology.',
    points: [
      'Smart street-lighting concept built around automation.',
      'Presented at the SIT Internal Ideation Summit.',
      'Secured second place at the event.'
    ],
    tags: ['IoT', 'Automation', 'Prototype'],
    status: 'PROTOTYPE · 2ND PLACE',
    repo: null
  },
  meshalert: {
    index: 'SELECTED WORK / 04',
    category: 'SECURE SYSTEMS / IN DEVELOPMENT',
    title: 'MeshAlert',
    summary: 'An in-progress secure offline messaging system exploring communication when mobile networks are unavailable.',
    overview: 'MeshAlert is being developed as a combination of mobile software and IoT hardware. The goal is to support encrypted text communication without depending on ordinary mobile-network availability.',
    points: [
      'Explore communication beyond conventional mobile connectivity.',
      'Combine mobile software with IoT hardware.',
      'Focus on encrypted text messaging and resilience.'
    ],
    tags: ['Secure Messaging', 'IoT', 'Mobile Systems'],
    status: 'CURRENTLY IN DEVELOPMENT',
    repo: null
  },
  vision: {
    index: 'SELECTED WORK / 05',
    category: 'COMPUTER VISION',
    title: 'Vision Experiments',
    summary: 'A set of hands-on OpenCV experiments, including Air Canvas and real-time object-colour detection.',
    overview: 'A collection of computer-vision explorations built to understand how camera input can be interpreted and used for interactive applications. The work includes an Air Canvas experiment, object-colour detection and other real-time OpenCV applications.',
    points: [
      'Air Canvas: experiment with drawing through visual input.',
      'Object-colour detection using live camera frames.',
      'Additional real-time computer-vision experiments.'
    ],
    tags: ['Python', 'OpenCV', 'Computer Vision', 'Real-time Processing'],
    status: 'PROJECT COLLECTION',
    repo: null
  },
  'image-caption': {
    index: 'SELECTED WORK / 06',
    category: 'COMPUTER VISION / GENERATIVE AI',
    title: 'Image Caption Generator',
    summary: 'An image-to-text app that creates captions in six different styles, from straightforward descriptions to playful or professional copy.',
    overview: 'The application accepts an image and generates a caption with a ViT-GPT2 image-captioning model. The README also documents an Ollama + Qwen3 layer for producing style variations, with a Streamlit interface and a local, offline-oriented workflow.',
    points: [
      'Upload JPG, JPEG or PNG images.',
      'Generate an initial description with ViT-GPT2.',
      'Create Normal, Detailed, Funny, Instagram, Story and Professional caption styles.',
      'Use a Streamlit interface with local model inference.'
    ],
    tags: ['Python', 'Streamlit', 'Hugging Face', 'ViT-GPT2', 'Ollama', 'Qwen3'],
    status: 'PUBLIC REPOSITORY · README & SOURCE',
    repo: 'https://github.com/goelnitya07/Image-Caption-Generator',
    repoLabel: 'View source on GitHub'
  },
  'fake-news': {
    index: 'SELECTED WORK / 07',
    category: 'MACHINE LEARNING / EXPLAINABLE AI',
    title: 'Explainable AI Fake News Detector',
    summary: 'A text-classification application that labels news as real or fake and surfaces confidence, influential words and an AI-generated explanation.',
    overview: 'The repository documents a TF-IDF + Logistic Regression classifier with a Streamlit interface. Alongside its prediction, it displays confidence analysis and influential terms, while Qwen3 through Ollama generates a natural-language explanation of the result.',
    points: [
      'Classify a news article as REAL or FAKE.',
      'Show confidence scores and probability visualisations.',
      'Surface influential words to make the prediction easier to inspect.',
      'The README reports approximately 98% test accuracy; treat this as the project’s reported result.'
    ],
    tags: ['Python', 'NLP', 'TF-IDF', 'Logistic Regression', 'Scikit-learn', 'Streamlit', 'Ollama'],
    status: 'PUBLIC REPOSITORY · README & SOURCE',
    repo: 'https://github.com/goelnitya07/Explainable-AI-Fake-News-Detector',
    repoLabel: 'View source on GitHub'
  },
  airdesk: {
    index: 'SELECTED WORK / 08',
    category: '5G / AUGMENTED REALITY CONCEPT',
    title: 'AirDesk — a workspace beyond the screen',
    summary: 'A 5G-enabled AR wearable-workspace concept exploring portable virtual displays for multi-screen computing.',
    overview: 'AirDesk explores the idea of taking a multi-screen workspace beyond a traditional desk. The concept uses 5G-enabled, real-time virtual displays and was presented at the 5G Innovation Hackathon 2026.',
    points: [
      'Explore a portable, multi-screen computing experience.',
      'Use augmented reality as the display environment.',
      'Consider 5G-enabled real-time interaction as part of the concept.',
      'Presented at the 5G Innovation Hackathon 2026.'
    ],
    tags: ['Augmented Reality', '5G', 'Spatial UX', 'Concept Development'],
    status: 'CONCEPT · PRESENTED AT HACKATHON 2026',
    repo: null
  }
};

const projectDialog = document.querySelector('#project-dialog');
const dialogClose = document.querySelector('.dialog-close');
const dialogBack = document.querySelector('.dialog-back');
const dialogCategory = document.querySelector('#dialog-category');
const dialogIndex = document.querySelector('#dialog-index');
const dialogTitle = document.querySelector('#dialog-title');
const dialogSummary = document.querySelector('#dialog-summary');
const dialogOverview = document.querySelector('#dialog-overview');
const dialogPoints = document.querySelector('#dialog-points');
const dialogTags = document.querySelector('#dialog-tags');
const dialogStatus = document.querySelector('#dialog-status');
const dialogRepo = document.querySelector('#dialog-repo');
let lastOpenedCard = null;

function openProjectDetails(card) {
  if (!projectDialog || typeof projectDialog.showModal !== 'function') return;
  const project = projectDetails[card.dataset.project];
  if (!project) return;

  lastOpenedCard = card;
  dialogCategory.textContent = project.category;
  dialogIndex.textContent = project.index;
  dialogTitle.textContent = project.title;
  dialogSummary.textContent = project.summary;
  dialogOverview.textContent = project.overview;
  dialogStatus.textContent = project.status;
  dialogRepo.href = project.repo || githubProfile;
  dialogRepo.textContent = project.repoLabel || 'Explore my GitHub profile';
  dialogRepo.insertAdjacentHTML('beforeend', ' <span aria-hidden="true">↗</span>');

  dialogPoints.replaceChildren();
  project.points.forEach((point) => {
    const item = document.createElement('li');
    item.textContent = point;
    dialogPoints.append(item);
  });

  dialogTags.replaceChildren();
  project.tags.forEach((tag) => {
    const item = document.createElement('span');
    item.textContent = tag;
    dialogTags.append(item);
  });

  projectDialog.showModal();
}

projectCards.forEach((card) => {
  const projectContent = card.querySelector('.project-content');
  if (projectContent && !projectContent.querySelector('.project-open-hint')) {
    const hint = document.createElement('span');
    hint.className = 'project-open-hint';
    hint.textContent = 'OPEN PROJECT DETAILS';
    projectContent.append(hint);
  }

  card.addEventListener('click', () => openProjectDetails(card));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProjectDetails(card);
    }
  });
});

if (projectDialog) {
  const closeProjectDialog = () => {
    if (projectDialog.open) projectDialog.close();
  };

  dialogClose?.addEventListener('click', closeProjectDialog);
  dialogBack?.addEventListener('click', closeProjectDialog);

  // Clicking the dimmed area closes the dialog; clicks inside the panel do not.
  projectDialog.addEventListener('click', (event) => {
    if (event.target === projectDialog) closeProjectDialog();
  });

  projectDialog.addEventListener('close', () => {
    lastOpenedCard?.focus({ preventScroll: true });
  });
}

// Reveal sections as they enter the viewport; keep everything visible if unsupported.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Keep the footer year current without needing to edit the page each January.
const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
