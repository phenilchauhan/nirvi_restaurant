# Nirvi Kitchen & Bar

Website for Nirvi, a restaurant in Chennai. One page, with a 3D dining table, the menu, the
kitchen, the dining room, bar nights and a table booking that sends a WhatsApp message.

Built by [PRSMC Digital Technologies](https://prsmcdigitaltechnologies.freedev.app).

## Stack

- React 19 + Vite
- framer-motion for the small motion pieces
- lucide-react for icons
- Plain CSS in `src/style.css` (no CSS framework)
- The 3D table is made with CSS 3D transforms only. There is no 3D engine and no WebGL.

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:5173/`.

To make the production build:

```bash
npm run build     # writes to dist/
npm run preview   # serves dist/ for a local check
```

## Deploy on Vercel

1. Push the repo to GitHub.
2. In Vercel, choose **Add New → Project** and import the repo.
3. Keep the preset **Vite**. Build command `npm run build`, output folder `dist`.
4. Deploy.

No environment variables are needed. The site has no backend. The booking form only builds a
text message and opens WhatsApp.

## Edit the content

All text, prices, dishes, offers, nights and contact details are in **`src/data.js`**.

| What you want to change | Where |
| --- | --- |
| Name, address, phone, hours, closed day | `restaurant` |
| WhatsApp number | `restaurant.whatsapp` (digits only, with country code, e.g. `918108789081`) |
| WhatsApp text shown on the page | `restaurant.whatsappDisplay` |
| The 8 signature dishes on the 3D table | `signatureDishes` |
| Order tabs and dishes | `orderTabs`, `orderDishes` |
| Combos and party boxes | `combos` |
| The menu book (chapters, items, prices) | `chapters` |
| Cocktails | `cocktails` |
| Dining room strips, seat zones | `strips`, `zones` |
| Offers | `offers` |
| Bar nights | `nights` |
| Rupee formatting | `money` |

The WhatsApp message helper is `waLink(text)` in the same file. The booking form, the offers and
the nights cards all use it.

## Project layout

```
src/
  main.jsx               app entry
  App.jsx                page shell, header, footer
  data.js                all content and the WhatsApp helper
  style.css              all styles, including the CSS 3D table
  components/
    HeroTable.jsx        the 3D table: drag, arrows, selected dish
    SetYourTable.jsx     "your table" preview with plates and the live ticket
    MenuBook.jsx         the menu view
    Sections.jsx         kitchen, dining, bar nights, offers
    Booking.jsx          date, time, seat, guests, WhatsApp submit
public/img/              room and kitchen photos used on the page
```

## Photos

Room photos live in `public/img/` and load from the site itself. Dish photos are remote links
set in `src/data.js`. To use your own room photos, drop them into `public/img/` and point the
`strips` and `zones` entries at the new file names.

## Notes

- The layout is made for both desktop and a 390 px phone.
- Booking does not save anything. It opens WhatsApp with the details filled in. The restaurant
  confirms from there.
- The footer credit links to PRSMC Digital Technologies.
