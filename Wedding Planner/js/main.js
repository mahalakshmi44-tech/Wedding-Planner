/**
 * Maya Kapoor - Luxury Weddings & Commercial Events
 * Main Application Controller: Navigation, Theme Toggle, Scroll Spy,
 * Interactive Investment Calculator, and Micro-Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

const App = {
  init() {
    this.initTheme();
    this.initNavigation();
    this.initScrollEffects();
    this.initCalculator();
    this.initYear();
  },

  // 1. Theme Switcher (Light / Dark Mode with Persistence)
  initTheme() {
    const themeToggleBtn = document.getElementById('themeToggle');
    const rootHtml = document.documentElement;

    // Retrieve saved theme or default to light
    const savedTheme = localStorage.getItem('sl_theme') || 'light';
    rootHtml.setAttribute('data-theme', savedTheme);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const currentTheme = rootHtml.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        rootHtml.setAttribute('data-theme', newTheme);
        localStorage.setItem('sl_theme', newTheme);
      });
    }
  },

  // 2. Navigation, Mobile Drawer & Smooth Scroll
  initNavigation() {
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerLinks = document.querySelectorAll('.drawer-link');
    const navLinks = document.querySelectorAll('.main-nav .nav-link');

    // Toggle Mobile Drawer
    const openDrawer = () => {
      mobileDrawer.classList.add('open');
      drawerOverlay.classList.add('active');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
      mobileDrawer.classList.remove('open');
      drawerOverlay.classList.remove('active');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    if (menuToggle) menuToggle.addEventListener('click', openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    drawerLinks.forEach(link => {
      link.addEventListener('click', closeDrawer);
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        closeDrawer();
      }
    });

    // Sticky Header Scroll effect
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });

    // Scroll Spy for Nav Links
    const sections = document.querySelectorAll('section[id]');
    const onScrollSpy = () => {
      const scrollPos = window.scrollY + 140;

      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    };

    window.addEventListener('scroll', onScrollSpy, { passive: true });
  },

  // 3. Back to Top Button & Scroll Effects
  initScrollEffects() {
    const backToTopBtn = document.getElementById('backToTopBtn');

    if (backToTopBtn) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      }, { passive: true });

      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  },

  // 4. Interactive Event Investment & Scope Estimator
  initCalculator() {
    const eventTypeSelect = document.getElementById('calcEventType');
    const guestRange = document.getElementById('calcGuests');
    const guestDisplay = document.getElementById('guestCountDisplay');
    const scopeRadios = document.querySelectorAll('input[name="scopeLevel"]');
    const applyBtn = document.getElementById('calcApplyBtn');

    if (!eventTypeSelect || !guestRange) return;

    // Calculation Matrix & Rules
    const calculateEstimate = () => {
      const eventType = eventTypeSelect.value;
      const guests = parseInt(guestRange.value, 10);
      let scopeLevel = 'full';

      scopeRadios.forEach(radio => {
        if (radio.checked) scopeLevel = radio.value;
      });

      // Update guests label badge
      guestDisplay.textContent = `${guests.toLocaleString()} Guests`;

      // Base metrics calculation
      let costPerGuest = 550;
      let baseFixed = 35000;
      let packageName = "Full-Service Bespoke Wedding";
      let leadTime = "6 to 9 Months";
      let crew = "4 Professional Coordinators";
      let milestones = "3D Renders, Vendor Tasting, Rehearsal";

      if (eventType === 'luxury-wedding') {
        costPerGuest = 650;
        baseFixed = 30000;
        packageName = "Luxury Bespoke Nuptials";
        leadTime = "8 to 12 Months";
        milestones = "Design Blueprint, Custom Florals, Full Rehearsal";
      } else if (eventType === 'commercial-gala') {
        costPerGuest = 420;
        baseFixed = 55000;
        packageName = "Commercial Gala & Corporate Summit";
        leadTime = "4 to 7 Months";
        milestones = "Run-of-Show, Stage AV Plots, VIP Protocol";
      } else if (eventType === 'brand-activation') {
        costPerGuest = 750;
        baseFixed = 60000;
        packageName = "Experiential Brand Activation";
        leadTime = "3 to 6 Months";
        milestones = "Sensory Spatial Design, Press Preview, VIP Lounge";
      } else if (eventType === 'destination-wedding') {
        costPerGuest = 850;
        baseFixed = 45000;
        packageName = "Destination Weekend Experience";
        leadTime = "9 to 14 Months";
        milestones = "Bilingual Sourcing, Villa Charters, Welcome Soirée";
      }

      // Scope Multipliers
      let scopeMultiplier = 1.0;
      if (scopeLevel === 'standard') {
        scopeMultiplier = 0.75;
        crew = "2 Lead Coordinators";
      } else if (scopeLevel === 'full') {
        scopeMultiplier = 1.0;
        crew = guests > 300 ? "6-8 Senior Coordinators" : "4 Professional Coordinators";
      } else if (scopeLevel === 'vip') {
        scopeMultiplier = 1.45;
        crew = guests > 300 ? "10+ Dedicated Crew & Security" : "6 Concierge Directors";
      }

      // Calculate Range
      const totalRaw = (baseFixed + (guests * costPerGuest)) * scopeMultiplier;
      const minEst = Math.round((totalRaw * 0.9) / 5000) * 5000;
      const maxEst = Math.round((totalRaw * 1.25) / 5000) * 5000;

      // Update UI elements
      document.getElementById('resultPackageName').textContent = packageName;
      document.getElementById('resultPriceRange').textContent = `Est. Budget: $${minEst.toLocaleString()} – $${maxEst.toLocaleString()}`;
      document.getElementById('resultLeadTime').textContent = leadTime;
      document.getElementById('resultCrewSize').textContent = crew;
      document.getElementById('resultMilestones').textContent = milestones;

      return {
        eventType,
        guests,
        minEst,
        maxEst
      };
    };

    // Bind change events
    eventTypeSelect.addEventListener('change', calculateEstimate);
    guestRange.addEventListener('input', calculateEstimate);
    scopeRadios.forEach(r => r.addEventListener('change', calculateEstimate));

    // Run initial calculation
    calculateEstimate();

    // Inquire with These Parameters Button (Pre-fills contact form)
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        const currentData = calculateEstimate();
        
        const formEventType = document.getElementById('inquiryEventType');
        const formGuestEstimate = document.getElementById('guestEstimate');
        const formBudgetTier = document.getElementById('budgetTier');

        if (formEventType) {
          formEventType.value = currentData.eventType;
        }

        if (formGuestEstimate) {
          formGuestEstimate.value = currentData.guests;
        }

        if (formBudgetTier) {
          const avgEst = (currentData.minEst + currentData.maxEst) / 2;
          if (avgEst < 100000) {
            formBudgetTier.value = 'tier-50k';
          } else if (avgEst < 250000) {
            formBudgetTier.value = 'tier-100k';
          } else if (avgEst < 500000) {
            formBudgetTier.value = 'tier-250k';
          } else if (avgEst < 1000000) {
            formBudgetTier.value = 'tier-500k';
          } else {
            formBudgetTier.value = 'tier-1m+';
          }
        }

        // Smooth scroll to contact section
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
          // Focus first empty field
          setTimeout(() => {
            const nameField = document.getElementById('fullName');
            if (nameField) nameField.focus();
          }, 600);
        }

        // Show feedback toast
        if (window.ContactFormHandler && typeof window.ContactFormHandler.showToast === 'function') {
          window.ContactFormHandler.showToast(
            'Parameters Applied',
            'Your estimated event scope and guest details have been loaded into the consultation form.'
          );
        }
      });
    }
  },

  // 5. Dynamic Current Year in Footer
  initYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }
  }
};
