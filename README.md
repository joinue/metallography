# Metallography.org

Free educational resources and guides for metallographic sample preparation. This site serves as a content hub and lead generation funnel for metallographic.com and shop.metallographic.com.

## Purpose

- **Educational Content Hub**: Provide free, comprehensive guides and resources
- **SEO & Lead Generation**: Attract organic traffic through valuable content
- **Conversion Funnel**: Guide users to materialsprep.com, shop.metallographic.com, and metallographic.com

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **SEO Optimized** - Built-in metadata and optimization

## Getting Started

### Installation

```bash
npm install
```

No environment variables or database are required.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with header/footer
│   ├── page.tsx             # Homepage
│   ├── guides/              # Guide pages
│   ├── resources/           # Resource downloads
│   ├── tools/               # Tools and calculators
│   └── blog/                # Blog articles
├── content/blog/            # Blog posts (markdown)
├── data/                    # Materials, standards, guides, glossary
├── lib/content.ts           # Materials and standards data layer
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Site footer
│   ├── CTA.tsx              # Call-to-action component
│   └── ProductLink.tsx      # Product recommendation component
└── public/                  # Static assets
```

## Editing Content

All content lives in this repo, and changes go live when they reach `master`.

- **Blog posts**: add a markdown file to `content/blog/` (see its README)
- **Materials**: edit `data/materials.json`
- **Standards**: edit `data/standards.json`

Records appear on the site in file order, and only when `status` is `published`.

## Key Features

- **Responsive Design**: Mobile-first, works on all devices
- **SEO Optimized**: Metadata, structured content, semantic HTML
- **Conversion Elements**: CTAs, product links
- **Cross-linking**: Integration with materialsprep.com and shop.metallographic.com

## Content Strategy

### Guides
- Step-by-step tutorials
- Material-specific preparation methods
- Process guides (grinding, polishing, etching)
- Troubleshooting guides

### Resources
- Downloadable PDFs
- Checklists
- Reference charts
- Quick reference guides

### Tools
- Grit size converters
- Time calculators
- Etchant selectors
- Links to materialsprep.com

### Blog
- Tips and techniques
- Industry news
- Best practices
- Case studies

## Conversion Strategy

1. **Soft CTAs**: Educational content with natural product mentions
2. **Procedure Tool**: Links to materialsprep.com for practical application
3. **Product Recommendations**: Contextual product links within guides
4. **Shop Links**: Clear navigation to shop.metallographic.com

## Deployment

This site can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Any static hosting** (after `npm run build`)

## Next Steps

1. Add more guide content
2. Create downloadable resources
3. Build out tool calculators
4. Add blog content
5. Set up analytics
6. Create more sample content pages

## License

Proprietary - All rights reserved

