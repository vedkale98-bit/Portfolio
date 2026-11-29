# Ved Jitendra Kale — Portfolio

React + TypeScript + Tailwind CSS + Framer Motion + Lucide, built with Vite.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit your content

All text lives in `src/data.ts` (links, skills, projects, milestones). Components only render it.

## Notes

- Your photo is at `public/ved.jpg`. Replace the file to change it; if it is missing the hero shows a "VK" monogram.
- Project cards link to your GitHub profile. Add a `repo` URL per project in `src/data.ts` and point the card link at it when the repos are public.
- The contact form validates on the client and shows a toast, but does not send email. Connect Formspree, EmailJS, or your own endpoint inside `onSubmit` in `src/components/Contact.tsx`.
