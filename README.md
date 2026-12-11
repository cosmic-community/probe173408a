# Probe Hello Page
![App Preview](https://imgix.cosmicjs.com/316552b0-f587-11f1-b39f-2dd2794e387b-agent-avatar-6b1c30e1138c9b2bb3434c1a-1797009642303.jpg?w=1200&h=630&fit=crop&auto=format,compress)

A minimal, statically rendered Next.js website for **probe173408a** that displays a single "Hello" page. It is connected to [Cosmic](https://www.cosmicjs.com) so you can add content-driven pages later.

## Features

- Single static page displaying **Hello**
- Responsive, modern design with Tailwind CSS
- Next.js 16 App Router and strict TypeScript
- Cosmic SDK client and typed helpers, ready to use
- Dismissible "Built with Cosmic" badge
- Pre-build type checking

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b1ba28b48ef944d70a17a75&clone_repository=6b1c4d87138c9b2bb3435ca5)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> Build a Next.js application for a website called "probe173408a". The content is managed in Cosmic CMS with the following object types: . Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A single static HTML page that displays Hello

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) via `@cosmicjs/sdk`
- [Bun](https://bun.sh)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed
- A Cosmic bucket (bucket slug, read key, write key)

### Installation

```bash
bun install
```

Set these environment variables in your shell or hosting dashboard:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

Then run:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the page.

## Cosmic SDK Examples

Fetch objects from a Server Component (never from client components):

```typescript
import { cosmic, hasStatus } from '@/lib/cosmic'

export async function getPosts() {
  try {
    const { objects } = await cosmic.objects
      .find({ type: 'posts' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return objects
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw error
  }
}
```

## Cosmic CMS Integration

Your bucket currently has no object types, so this site has no content-driven pages. Once you add object types in the [Cosmic dashboard](https://www.cosmicjs.com/docs), define matching interfaces in `types.ts` and fetch them server-side with the client in `lib/cosmic.ts`. See the [Cosmic docs](https://www.cosmicjs.com/docs) for more.

## Deployment Options

### Vercel

1. Push this repository to GitHub.
2. Import it in [Vercel](https://vercel.com).
3. Add `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in Project Settings → Environment Variables.
4. Deploy.

### Netlify

1. Connect the repository in [Netlify](https://www.netlify.com).
2. Build command: `bun run build`
3. Add the same environment variables in Site Settings.
4. Deploy.
<!-- README_END -->