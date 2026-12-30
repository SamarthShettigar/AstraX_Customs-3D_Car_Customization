# AstraX Customs

Built as part of a hackathon, **AstraX Customs** is an interactive WebXR-powered 3D car customization web app developed with React, Vite, Tailwind CSS, and `@google/model-viewer`. Explore optimized 3D car models, customize exterior and interior colors in real time, and preview vehicles in AR on supported devices.

# Demo
- **Experience Live:** https://astraxcustoms-3dcarcustomization.vercel.app/

## Features

- **Dark Studio UI:** Unified `#020409` dark studio theme with `#0A66FF` electric-blue accents across Home, Models, 3D Customizer, Team, and Contact pages.
- **Interactive 3D Customizer:** Orbit, zoom, auto-rotate, and customize individual exterior and interior material colors directly in the browser using `@google/model-viewer`.
- **AR / WebXR Support:** Supports WebXR, Scene Viewer, and Quick Look AR modes for viewing cars in your space.
- **Optimized 3D Assets & Performance:** All `.glb` models are Draco-compressed (with original materials preserved), routes and the customizer are lazy-loaded with `React.lazy`/`Suspense`, and hovering or focusing **Customize** prefetches the customizer chunk and active model.
- **Model Selector Carousel:** Clean button-only navigation (Previous/Next arrows and dot indicators) with poster image previews.
- **Team & Contact Pages:** Showcases the creators with a 3D rotating team card carousel, direct email & LinkedIn cards, and a working **Get in Touch** contact form powered by EmailJS.
- **Fixed Responsive Navbar:** Solid dark header on inner pages and when scrolled, with mobile menu drawer.

## Tech Stack

- **Frontend:** React 19, React Router DOM 7
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4, Custom CSS
- **3D & AR:** `@google/model-viewer` (Draco-compressed `.glb` models)
- **Icons:** `lucide-react`
- **Email:** `@emailjs/browser`
- **Linting:** ESLint 9
- **Deployment:** Vercel (`vercel.json` SPA rewrites)

## Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/SamarthShettigar/AstraX_Customs-3D_Car_Customization.git
cd AstraX_Customs-3D_Car_Customization
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure EmailJS environment variables
Create a `.env` file in the project root (next to `package.json`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

In your EmailJS **Contact Us** template, use these variables:
- `{{name}}`
- `{{email}}`
- `{{time}}`
- `{{message}}`

> **Note:** `.env` and `.env.*` are listed in `.gitignore` so your keys won't be committed. When deploying to Vercel, add the same three `VITE_EMAILJS_*` variables in **Project Settings → Environment Variables**.

### 4. Run the development server
```bash
npm run dev
```

### Other Scripts
```bash
npm run build     # Build for production into dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint across the project
```

## Project Structure

```text
AstraX/
├── public/
│   ├── images/              # Hero background and car preview images (.webp / .jpg)
│   ├── models/              # Draco-compressed 3D .glb car & interior models
│   └── nobg/                # Cutout car image assets
├── src/
│   ├── assets/
│   │   ├── Logo/            # AstraX_Logo.png & AstraX_favicon.png
│   │   ├── socials/         # Social icons (LinkedIn, GitHub, Instagram, Twitter)
│   │   └── team/            # Team member photos
│   ├── components/
│   │   ├── CarCustomizer.jsx  # Exterior & interior 3D viewer and color pickers
│   │   ├── Contact.jsx        # Creator contact cards & EmailJS form
│   │   ├── Footer.jsx         # Shared footer
│   │   ├── Home.jsx           # Hero landing page
│   │   ├── Model.jsx          # Button-navigated car carousel with prefetching
│   │   ├── Navbar.jsx         # Fixed responsive navigation bar
│   │   ├── Team.jsx           # 3D rotating team showcase
│   │   └── Team.css           # Team carousel styles
│   ├── App.css
│   ├── App.jsx              # Routes & lazy-loaded pages
│   ├── index.css            # Tailwind CSS entry & animations
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── tailwind.config.js
├── vercel.json
├── vite.config.js
└── README.md
```

## Demo


- **Demo Video:** https://drive.google.com/file/d/14Xvm2XzQHAhrdtcy7N8uEXmZIiBl2rC3/view?usp=drive_link

