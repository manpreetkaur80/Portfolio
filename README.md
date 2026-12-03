"# Portfolio" 
# Manpreet Kaur Sandhu | Portfolio

A bold, collage-style portfolio website where every project gets its own full-screen section. It is built with React and Vite, designed to be read on phones and computers, and deployed on Vercel.

**Live site:** https://portfolio-ten-nu-2uwm7xitch.vercel.app

---

## What's on the site

- **Hero:** a big "Portfolio '26" title, a taped polaroid-style photo, and an "Open to internships" sticker.
- **Project sections:** each project has its own colored section with a giant number, the project name, a short description, its tech stack, a tilted screenshot card, a "View" sticker, and **Live demo** and **GitHub** buttons.
- **About:** a short introduction, key numbers (CPI, hackathons, outreach impact, projects built) and a four-step "How I work" row.
- **Tools:** two rows of tool names that slide on their own and pause on hover.
- **Mini projects:** a swipe deck. Drag the top card away, or use the arrow buttons or the left and right arrow keys.
- **Experience, hackathons and certificates:** three cards.
- **Contact:** email, phone, GitHub and LinkedIn.

### Small touches

- A colored progress bar at the top of the page fills as you scroll and changes color with each project.
- A sparkle star cursor on computers. It hides over links, buttons and the swipe deck so the normal pointer shows there. Phones and tablets keep their normal touch behavior.
- Text and cards fade in as they scroll into view.
- Respects the "reduce motion" setting for decorative effects, while the tool rows keep sliding.

## Projects shown

| Project | Stack |
| --- | --- |
| Rakshak AI | React, Node.js, Express, MongoDB Atlas, Socket.IO, JWT, Leaflet, Google Gemini |
| HAVEN | React, Node.js, Express, MongoDB Atlas, Razorpay (test mode), Cloudinary, JWT |
| Shree Ganesh Motors | React, Node.js, Express, MongoDB Atlas, JWT, Cloudinary |
| Growth Within | React, Node.js, Express, MongoDB, JWT, Nodemailer, Unsplash API |
| DigiPratibha | HTML, CSS, JavaScript, Node.js, Express |
| React mini projects | Weather app, to-do list, quiz app, users manager, login form |

## Tech stack

- React 18
- Vite 5
- Plain CSS, with no UI library
- Fonts: Archivo Black and DM Sans, installed as packages (`@fontsource`), so nothing loads from Google
- Hosting: Vercel

## Project structure

```
portfolio-react/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── photo.jpg          your photo (add this file)
│   └── shots/             project screenshots
└── src/
    ├── main.jsx           loads fonts and starts the app
    ├── App.jsx            all sections, plus the content at the top
    └── App.css            all styles
```

## Run it on your computer

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the address it prints, usually `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site with live reload |
| `npm run build` | Makes the production version in the `dist` folder |
| `npm run preview` | Serves the production version locally |

### If Windows blocks the install

Some Windows setups (Smart App Control or an organization policy) block the small native files that Vite normally uses, with the error "An Application Control policy has blocked this file". To avoid this, `package.json` has an `overrides` section that swaps in WebAssembly versions of `rollup` and `esbuild`. After changing it, delete the `node_modules` folder and `package-lock.json`, then run `npm install` again.

If it still fails, skip running it locally. Push to GitHub and let Vercel build it.

## Change the content

Everything you would normally edit is at the top of `src/App.jsx`:

- **Contact and profile:** `EMAIL`, `PHONE_LABEL`, `PHONE_LINK`, `GITHUB_URL`, `LINKEDIN_URL`, and `PHOTO` (the photo path).
- **Main projects:** the `projects` list. Each entry has `title`, `kind`, `text`, `stack`, `image`, `github` and `demo`.
- **Mini projects:** the `miniProjects` list (`title`, `text`, `tag`, `image`, `github`, `live`).
- **Tools:** `toolRows`, the two rows of tool names.
- **About and the rest:** `steps`, `experience`, `hackathons`, `certificates` and `languages`.

### Photo and screenshots

- Copy your photo into `public/` and name it **`photo.jpg`**. A portrait photo of about 800 by 1000 pixels, under 300 KB, works best. If the file is missing, a yellow "MK" tile shows instead.
- Put project screenshots in `public/shots/` and set each project's `image` to its path, for example `image: "/shots/haven.webp"`. If an image is missing, a colored placeholder shows instead.
- Use 16:10 screenshots under 300 KB (WebP or PNG) so the page loads fast.

The screenshot names the project expects are `rakshak-ai.webp`, `haven.webp`, `ganesh-motors.webp`, `growth-within.webp` and `digipratibha.webp`. The mini projects use `weather-app.png`, `todo-list.webp`, `quiz-app.webp`, `users-app.webp` and `login-form.webp`.

## Deploy

1. Push the project to GitHub.
2. Import the repository in Vercel. It detects Vite on its own.
3. Click **Deploy**. Every `git push` after that redeploys the site automatically.

```bash
git add .
git commit -m "Update portfolio"
git push
```

## Contact

- Email: kaurm08525@gmail.com
- LinkedIn: https://www.linkedin.com/in/manpreet-kaur-sandhu-bb8b58375/
- GitHub: https://github.com/manpreetkaur80

Built by Manpreet Kaur Sandhu.
