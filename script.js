/* ================================================================
   SCRIPT.JS — PORTFOLIO PROFESSIONNEL ABDELLAH EDDAMANI
   ================================================================
   Contient :
   - jQuery : animations, interactions, validation
   - React : composants modernes et réutilisables
   - Animations : scroll, apparition, micro-interactions
   ================================================================ */

/* ======================== INITIALISATION ======================== */
$(document).ready(function () {
  console.log('Portfolio loaded successfully');

  /* Masquer le loader après chargement */
  setTimeout(() => {
    const loader = $('#page-loader');
    loader.addClass('hidden');
    setTimeout(() => {
      loader.hide();
    }, 500);
  }, 500);

  /* ======================== NAVBAR STICKY ======================== */
  const navbar = $('#header');
  const navLinks = $('.nav-link');
  let currentSection = 'home';

  /* Navigation active au scroll */
  $(window).on('scroll', function () {
    const scrollPos = $(window).scrollTop();
    let activeSection = 'home';

    /* Vérifier quelle section est en vue */
    $('section').each(function () {
      const sectionTop = $(this).offset().top - 200;
      const sectionBottom = sectionTop + $(this).outerHeight();

      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        activeSection = $(this).attr('id');
      }
    });

    /* Mettre à jour la nav active */
    if (activeSection !== currentSection) {
      navLinks.removeClass('active');
      navLinks.filter(`[data-section="${activeSection}"]`).addClass('active');
      currentSection = activeSection;
    }

    /* Afficher/masquer scroll to top */
    const scrollToTopBtn = $('#scroll-to-top');
    if (scrollPos > 300) {
      scrollToTopBtn.addClass('show');
    } else {
      scrollToTopBtn.removeClass('show');
    }

    /* Effet sticky navbar */
    if (scrollPos > 50) {
      navbar.css({
        'box-shadow': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'border-bottom-color': 'rgba(229, 231, 235, 0.5)'
      });
    } else {
      navbar.css({
        'box-shadow': 'none',
        'border-bottom-color': 'var(--border-light)'
      });
    }
  });

  /* Smooth scroll navigation */
  navLinks.on('click', function (e) {
    e.preventDefault();
    const targetId = $(this).attr('href');
    const targetSection = $(targetId);

    if (targetSection.length) {
      $('html, body').animate(
        { scrollTop: targetSection.offset().top - 80 },
        700,
        'easeInOutQuad'
      );
    }
  });

  /* Scroll to top button */
  $('#scroll-to-top').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 1000, 'easeInOutQuad');
  });

  /* ======================== THEME DARK MODE ======================== */
  const themeToggle = $('#theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  /* Charger le thème sauvegardé */
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark' || (!localStorage.getItem('theme') && prefersDark.matches)) {
    document.body.classList.add('dark-mode');
    themeToggle.html('<i class="fas fa-sun"></i>');
  }

  themeToggle.on('click', function () {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    /* Animer l'icône */
    themeToggle.css('transform', 'rotate(180deg)');
    setTimeout(() => {
      themeToggle.css('transform', '');
      themeToggle.html(isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>');
    }, 150);
  });

  /* ======================== MOBILE MENU TOGGLE ======================== */
  const mobileMenuToggle = $('#mobile-menu-toggle');
  const navMenu = $('.nav-menu');

  mobileMenuToggle.on('click', function () {
    navMenu.slideToggle(300);
    mobileMenuToggle.toggleClass('active');
  });

  /* Fermer le menu mobile au clic sur un lien */
  navLinks.on('click', function () {
    navMenu.slideUp(300);
    mobileMenuToggle.removeClass('active');
  });

  /* ======================== ANIMATIONS SKILLS ======================== */
  function animateSkills() {
    const skillsSection = $('#skills');
    if (skillsSection.length === 0) return;

    const sectionTop = skillsSection.offset().top;
    const scrollTop = $(window).scrollTop();
    const windowHeight = $(window).height();

    if (scrollTop + windowHeight > sectionTop + 100) {
      $('.progress-fill').each(function () {
        if (!$(this).hasClass('animated')) {
          const level = $(this).data('level');
          $(this).addClass('animated');
          $(this).css('width', level + '%');
        }
      });

      $(window).off('scroll.skills');
    }
  }

  $(window).on('scroll.skills', animateSkills);
  animateSkills(); /* Vérifier au chargement */

  /* ======================== SCROLL REVEAL ANIMATIONS ======================== */
  function revealOnScroll() {
    const revealElements = [
      '.about-card',
      '.project-card',
      '.timeline-content',
      '.skill-card',
      '.social-link'
    ];

    revealElements.forEach(selector => {
      $(selector).each(function () {
        const elementTop = $(this).offset().top;
        const elementBottom = elementTop + $(this).outerHeight();
        const scrollTop = $(window).scrollTop();
        const windowHeight = $(window).height();

        if (scrollTop + windowHeight > elementTop + 50 && !$(this).hasClass('revealed')) {
          $(this).addClass('revealed');
          $(this).css({
            'opacity': '1',
            'transform': 'translateY(0)',
            'transition': 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
          });
        }
      });
    });
  }

  /* Style initial pour les éléments à révéler */
  $('.about-card, .project-card, .timeline-content, .skill-card, .social-link').css({
    'opacity': '0',
    'transform': 'translateY(20px)'
  });

  $(window).on('scroll.reveal', revealOnScroll);
  revealOnScroll(); /* Initial check */

  /* ======================== FORM VALIDATION & SUBMIT ======================== */
  const contactForm = $('#contact-form');

  if (contactForm.length) {
    contactForm.on('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      /* Réinitialiser les erreurs */
      $('.form-error').text('');
      $('.form-group input, .form-group textarea').removeClass('error');

      /* Validation Nom */
      const name = $.trim($('#form-name').val());
      if (name === '') {
        $('#error-name').text('Le nom est obligatoire.');
        $('#form-name').addClass('error');
        isValid = false;
      } else if (name.length < 2) {
        $('#error-name').text('Le nom doit contenir au moins 2 caractères.');
        $('#form-name').addClass('error');
        isValid = false;
      }

      /* Validation Email */
      const email = $.trim($('#form-email').val());
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email === '') {
        $('#error-email').text("L'email est obligatoire.");
        $('#form-email').addClass('error');
        isValid = false;
      } else if (!emailRegex.test(email)) {
        $('#error-email').text("L'adresse email n'est pas valide.");
        $('#form-email').addClass('error');
        isValid = false;
      }

      /* Validation Sujet */
      const subject = $.trim($('#form-subject').val());
      if (subject === '') {
        $('#error-subject').text('Le sujet est obligatoire.');
        $('#form-subject').addClass('error');
        isValid = false;
      } else if (subject.length < 3) {
        $('#error-subject').text('Le sujet doit contenir au moins 3 caractères.');
        $('#form-subject').addClass('error');
        isValid = false;
      }

      /* Validation Message */
      const message = $.trim($('#form-message').val());
      if (message === '') {
        $('#error-message').text('Le message est obligatoire.');
        $('#form-message').addClass('error');
        isValid = false;
      } else if (message.length < 10) {
        $('#error-message').text('Le message doit contenir au moins 10 caractères.');
        $('#form-message').addClass('error');
        isValid = false;
      } else if (message.length > 1000) {
        $('#error-message').text('Le message ne doit pas dépasser 1000 caractères.');
        $('#form-message').addClass('error');
        isValid = false;
      }

      /* Si valide, afficher le succès */
      if (isValid) {
        /* Animation de succès */
        const btn = contactForm.find('.form-submit-btn');
        const originalText = btn.html();
        btn.html('<i class="fas fa-check"></i> Message envoyé !').prop('disabled', true);

        /* Afficher le message de succès */
        contactForm.hide();
        $('#form-success').fadeIn(400);

        /* Réinitialiser après 5 secondes */
        setTimeout(() => {
          contactForm.reset();
          contactForm.show();
          $('#form-success').fadeOut(300);
          btn.html(originalText).prop('disabled', false);
        }, 5000);
      } else {
        /* Animer le shake au formulaire */
        contactForm.css('animation', 'shake 0.5s');
        setTimeout(() => {
          contactForm.css('animation', '');
        }, 500);
      }
    });

    /* Effacer les erreurs au focus */
    $('#contact-form input, #contact-form textarea').on('focus', function () {
      $(this).removeClass('error');
      const id = $(this).attr('id');
      const errorId = id.replace('form-', 'error-');
      $('#' + errorId).text('');
    });
  }

  /* ======================== EASING FUNCTION ======================== */
  if (typeof jQuery !== 'undefined' && !jQuery.easing.easeInOutQuad) {
    jQuery.easing.easeInOutQuad = function (x, t, b, c, d) {
      if ((t /= d / 2) < 1) return (c / 2) * t * t + b;
      return (-(c / 2)) * (--t * (t - 2) - 1) + b;
    };
  }

  /* Animation shake pour formulaire */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
      20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(style);
});

