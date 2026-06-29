# CNBC Design System Case Study

A senior-level design systems portfolio case study built with React, Vite, Tailwind CSS (v4), and Framer Motion.

## Development
Run the development server locally:
```bash
npm install
npm run dev
```

## Deployment to Netlify

This project is configured as a standard Vite application and is ready for easy deployment on Netlify.

1. **Connect Repository:** Push this codebase to a GitHub/GitLab/Bitbucket repository.
2. **Import Project:** In your Netlify dashboard, click "Add new site" > "Import an existing project".
3. **Configure Build Settings:**
   - **Base directory:** (leave empty)
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. **Deploy:** Click "Deploy site". Netlify will automatically build and publish the site.

_Note: If you are using React Router later, remember to configure Netlify to redirect all routes to `index.html` by adding a `_redirects` file in the `public` folder with the content: `/* /index.html 200`_
