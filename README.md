<div align="center">

# VELLAMAR

<p align="center">Built by <a href="https://skovalev.com">Sergey Kovalev</a></p>

**A website and 2D pool planner for a custom swimming pool builder**

Living water on every photograph, a day that turns into night, and a planner where a garden pool
is shaped, finished, furnished and priced in the browser, then sent as an enquiry.

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
![Sass](https://img.shields.io/badge/SCSS_Modules-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL_shaders-990000?style=for-the-badge&logo=webgl&logoColor=white)
![SVG](https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&logo=svg&logoColor=111111)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

<img src="docs/screens/preview.gif" alt="The planner: shapes, spa and evening light" width="720">

</div>

## ✨ Highlights

- 🌊 **Living water.** A small WebGL shader ripples the water inside each photograph and leaves the stone and the garden still.
- 📐 **A planner drawn in SVG.** Five shapes that melt into one another, sizes and depths, finishes, coping, surround, steps, spa, cover, lamps and furniture.
- ↔️ **Drag to resize.** Round handles on the plan, with a depth section drawn underneath.
- 💶 **Live estimate.** The figure counts to its new value and opens into a breakdown.
- 📨 **Request the design.** The enquiry window carries a drawing of the chosen pool and the full list of choices.
- 🌗 **Day into night.** Four times of day wipe across one terrace, with the sun on an arc as the control.
- 💧 **Buttons that fill and drain.** Water rises on hover, and drains from what can be switched off.
- 📱 **Every screen.** Desktop, upright tablet and phone each get their own planner layout, a phone on its side too.
- ♿ **Fallbacks.** Reduced motion stills the movement, and without WebGL the photographs stay.

## 🖼️ Screens

| Hero | Selected pools |
| :---: | :---: |
| ![Hero](docs/screens/hero.jpg) | ![Selected pools](docs/screens/projects.jpg) |
| **Day and night** | **Materials** |
| ![Day and night](docs/screens/day.jpg) | ![Materials](docs/screens/materials.jpg) |
| **Process** | **Size presets** |
| ![Process](docs/screens/process.jpg) | ![Size presets](docs/screens/sizes.jpg) |
| **Planner** | **L-shape, spa and cover** |
| ![Planner](docs/screens/planner.jpg) | ![Planner options](docs/screens/planner-options.jpg) |
| **Evening lighting** | **Request this design** |
| ![Evening](docs/screens/planner-evening.jpg) | ![Request](docs/screens/request.jpg) |
| **Consultation form** | **Mobile** |
| ![Contact](docs/screens/contact.jpg) | <img src="docs/screens/mobile.jpg" alt="Mobile home" width="180"> <img src="docs/screens/mobile-planner.jpg" alt="Mobile planner" width="180"> |

## 🚀 Run

You need Node 22.12 or newer and [pnpm](https://pnpm.io/).

```bash
git clone https://github.com/sergeykovalev3/vellamar.git
cd vellamar
pnpm install
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm build` | Type check and production build into `dist/` |
| `pnpm preview` | Serve the build locally |

The site is a single-page app: the host has to answer every path with `index.html`.
The forms are front end only, connect them to a mail service or an API to receive enquiries.

## 🛠️ Technical decisions

- **Shader over photographs.** Each scene describes its water as a polygon, so one component animates any photo. Rendering runs only while the picture is in view.
- **One outline for every shape.** All shapes are sampled along the same rays, which lets the pool blend between them and keeps exact curves once it settles.
- **Numbers that glide.** A single `useTween` hook drives sizes, shapes and the price.
- **The drawing is reused.** The enquiry window shows the plan itself through `<use>`, frozen, instead of a screenshot.
- **Pure domain code.** Options, geometry and pricing live in `src/domain`, apart from React.
- **Lazy planner.** The planner loads on the first visit to its route. Fonts are self-hosted and images are served as WebP.

## 📁 Layout

```
src/
  pages/          home and planner
  site/           header, footer, forms, home sections, living water
  configurator/   plan, section, controls, summary, order window
  domain/         options, geometry, shape blending, price
  motion/         value tweening
  store/          the current design
  styles/         tokens, motion mixins, global styles
docs/screens/     images for this page
```

---

<div align="center">

Designed by S. Kovalev · [skovalev.com](https://skovalev.com)

</div>
