const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Obrir el menú' : 'Tancar el menú');
  mainNav?.classList.toggle('is-open', !isExpanded);
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Obrir el menú');
    mainNav.classList.remove('is-open');
  });
});

// Filtre senzill per categoria de projecte.
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    projectCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// Contingut de les fitxes emergents. Les dades són fictícies perquè la web és una demo.
const projectData = {
  casa: {
    category: 'PROJECTE 01 · RESIDENCIAL',
    title: 'Casa Llevant',
    image: 'assets/project-casa.svg',
    description: `Habitatge unifamiliar de línies horitzontals que s'organitza al voltant d'un pati protegit. Els grans plans de vidre connecten la zona de dia amb el jardí, mentre que els voladissos controlen l'entrada de llum i creen zones d'ombra.`,
    specs: ['180 m² CONSTRUÏTS', '2 PLANTES', 'MODEL 3D + RENDERS', 'BLENDER · TWINMOTION']
  },
  pavello: {
    category: 'PROJECTE 02 · EQUIPAMENT',
    title: 'Pavelló del Bosc',
    image: 'assets/project-pavello.svg',
    description: `Petit equipament de descans i interpretació del paisatge, resolt amb una estructura lleugera de fusta. La coberta plegada filtra la llum i emmarca les vistes, mentre que el paviment elevat minimitza el contacte amb el terreny.`,
    specs: ['95 m² CONSTRUÏTS', 'ESTRUCTURA DE FUSTA', 'MODEL 3D + RENDERS', 'SKETCHUP · BLENDER']
  }
};

const dialog = document.querySelector('.project-dialog');
const dialogImage = document.querySelector('#dialog-image');
const dialogCategory = document.querySelector('#dialog-category');
const dialogTitle = document.querySelector('#dialog-title');
const dialogDescription = document.querySelector('#dialog-description');
const dialogSpecs = document.querySelector('#dialog-specs');
const closeDialog = document.querySelector('.dialog-close');

function openProject(key) {
  const project = projectData[key];
  if (!project || !dialog) return;
  dialogImage.src = project.image;
  dialogImage.alt = `Model 3D del projecte ${project.title}`;
  dialogCategory.textContent = project.category;
  dialogTitle.textContent = project.title;
  dialogDescription.textContent = project.description;
  dialogSpecs.replaceChildren(...project.specs.map((spec) => {
    const tag = document.createElement('span');
    tag.textContent = spec;
    return tag;
  }));
  dialog.showModal();
  document.body.classList.add('dialog-open');
}

document.querySelectorAll('.project-open').forEach((button) => {
  button.addEventListener('click', () => openProject(button.dataset.project));
});

function closeProjectDialog() {
  dialog?.close();
  document.body.classList.remove('dialog-open');
}
closeDialog?.addEventListener('click', closeProjectDialog);
dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) closeProjectDialog();
});
dialog?.addEventListener('close', () => document.body.classList.remove('dialog-open'));
dialog?.querySelector('#dialog-contact')?.addEventListener('click', closeProjectDialog);

document.querySelector('#year').textContent = new Date().getFullYear();
