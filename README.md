# A Letter From My Heart ❤️

A cinematic, romantic, interactive love proposal website combining a 3D animated secret love letter with six flip-card reasons and a playful, heartfelt proposal experience.

Built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React** — zero backend, zero database, zero paid APIs, and Vercel-ready.

---

## ✨ Experience Flow

1. **Opening Screen – A Secret Surprise**
   Full-screen dreamy twilight gradient with fairy lights, bokeh glow, falling rose petals, floating hearts, a pulsing heart centerpiece, and a shimmer CTA button.
2. **Animated Secret Love Letter**
   A textured blush-pink envelope with golden detailing, 3D opening flap, and a red heart-shaped wax seal. Clicking the seal smoothly reveals a parchment love letter typed out line by line.
3. **Things I Love About You**
   Six interactive 3D flip cards with a glowing heart progress counter that unlocks the proposal once all cards are opened.
4. **The Final Proposal**
   Twin original animated SVG teddy bears holding a glowing heart, dynamic mood changes (surprised, blushing, crying teardrops, pleading, hopeful, ecstatic), a gradually growing **YES** button, and a playfully moving **NO** button. After several attempts, a respectful gentle **No** option is always available.
5. **YES Celebration Screen**
   Canvas-powered heart-shaped fireworks, pink & golden confetti, sparkling stars, floating balloons, blooming roses, a glowing heart with your initials, and an optional couple photo gallery.
6. **Gentle NO Ending**
   A warm, kind, zero-pressure ending thanking them for their honesty.

### 🎁 Hidden Easter Eggs
- Click any **floating heart** to pop a secret love note.
- Click the **teddy bears** for a cute cuddle reaction.
- Click the **hidden rose** tucked in the bottom-left corner for a secret compliment.
- Toggle **music** anytime from the top-right corner. If no MP3 is provided, a soft built-in Web Audio music-box melody plays automatically after user interaction.

---

## 🎨 Personalizing Everything

All customizable text, names, initials, love letter paragraphs, flip cards, playful NO messages, music, and optional photos live in **one file**:

```text
src/data/proposalConfig.js
```

### Change names & initials
```js
senderName: 'Alex',
receiverName: 'Sam',
senderInitial: 'A',
receiverInitial: 'S',
```

### Add your own romantic song (optional)
1. Save your MP3 file as:
   ```text
   public/audio/romantic-theme.mp3
   ```
2. Keep `musicPath: '/audio/romantic-theme.mp3'` (or change it in `proposalConfig.js`).
3. If the file isn't added yet, the site gracefully plays the built-in romantic music-box waltz instead — with zero console errors.

### Add couple photos (optional)
1. Place images inside `public/images/` (e.g., `memory-1.jpg`, `memory-2.jpg`).
2. Add them to `media.photos` in `src/data/proposalConfig.js`:
   ```js
   photos: [
     { src: '/images/memory-1.jpg', caption: 'Our favourite evening' },
     { src: '/images/memory-2.jpg', caption: 'Still makes me smile' },
   ],
   ```
   Leave `photos: []` to keep the celebration purely illustrated.

---

## 🚀 Running Locally (Windows PowerShell)

```powershell
git clone https://github.com/Harini-1003/personal.git
cd personal
npm install
npm run dev
```

To test the production build locally:

```powershell
npm run build
npm run preview
```

---

## ☁️ Deploying to Vercel

This project includes a ready-to-use `vercel.json`:

- **Framework Preset:** Vite
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Import `https://github.com/Harini-1003/personal` in [Vercel](https://vercel.com/new) and click **Deploy**. Every push to `main` will automatically redeploy.

---

## ♿ Accessibility & Performance
- Respects `prefers-reduced-motion`.
- Keyboard-navigable buttons with visible focus rings.
- ARIA labels and live announcements for dynamic text.
- Mobile-first responsive layout.
- Zero autoplay errors — audio begins strictly on user interaction.
