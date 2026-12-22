<div align="center">

# 🐄 QurbaniHat

### Your Qurbani, booked like a premium product.

**A SaaS-level livestock booking platform for Eid-ul-Adha — healthy animals, transparent prices and seller confirmation from trusted farms across Bangladesh.**

[![Live Website](https://img.shields.io/badge/🌐_Live_Website-qurbanihat--client.vercel.app-059669?style=for-the-badge)](https://qurbanihat-client.vercel.app)
[![Server API](https://img.shields.io/badge/⚙️_Server_API-qurbanihat--server.vercel.app-0f766e?style=for-the-badge)](https://qurbanihat-server.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-qurbanihat--client-181717?style=for-the-badge&logo=github)](https://github.com/ahsanramin/qurbanihat-client)

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Better Auth](https://img.shields.io/badge/Better_Auth-000000?style=flat-square)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel)

![QurbaniHat homepage](https://image.thum.io/get/width/1200/crop/675/noanimate/https://qurbanihat-client.vercel.app/)

</div>

---

## ✨ Overview

**QurbaniHat** removes the chaos of the traditional haat. Buyers browse health-checked cows, goats, sheep and buffalo with breed, weight, age, district and honest pricing on every listing, then book in minutes after signing in. The experience is wrapped in an ultra-premium emerald-and-gold SaaS design with a light/dark theme toggle on every page.

| | |
|---|---|
| 🌐 **Live Client** | https://qurbanihat-client.vercel.app |
| ⚙️ **Live Server** | https://qurbanihat-server.vercel.app |
| 💻 **Client Repository** | https://github.com/ahsanramin/qurbanihat-client |
| 🗄️ **Server Repository** | https://github.com/ahsanramin/qurbanihat-server |
| 👨‍💻 **Developer** | [Ahsan Labib Ramin](https://ahsans-labib-ramin-portfolio.vercel.app) |

---

## 🚀 Key Features

### 🏠 Premium Homepage
- **5-slide banner carousel** — auto-rotate, arrows, progress dots, pause/play, thumbnails, per-slide price, breed, weight and Book link
- Quick-filter chips, live stats bar and floating glass trust cards
- Featured Animals, Categories, Top Experts, Qurbani Tips, Top Breeds
- How It Works, Why Clients Trust Us, Impact in Numbers, Testimonials
- Latest Tips & Articles, Choose Your Plan, Meet the Admin, CTA and Contact sections

### 🛒 Marketplace
- **All Animals** page with live search, type filters with counts and price sorting
- Grid / list view toggle, clear filters and a premium empty state
- **Animal Details** with full-cover gallery, health-verified badge and 6 specification cards
- Per-kg price, Save favourite, Share link with toast, related animals
- Login-required **booking form** with success toast and automatic form reset

### 🔐 Authentication & Profile
- Email/password registration and login with photo URL support
- **Continue with Google** (Better Auth + Google OAuth)
- Automatic account linking when Google uses the same email as a manual account
- **My Profile** and **Update Information** (name + image with live preview)
- Password show/hide, strength meter and premium split-screen auth design

### 🎨 Design System
- Ultra-premium emerald/gold glassmorphism, gradients and glow
- Persistent **light/dark theme toggle** with no flash on load
- Premium navbar with utility strip, active-link pill and mobile glass menu
- Rich footer, custom favicon, loading skeletons and a designed 404 page
- Fully responsive — mobile, tablet and desktop

### 📄 Extra Pages
About · Blog · Contact · Help/Support · Privacy Policy · Terms & Conditions

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Animate.css, Lucide Icons |
| Authentication | Better Auth (email/password + Google OAuth) |
| Backend | NestJS + TypeScript (separate repository) |
| Database | MongoDB Atlas |
| Notifications | Sonner toast |
| Deployment | Vercel (client + server) |

## 📦 NPM Packages

`next` · `react` · `react-dom` · `better-auth` · `animate.css` · `lucide-react` · `sonner` · `tailwindcss` · `@tailwindcss/postcss` · `typescript`

---

## ⚡ Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/ahsanramin/qurbanihat-client.git
cd qurbanihat-client

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open http://localhost:3000 in your browser.

### Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | QurbaniHat NestJS server URL, e.g. `https://qurbanihat-server.vercel.app` |

> The client proxies `/api/auth/*` to the server so authentication cookies stay first-party on the client domain.

---

## 🗂️ Project Structure

```text
src/
├── app/
│   ├── page.tsx              # Premium homepage + 5-slide banner
│   ├── animals/              # Marketplace + animal details/booking
│   ├── login/  register/     # Split-screen premium auth
│   ├── my-profile/           # Profile + update information
│   ├── about/  blog/  contact/
│   ├── help/  privacy/  terms/
│   ├── loading.tsx           # Loading skeleton
│   └── not-found.tsx         # Designed 404 page
├── components/               # Navbar, footer, cards, sections, auth form
└── data/animals.json         # 15-animal catalogue dataset
```

## 🔗 Live Links & Resources

- 🌐 Live Website — https://qurbanihat-client.vercel.app
- ⚙️ Live Server — https://qurbanihat-server.vercel.app
- 🗄️ Server Repository — https://github.com/ahsanramin/qurbanihat-server
- 👨‍💻 Developer Portfolio — https://ahsans-labib-ramin-portfolio.vercel.app
- 🐙 Developer GitHub — https://github.com/ahsanramin

---

<div align="center">

### Crafted with ❤️ by **Ahsan Labib Ramin**

Full-Stack Web Developer · Netrokona, Bangladesh

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-059669?style=flat-square)](https://ahsans-labib-ramin-portfolio.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-ahsanramin-181717?style=flat-square&logo=github)](https://github.com/ahsanramin)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/ahsan-labib-ramin)

</div>
