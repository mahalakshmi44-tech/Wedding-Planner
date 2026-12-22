# Maya Kapoor | Luxury Weddings & Commercial Event Planning

**Live Demo (Vercel):** https://wedding-planner-git-main-maha03.vercel.app/  
**GitHub Repository:** https://github.com/mahalakshmi44-tech/Wedding-Planner

A premier, fully responsive portfolio and consultation website designed for a Luxury Wedding Planner and Commercial Event Director. Built with modern semantic **HTML5**, **CSS3** (custom properties, glassmorphism, animations, dark/light modes), **Bootstrap 5.3** (responsive 12-column grid, form controls, utility classes, theme sync), and vanilla **JavaScript** (DOM manipulation, portfolio filtering, accessible case study lightbox, event investment estimator, and accessible form validation).

---

## 🌟 Highlights & Features

### 1. Profile & Editorial Hero
- **Hero Landmark**: Editorial typography combining serif headers (`Cormorant Garamond`) with modern sans-serif body text (`Plus Jakarta Sans`).
- **Milestone Metric Counters**: Career statistics highlighting 160+ luxury weddings, 95+ commercial galas, 12 years of experience, and a 99.8% client approval rating.
- **Brand Identity**: Dual focus on romantic bespoke weddings and high-stakes commercial brand activations, corporate summits, and charity galas.

### 2. Core Competencies & Skills Architecture
- **Categorized Expertise**: Creative & Experiential Design, Commercial & Financial Acumen, and Live Production & Execution.
- **Dynamic Skill Meters**: Visual animated progress bars with percentage indicators and proficiency tags.
- **Industry Tooling Grid**: Badges showcasing mastery of AllSeated 3D VR, Planning Pod ERP, Aisle Planner, AutoCAD Event Space, Social Tables, and Cvent.

### 3. Curated Event Portfolio with DOM Filtering
- **Interactive Filtering**: Filter projects dynamically without page reloads by *All Events*, *Luxury Weddings*, *Commercial Galas & Summits*, *Brand Activations*, and *Destination*.
- **Accessible Case Study Lightbox**: Full modal dialog providing client overview, venue, scale, challenge, creative strategy, outcome, and authentic client testimonials. Focus trapping and ESC key support.

### 4. Interactive Event Investment & Scope Calculator
- **Custom Event Estimator**: Allows prospective clients to adjust event classification, guest scale (30 to 1,500 attendees), and production scope.
- **Dynamic Output**: Projects estimated budget range, recommended planning lead time, required onsite coordination crew size, and critical production milestones.
- **Auto-Prefill Integration**: Clicking "Inquire With These Parameters" smoothly scrolls to the contact section and pre-fills the form with calculated values.

### 5. Accessible HTML5 Semantic Contact Form (MDN Compliant)
- **Accessible Semantic Hierarchy**: Built with `<fieldset>`, `<legend>`, `<label for="...">`, and associated inputs.
- **Real-Time DOM Validation**: Custom JavaScript validation checking required fields, email syntax, phone format, future date validity, and message length.
- **Screen Reader Announcements**: `aria-live="polite"` regions, `aria-invalid`, `aria-describedby` linking error messages to form controls.
- **Simulated Submission Flow**: Loading state, disabled state, server delay simulation, interactive toast notification, and form reset.

### 6. Theme Switcher & Responsive Engineering
- **Dark / Light Mode**: Smooth CSS custom property transitions, persisted in `localStorage`.
- **Fully Responsive**: Media queries engineered for mobile devices (<480px), tablets (768px, 992px), desktops, and high-resolution monitors.
- **Mobile Drawer**: Accessible slide-out navigation menu with backdrop overlay.

---

## 💻 Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Markup** | HTML5 (Semantic elements, ARIA roles, accessible forms) |
| **Framework** | Bootstrap 5.3 (Responsive 12-column grid, `form-select`, `form-range`, utility classes, `data-bs-theme` dark mode) |
| **Styling** | CSS3 (Variables, Flexbox, Glassmorphism, Custom Theme Overrides, Media Queries) |
| **Logic** | Vanilla JavaScript (ES6+, DOM Manipulation, Event Listeners) |
| **Fonts** | Google Fonts (*Cormorant Garamond*, *Plus Jakarta Sans*) |
| **Assets** | Curated high-resolution Unsplash photography with responsive loading |

---

## 📁 Project Structure

```
Wedding Planner/
│
├── index.html              # Main HTML5 document with complete semantic structure
├── README.md               # Project documentation and customization guide
│
├── css/
│   ├── style.css           # Core design system, theme variables, layout & components
│   └── responsive.css      # Granular responsive media queries (mobile, tablet, desktop)
│
└── js/
    ├── main.js             # Nav effects, theme toggle, scroll spy, calculator logic
    ├── portfolio.js        # Project database, category filter, modal case study dialog
    └── contact.js          # MDN accessible form validation, error states, toast alert
```

---

## 🚀 How to Run

Because this website uses HTML5, CSS3, Bootstrap 5.3 (via jsDelivr CDN), and modern JavaScript, no build tools, npm packages, or compilers are required.

### Option 1: Direct File Open
Double-click `index.html` or drag it into any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).

### Option 2: Local HTTP Server (Recommended)
You can run a lightweight local server using Python or VS Code Live Server:

```bash
# In PowerShell or Terminal within the "Wedding Planner" folder:
python -m http.server 8080
```
Then navigate to `http://localhost:8080` in your browser.

---

## ♿ Accessibility (WCAG 2.1 AA) Compliance
- High color contrast ratios in both Light and Dark themes.
- Visible focus rings (`:focus-visible`) for keyboard navigation.
- Accessible skip-to-content anchor link.
- ARIA landmarks (`role="banner"`, `role="navigation"`, `role="main"`, `role="contentinfo"`, `role="dialog"`).
- Keyboard dismissable modal and drawer (`Escape` key).
