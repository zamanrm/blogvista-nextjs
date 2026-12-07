# BlogVista

BlogVista is a responsive blog landing page built with Next.js, React, and Tailwind CSS. It includes a searchable collection of sample stories and follows the supplied BlogVista design brief.

## Features

- Responsive header with logo, navigation, search, and mobile menu
- Hero section with welcome copy and an Explore Blogs link
- Four sample blog cards with images, categories, titles, descriptions, dates, and reading times
- Client-side search across story titles, descriptions, and categories
- Newsletter signup form with demo-only confirmation feedback
- Footer with quick links and social links

The newsletter form is a front-end demo; it does not save addresses or connect to a mailing-list provider. Update the sample social and contact links before publishing.

## Tech stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- JavaScript / JSX for the UI, with TypeScript data types for blog content

## Getting started

Requires Node.js 20.9 or later.

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful project checks:

```bash
npm run lint
npm run build
npm start
```

Run `npm start` after creating a production build with `npm run build`.

## Project structure

```text
src/
  app/
    globals.css       Tailwind import and global theme
    layout.jsx        Root layout and page metadata
    page.jsx          BlogVista homepage
  components/
    blog-explorer.jsx Searchable blog-card list
    newsletter-form.jsx Newsletter signup demo
    site-footer.jsx   Footer
    site-header.jsx   Header, navigation, and search
  lib/
    blogs.ts          Sample blog posts and TypeScript type
```

Edit `src/lib/blogs.ts` to change the sample stories. Images currently use Unsplash URLs; `next.config.ts` allows optimized images from `images.unsplash.com`.