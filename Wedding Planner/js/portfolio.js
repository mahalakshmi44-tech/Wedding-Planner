/**
 * Maya Kapoor - Luxury Weddings & Commercial Events
 * Portfolio Data, DOM Filter Engine & Accessible Modal Controller
 */

// Curated Project Showcase Data (Weddings & Commercial Events)
const eventProjects = [
  {
    id: "project-1",
    title: "Villa Balbiano Grand Nuptials",
    category: "wedding",
    categoryLabel: "Luxury Wedding",
    tags: ["Destination", "Amalfi & Como", "Heritage Estate"],
    client: "Claire & David Harrington",
    date: "June 2024",
    location: "Lake Como, Italy",
    guests: "220 Guests",
    budgetTier: "$380,000+",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    summary: "A breathtaking 3-day destination celebration set against the tranquil waters of Lake Como with botanical glass pavilions.",
    challenge: "Coordinating 220 international guests across five lakefront boutique villas while transforming a 16th-century historic garden without altering protected ground structures.",
    solution: "Engineered a custom floating glass structure over the lakeside terrace, complete with ambient chandeliers, imported Tuscan olive trees, and discreet acoustic baffles.",
    outcome: "Flawless execution across 72 hours, featured in Vogue Weddings and achieving a 100% guest satisfaction rating.",
    testimonial: "Maya made our Lake Como wedding feel like an effortless fairytale. Her calmness and precision were miraculous."
  },
  {
    id: "project-2",
    title: "Omnia Tech Global Summit & Gala",
    category: "commercial",
    categoryLabel: "Commercial Gala",
    tags: ["Brand Summit", "2,000 Attendees", "Keynote AV"],
    client: "Omnia Technologies Group",
    date: "October 2024",
    location: "San Francisco, CA",
    guests: "1,200 Attendees",
    budgetTier: "$1,250,000+",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80",
    summary: "A high-intensity commercial keynote reveal and 5-course black-tie executive gala with curved LED spatial architecture.",
    challenge: "Scaling from 400 to 1,200 attendees with only 8 weeks notice, requiring multi-zone AV routing, simultaneous interpretation in 6 languages, and high-security protocol.",
    solution: "Deployed a modular 360-degree LED stage rig with live spatial audio, automated RFID-enabled registration check-in, and tiered VIP dining wings.",
    outcome: "Generated 4.2 million live-stream views and received acclaim as Omnia's highest-rated annual stakeholder summit to date.",
    testimonial: "When our summit scaled overnight, Maya stepped in with military precision. Flawless audio, stagecraft, and catering."
  },
  {
    id: "project-3",
    title: "The Plaza Gilded Romance Wedding",
    category: "wedding",
    categoryLabel: "Luxury Wedding",
    tags: ["Manhattan", "Ballroom Grandeur", "Haute Florals"],
    client: "Sophia & Julian Sterling",
    date: "December 2024",
    location: "The Plaza Hotel, New York City",
    guests: "310 Guests",
    budgetTier: "$520,000+",
    image: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=900&q=80",
    summary: "Timeless Manhattan opulence featuring a 14-foot cascading white orchid ceiling and bespoke 12-piece jazz orchestra.",
    challenge: "Strict 3-hour ballroom load-in window enforced by hotel regulations, requiring the installation of 15,000 fresh blooms and custom staging.",
    solution: "Mobilized a 48-member production guild with synchronized minute-by-minute workstreams, pre-assembling floral rigs offsite in climate-controlled trailers.",
    outcome: "Completed venue setup 25 minutes ahead of schedule, enabling flawless rehearsal and a dream wedding.",
    testimonial: "The grand ballroom took our breath away. Our guests are still raving about the floral ceiling and midnight banquet."
  },
  {
    id: "project-4",
    title: "Lumina Haute Horlogerie Reveal",
    category: "brand",
    categoryLabel: "Brand Activation",
    tags: ["Product Reveal", "Press & VIP", "Experiential"],
    client: "Lumina Swiss Timepieces",
    date: "March 2025",
    location: "Geneva, Switzerland",
    guests: "180 VIP Press & Collectors",
    budgetTier: "$650,000+",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
    summary: "An immersive sensory lounge and multi-room horological journey revealing a master tourbillon wristwatch collection.",
    challenge: "Creating an intimate, dark-mode atmospheric environment with climate-stable display chambers inside an alpine architectural chalet.",
    solution: "Integrated biometric showcases with synchronized directional spot-illumination, curated micro-cocktail pairings, and silent acoustic isolation.",
    outcome: "Full international press coverage across Financial Times, GQ, and Hodinkee, securing 100% pre-order allocations.",
    testimonial: "A masterclass in luxury brand storytelling. Maya transformed our product unveiling into high art."
  },
  {
    id: "project-5",
    title: "Santorini Clifftop Sunset Soirée",
    category: "destination",
    categoryLabel: "Destination Wedding",
    tags: ["Santorini", "Private Caldera", "Mediterranean"],
    client: "Isabella & Lucas Rossi",
    date: "September 2024",
    location: "Imerovigli, Santorini, Greece",
    guests: "95 Guests",
    budgetTier: "$290,000+",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    summary: "Intimate cliffside vows overlooking the Aegean sea with cascading bougainvillea, traditional Greek lutes, and candlelit seaside banquet.",
    challenge: "Navigating steep caldera stepped walkways with fragile floral arrangements and delicate sound equipment in 25 knot Mediterranean winds.",
    solution: "Engineered wind-resistant transparent windbreaks and utilized local mule-assisted logistics alongside bespoke low-profile acoustic arrays.",
    outcome: "An ethereal sunset ceremony with uninterrupted audio clarity and candlelit cliffside dinner under the Greek stars.",
    testimonial: "Pure magic. Not a single hitch, and our families felt completely pampered from our arrival charter to our departure brunch."
  },
  {
    id: "project-6",
    title: "Global Healthcare Philanthropy Gala",
    category: "commercial",
    categoryLabel: "Commercial Gala",
    tags: ["Charity Gala", "Fundraiser", "Televised"],
    client: "Apex Health Foundation",
    date: "November 2024",
    location: "Chicago, IL",
    guests: "850 Benefactors",
    budgetTier: "$900,000+",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80",
    summary: "A grand charity banquet raising $14.2M for pediatric research, featuring interactive donation walls and keynote speakers.",
    challenge: "Managing real-time digital auction integration with strict television broadcast deadlines and diplomatic VIP security.",
    solution: "Orchestrated dual master-control rooms, real-time wireless donation leaderboards, and coordinated protocol for secret service details.",
    outcome: "Exceeded fundraising target by 140% and produced a turnkey gala executed down to the exact second.",
    testimonial: "Maya's team brought boardroom governance and theatrical flair together seamlessly. Outstanding leadership."
  }
];