/* ================================================================
   COMPOSANTS REACT - SECTION PROJETS
   ================================================================ */

/* Données des projets */
const projectsData = [
  {
    id: 1,
    title: 'Gestionnaire de Tâches Interactif',
    description:
      'Application web progressive permettant de créer, modifier et supprimer des tâches. Sauvegarde automatique avec localStorage et interface intuitive.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
    links: {
      github: 'https://github.com/aeddamani4452-oss',
      demo: '#'
    },
    category: 'web'
  },
  {
    id: 2,
    title: 'Porfolio Personnel Interactif',
    description:
      'Site de présentation professionnel combinant HTML5 sémantique, CSS3 modern, jQuery pour les animations et React pour les composants dynamiques.',
    tags: ['HTML5', 'CSS3', 'jQuery', 'React'],
    links: {
      github: 'https://github.com/aeddamani4452-oss',
      demo: '#'
    },
    category: 'web'
  },
  {
    id: 3,
    title: 'Application Calcul Budgétaire',
    description:
      'Outil de gestion budgétaire avec graphiques interactifs. Permet de tracker les dépenses, établir des budgets et visualiser les données.',
    tags: ['JavaScript', 'React', 'Chart.js'],
    links: {
      github: 'https://github.com/aeddamani4452-oss',
      demo: '#'
    },
    category: 'web'
  },
  {
    id: 4,
    title: 'Quiz Interactif',
    description:
      'Plateforme de quiz avec système de points, timer et feedback instantanés. Design responsif et animations fluides pour une meilleure UX.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    links: {
      github: 'https://github.com/aeddamani4452-oss',
      demo: '#'
    },
    category: 'web'
  },
  {
    id: 5,
    title: 'Convertisseur d\'Unités',
    description:
      'Utilitaire de conversion pour longueurs, poids, températures et plus. Interface minimaliste avec calcul en temps réel et support du copier-coller.',
    tags: ['React', 'CSS3', 'JavaScript'],
    links: {
      github: 'https://github.com/aeddamani4452-oss',
      demo: '#'
    },
    category: 'web'
  }
];

