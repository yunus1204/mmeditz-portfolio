# MMeditz - Professional Video Editing Portfolio

A modern, conversion-focused portfolio website for MMeditz video editing service.

## Features

✨ **Complete Portfolio Site**
- Home page with hero, portfolio grid, services preview, pricing teaser
- Portfolio page with all 9 videos and category filters
- Services page with detailed descriptions
- Pricing page with clear pricing cards and FAQ
- Reviews/Testimonials page with feedback form
- Contact page with booking form

🎥 **Video Management**
- Google Drive video embedding with fallback links
- Portfolio items organized by categories
- Easy config-based updates

📱 **Contact & Conversion**
- Dual WhatsApp numbers with selector
- Pre-filled WhatsApp messages
- Email links and call buttons
- Floating WhatsApp button on every page
- Sticky header with CTAs

🎨 **Design**
- Premium dark theme with vibrant cyan accent
- Fully responsive mobile-first design
- Smooth animations and transitions
- Accessibility-first approach

## Installation

### Option 1: Using shadcn CLI (Recommended)

```bash
npx shadcn-cli@latest init my-mmeditz-app
cd my-mmeditz-app
npx create-next-app@latest . --typescript --tailwind
# Copy all files from this project
npm install
npm run dev
```

### Option 2: Manual Setup

```bash
# Clone or download this repository
npm install
npm run dev
```

Visit `http://localhost:3000` to see the site.

## Customization

### 1. **Update Brand Details** (`lib/config.ts`)

All content lives in one config file for easy updates:

```typescript
export const brandConfig = {
  name: "MMeditz",
  tagline: "Your tagline here",
  contact: {
    whatsapp: ["+91 XXXXXXXXXX", "+91 XXXXXXXXXX"],
    email: ["your@email.com", "another@email.com"],
    // ... rest of config
  },
  // ... pricing, services, etc.
};
```

### 2. **Update Portfolio Videos**

Edit the `portfolioItems` array in `lib/config.ts`:

```typescript
export const portfolioItems = [
  {
    id: 1,
    title: "Your Video Title",
    category: "personal", // Match category IDs
    duration: "45s",
    description: "Video description",
    thumbnail: "/placeholder.svg?height=300&width=400",
    videoUrl: "https://drive.google.com/file/d/YOUR_FILE_ID/preview",
    platform: "Drive",
  },
  // ... more videos
];
```

**Replacing Google Drive links with YouTube/Instagram later:**
- Update `videoUrl` to the YouTube/Instagram embed link
- Change `platform` to "YouTube" or "Instagram"
- The video modal will handle different embed types

### 3. **Update Testimonials**

Edit `testimonials` array in `lib/config.ts`:

```typescript
export const testimonials = [
  {
    id: 1,
    name: "Client Name",
    role: "Their Role",
    message: "Their testimonial text here",
    rating: 5,
  },
  // ... more testimonials
];
```

### 4. **Update FAQ**

Edit `faqData` array in `lib/config.ts`:

```typescript
export const faqData = [
  {
    question: "Your question here?",
    answer: "Your answer here.",
  },
  // ... more FAQs
];
```

### 5. **Customize Colors**

Edit `app/globals.css` to change the color scheme:

```css
@theme inline {
  --color-background: #0f172a; /* Change background color */
  --color-accent: #06b6d4; /* Change accent color */
  /* ... more theme tokens */
}
```

### 6. **Update Contact Information**

Contact details are automatically synced from `brandConfig.contact`. Update once in `lib/config.ts`, and it appears everywhere.

## How Videos Are Embedded

### Google Drive Videos (Current)

Videos from Google Drive are embedded with:
- Preview/thumbnail display
- "Open in Drive" button
- "Get this style" pre-filled WhatsApp button
- Responsive modal player

**Note:** Google Drive embeds have preview restrictions. Users can open links in new tab to view.

### Migrating to YouTube/Instagram (Later)

When you're ready to move social content:

1. Upload videos to YouTube or Instagram
2. Get the video URL or embed code
3. Update `videoUrl` in portfolio items
4. Change `platform` to "YouTube" or "Instagram"
5. The component automatically handles the new embed type

Example transition:
```typescript
// Before (Google Drive)
videoUrl: "https://drive.google.com/file/d/FILE_ID/preview"
platform: "Drive"

// After (YouTube)
videoUrl: "https://www.youtube.com/embed/VIDEO_ID"
platform: "YouTube"

// Or (Instagram)
videoUrl: "https://www.instagram.com/reel/VIDEO_ID/embed"
platform: "Instagram"
```

## Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Your site will be live in seconds!

### Deploy to other platforms

The project works with any Node.js hosting:
- Netlify
- AWS Amplify
- Heroku
- DigitalOcean
- etc.

## Project Structure

```
.
├── app/
│   ├── layout.tsx           # Root layout with header/footer
│   ├── globals.css          # Global styles & theme tokens
│   ├── page.tsx             # Home page
│   ├── portfolio/           # Portfolio page
│   ├── services/            # Services page
│   ├── pricing/             # Pricing page
│   ├── reviews/             # Reviews/testimonials page
│   └── contact/             # Contact page
├── components/
│   ├── header.tsx           # Sticky header with navigation
│   ├── footer.tsx           # Footer with contact links
│   ├── floating-whatsapp.tsx # Floating WhatsApp button
│   ├── portfolio-grid.tsx   # Video grid with filters
│   └── video-modal.tsx      # Video preview modal
├── lib/
│   ├── config.ts            # ALL EDITABLE CONTENT HERE
│   └── whatsapp.ts          # WhatsApp link generation utilities
└── public/                  # Static assets

```

## Key Features Explained

### WhatsApp Integration

All WhatsApp links are generated from `lib/whatsapp.ts`:

```typescript
// Generate pre-filled message
const message = generateWhatsAppMessage(duration, category, videoTitle, notes, link);

// Get clickable WhatsApp link
const link = getWhatsAppLink(phoneNumber, message);
```

### Portfolio Filtering

The portfolio grid (`components/portfolio-grid.tsx`) supports:
- All categories view
- Single category filter
- Responsive grid (1, 2, 3 columns)
- Modal video preview

### Mobile Responsive

All pages are mobile-first and fully responsive:
- Mobile: Single column
- Tablet: 2 columns
- Desktop: 3 columns (for portfolios)

## SEO

The site includes:
- Meta tags and descriptions
- Open Graph images
- Semantic HTML
- Mobile viewport settings

Update metadata in `app/layout.tsx` for custom titles and descriptions.

## Performance

✅ Lazy-loaded video modals  
✅ Optimized images with placeholder SVGs  
✅ No heavy dependencies  
✅ Fast load times  

## Browser Support

Works on all modern browsers:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Troubleshooting

### Videos Not Loading

1. Check Google Drive link is publicly shared
2. Ensure file ID in URL is correct
3. Try opening the Drive link directly in browser

### WhatsApp Links Not Working

1. Ensure phone numbers have country code (+91 for India)
2. Check phone numbers don't have spaces/hyphens
3. Test link in browser's address bar

### Styling Issues

1. Clear Next.js cache: `rm -rf .next`
2. Reinstall dependencies: `npm install`
3. Run dev server: `npm run dev`

## Support

For issues or questions:
- Check the config file (`lib/config.ts`)
- Review commented sections in components
- Test WhatsApp links manually
- Ensure all URLs are publicly accessible

## License

This project is built for MMeditz. Feel free to customize!

---

**Made with ❤️ for MMeditz**