// Portfolio DOM Controller
const PortfolioManager = {
  projectsGrid: null,
  filterButtons: null,
  activeFilter: 'all',
  lastFocusedElement: null,

  init() {
    this.projectsGrid = document.getElementById('projectsGrid');
    this.filterButtons = document.querySelectorAll('.portfolio-filter-group .filter-btn');

    if (!this.projectsGrid) return;

    this.renderProjects(eventProjects);
    this.bindFilterEvents();
    this.bindModalEvents();
    this.bindFooterFilterLinks();
  },

  // Render cards to DOM with accessible markup
  renderProjects(projects) {
    this.projectsGrid.innerHTML = '';

    projects.forEach(project => {
      const card = document.createElement('article');
      card.className = 'project-card fade-in';
      card.dataset.category = project.category;
      card.id = `card-${project.id}`;

      card.innerHTML = `
        <div class="project-thumb-wrapper">
          <img src="${project.image}" alt="${project.title} - ${project.categoryLabel}" class="project-thumb" loading="lazy">
          <span class="project-category-badge">${project.categoryLabel}</span>
        </div>
        <div class="project-info">
          <div class="project-meta-row">
            <span>${project.location}</span>
            <span>${project.date}</span>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <div class="project-specs">
            <span><strong>Guests:</strong> ${project.guests}</span>
            <span><strong>Tier:</strong> ${project.budgetTier}</span>
          </div>
          <button type="button" 
                  class="btn btn-outline btn-sm btn-case-study" 
                  data-project-id="${project.id}" 
                  aria-label="View case study for ${project.title}">
            View Case Study
          </button>
        </div>
      `;

      this.projectsGrid.appendChild(card);
    });
  },

  // Filter interaction
  bindFilterEvents() {
    this.filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const filter = e.currentTarget.dataset.filter;
        this.applyFilter(filter);
      });
    });
  },

  applyFilter(filter) {
    this.activeFilter = filter;

    // Update button states
    this.filterButtons.forEach(btn => {
      const isSelected = btn.dataset.filter === filter;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', isSelected);
    });

    // Animate DOM filtering
    const cards = this.projectsGrid.querySelectorAll('.project-card');
    cards.forEach(card => {
      const category = card.dataset.category;
      const shouldShow = (filter === 'all' || category === filter || (filter === 'destination' && category === 'destination'));

      if (shouldShow) {
        card.style.display = 'flex';
        requestAnimationFrame(() => {
          card.classList.remove('fade-out');
          card.classList.add('fade-in');
        });
      } else {
        card.classList.remove('fade-in');
        card.classList.add('fade-out');
        setTimeout(() => {
          if (card.classList.contains('fade-out')) {
            card.style.display = 'none';
          }
        }, 200);
      }
    });
  },

  // Handle footer quick links that filter portfolio
  bindFooterFilterLinks() {
    const footerLinks = document.querySelectorAll('[data-filter-link]');
    footerLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const filter = link.getAttribute('data-filter-link');
        if (filter) {
          this.applyFilter(filter);
        }
      });
    });
  },

  // Modal Lightbox Controller
  bindModalEvents() {
    const modal = document.getElementById('projectModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalBody = document.getElementById('modalBody');

    if (!modal) return;

    // Delegate click on project case study button
    this.projectsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-case-study');
      if (!btn) return;

      const projectId = btn.dataset.projectId;
      const project = eventProjects.find(p => p.id === projectId);
      if (project) {
        this.openModal(project, btn);
      }
    });

    const closeModal = () => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      if (this.lastFocusedElement) {
        this.lastFocusedElement.focus();
      }
    };

    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    // Keyboard support: ESC key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  },

  openModal(project, triggeringElement) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    this.lastFocusedElement = triggeringElement;

    modalBody.innerHTML = `
      <img src="${project.image}" alt="${project.title}" class="modal-hero-img">
      <div class="modal-content-padding">
        <span class="modal-category-tag">${project.categoryLabel}</span>
        <h2 id="modalProjectTitle" class="modal-title">${project.title}</h2>

        <div class="modal-stats-grid">
          <div class="modal-stat-box">
            <span>Client</span>
            <strong>${project.client}</strong>
          </div>
          <div class="modal-stat-box">
            <span>Location</span>
            <strong>${project.location}</strong>
          </div>
          <div class="modal-stat-box">
            <span>Guest Scale</span>
            <strong>${project.guests}</strong>
          </div>
          <div class="modal-stat-box">
            <span>Investment Tier</span>
            <strong>${project.budgetTier}</strong>
          </div>
        </div>

        <h3 class="modal-section-title">The Challenge</h3>
        <p class="modal-text">${project.challenge}</p>

        <h3 class="modal-section-title">Production & Creative Strategy</h3>
        <p class="modal-text">${project.solution}</p>

        <h3 class="modal-section-title">Outcome & Impact</h3>
        <p class="modal-text">${project.outcome}</p>

        <blockquote class="modal-quote">
          "${project.testimonial}"
          <footer>— <strong>${project.client}</strong></footer>
        </blockquote>

        <div style="margin-top: 2rem; display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="#contact" class="btn btn-primary" onclick="document.getElementById('projectModal').classList.remove('active'); document.body.style.overflow='';">
            Inquire for Similar Event
          </a>
          <button type="button" class="btn btn-secondary" onclick="document.getElementById('projectModal').classList.remove('active'); document.body.style.overflow='';">
            Back to Portfolio
          </button>
        </div>
      </div>
    `;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Trap focus inside modal
    const closeBtn = document.getElementById('modalCloseBtn');
    if (closeBtn) closeBtn.focus();
  }
};

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  PortfolioManager.init();
});