/* ======================== COMPOSANT : TagBadge ======================== */
function TagBadge({ tag }) {
  return (
    <span className="project-tag" key={tag}>
      {tag}
    </span>
  );
}

/* ======================== COMPOSANT : ProjectCard ======================== */
function ProjectCard({ project }) {
  return (
    <div className="project-card" key={project.id}>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="project-tags">
        {project.tags.map((tag) => (
          <TagBadge key={tag} tag={tag} />
        ))}
      </div>

      <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem' }}>
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <i className="fab fa-github"></i>
          Code
        </a>
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <i className="fas fa-external-link-alt"></i>
          Démo
        </a>
      </div>
    </div>
  );
}

/* ======================== COMPOSANT : ProjectsList (Principal) ======================== */
function ProjectsList({ projects }) {
  const [activeFilter, setActiveFilter] = React.useState('all');

  const categories = [
    { value: 'all', label: 'Tous les projets' },
    { value: 'web', label: 'Web Development' }
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div>
      {/* Filtres */}
      <div className="projects-filters">
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`filter-btn ${activeFilter === cat.value ? 'active' : ''}`}
            onClick={() => setActiveFilter(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Compteur projets */}
      <p className="project-count">
        {filteredProjects.length} projet{filteredProjects.length > 1 ? 's' : ''} affiché
        {filteredProjects.length > 1 ? 's' : ''}
      </p>

      {/* Grille projets */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

/* ======================== MONTAGE REACT ======================== */
$(document).ready(function () {
  setTimeout(() => {
    const container = document.getElementById('react-projects-root');
    if (container && window.ReactDOM) {
      const root = ReactDOM.createRoot(container);
      root.render(<ProjectsList projects={projectsData} />);
    }
  }, 100);
});
