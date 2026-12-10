<div align="center">

# Ashber & Drifa

### A moment in time, a lifetime in love.

A little digital keepsake celebrating the wedding of **Ashber & Drifa** —  
a place to revisit the people, moments, and memories of their special day.

[**Visit the wedding gallery ↗**](https://ashber-drifa.vercel.app/)

<br />

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)
![ImageKit](https://img.shields.io/badge/Images-ImageKit-7b61ff)

</div>

---

## The story

Some days deserve to be remembered a little differently.

**Ashber & Drifa** is a responsive, photography-first wedding gallery created as a digital album of their celebration on **8 August 2025**. The experience brings together five chapters of the day, with a calm editorial style, thoughtful motion, and a layout designed to let the photographs take centre stage.

## Inside the album

| Chapter | A glimpse into |
| --- | --- |
| **Groom Side** | The moments and celebrations with the groom's family and friends |
| **Bride Side** | The people and memories surrounding the bride |
| **Church Nuptials** | The wedding ceremony |
| **Photoshoot** | Portraits and moments captured together |
| **Reception** | The celebration that brought everyone together |

## Highlights

- **Five dedicated galleries** — each chapter has its own collection of photographs.
- **Immersive photo viewing** — browse the album and view images in a focused gallery experience.
- **Responsive by design** — layouts and media adapt to mobile, tablet, and desktop screens.
- **Light and dark themes** — switch between themes for a comfortable viewing experience.
- **A little motion** — subtle transitions, an animated hero, and a continuously moving photo strip.
- **Anniversary greeting** — a special envelope-opening greeting appears on **8 December** each year.

## Built with

| Technology | Purpose |
| --- | --- |
| [Next.js](https://nextjs.org/) | React framework and application routing |
| [React](https://react.dev/) | Component-based user interface |
| [TypeScript](https://www.typescriptlang.org/) | Typed application code |
| [Tailwind CSS](https://tailwindcss.com/) | Styling and responsive layouts |
| [Motion](https://motion.dev/) | Interface animations |
| [GSAP](https://gsap.com/) | Timeline-based anniversary animation |
| [ImageKit](https://imagekit.io/) | Image delivery and optimization |
| [Vercel](https://vercel.com/) | Hosting and deployment |

## Run it locally

### 1. Clone the repository

```bash
git clone https://github.com/merrrrrick/ashber-drifa.git
cd ashber-drifa
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure ImageKit

Create a `.env.local` file in the project root and add your ImageKit URL endpoint:

```env
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id
```

Replace the example endpoint with the URL endpoint from your ImageKit account. Gallery images and other hosted media are loaded from ImageKit; the endpoint is centralized in `lib/imagekit.ts`.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## Project structure

```text
ashber-drifa/
├── app/              # App Router pages and global styles
├── components/       # Hero, navigation, galleries, and shared UI
├── data/             # Wedding chapter and gallery data
├── lib/              # Shared utilities, including ImageKit URL helper
└── public/            # Static assets
```

## Media

The wedding photographs and selected media are delivered through **ImageKit**. The application builds media URLs with the shared `imageKitUrl()` helper, keeping the ImageKit endpoint in one environment variable rather than scattering it throughout the codebase.

When adding or updating gallery assets, keep the paths in sync with the chapter data and the corresponding files in ImageKit.

## Deployment

The project is hosted on [Vercel](https://vercel.com/) and is configured for deployment from the repository's `main` branch.

For a production deployment, make sure `NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT` is configured in the Vercel project environment variables.

---

<div align="center">

Made with care, for **Ashber & Drifa**.

*8 August 2025*

</div>
