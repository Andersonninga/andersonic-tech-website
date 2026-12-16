# Andersonic Technology — Website Redesign

Modern, responsive, SEO-optimized agency website for **Andersonic Technology** (Arusha, Tanzania).

## Technology Stack

- **HTML5** (Semantic structure, Open Graph, Twitter Cards, JSON-LD Schema)
- **CSS3** (Custom design tokens, responsive layouts, accessible motion rules)
- **Vanilla JavaScript (ES6+)**
- **Bootstrap 5.3** & **Bootstrap Icons**
- **AOS (Animate On Scroll)** & **GSAP 3**
- **Google Fonts** (`Plus Jakarta Sans` & `Inter`)
- **Firebase Hosting** (`andersonic-tech-99881`)

## Project Structure

```text
andersonic-tech-website/
├── public/
│   ├── index.html
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
│       ├── css/
│       │   ├── style.css
│       │   ├── animations.css
│       │   └── responsive.css
│       ├── js/
│       │   ├── main.js
│       │   ├── animations.js
│       │   ├── portfolio.js
│       │   └── contact.js
│       └── images/
│           ├── branding/
│           │   └── andersonic-logo.svg
│           ├── mockups/
│           │   └── kmt-login-mobile.png
│           └── portfolio/
│               ├── hyfy2020.png
│               ├── gibaco.png
│               ├── napenda.png
│               ├── scro.png
│               ├── kifaru.png
│               └── student-management.png
├── firebase.json
├── .firebaserc
├── .gitignore
└── README.md
```

## Contact Form Backend Configuration

The inquiry form in `public/assets/js/contact.js` includes full client-side validation, loading, success, and error states.

To connect automated form submissions:
1. Deploy a Firebase Cloud Function (HTTP trigger) or create a Formspree endpoint.
2. Set `FORM_ENDPOINT` in `public/assets/js/contact.js` to your endpoint URL.
3. Never commit private API keys or service account credentials into frontend JavaScript.

When `FORM_ENDPOINT` is empty, the form validates all fields and provides direct pre-filled WhatsApp and `mailto:` links instead of faking a successful submission.

## Local Testing & Firebase Deployment

Preview locally using Firebase CLI:
```bash
firebase emulators:start --only hosting
```
Or serve `public/` with any static HTTP server.

Deploy to Firebase Hosting (after review and approval):
```bash
firebase deploy --only hosting
```

## Git Workflow

If setting up Git locally for `https://github.com/Andersonninga/andersonic-tech-website`:
```bash
git init
git checkout -b redesign/andersonic-modern-ui
git add .
git commit -m "feat: complete Andersonic Technology website redesign"
git remote add origin https://github.com/Andersonninga/andersonic-tech-website.git
```
