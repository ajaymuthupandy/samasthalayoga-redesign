# Samasthala Yoga — Next.js

Redesign of samasthalayoga.com. It keeps the original artwork, the Catamaran and Inter fonts, and the site's blues.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

- **Content and facts:** `lib/site.ts` holds the contact details, course dates, prices, discounts, bank details, nav and videos. `lib/content/` holds the team bios and the FAQ.
- **Images:** `public/images/`, imported through `lib/images.ts`. Run `node scripts/download-assets.mjs` to download them again from the live site.
- **Theme tokens:** the `@theme` block in `app/globals.css`.
- **Mailing list:** the existing Elfsight widget (`components/MailingList.tsx`), so sign-ups still go to the current list.
- **Contact form:** opens the visitor's email app; there's no backend. Set `site.whatsapp` in `lib/site.ts` to add a WhatsApp button.
