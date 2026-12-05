# Personal Portfolio Website

A clean, responsive, high-profile personal portfolio website built with zero-dependency HTML5, CSS3, and Vanilla JavaScript. Ready to host for **free** on **GitHub Pages** or **Vercel**.

## Features

- **Bio, Skills & Highlights**: Hero section with availability badge, About Me section with key metrics, and categorized Technical Skills.
- **Project Showcase with Dual Redirects**: Every project card includes direct **GitHub Repo** and **Live Website** buttons (`target="_blank" rel="noopener noreferrer"`), plus category filtering.
- **Built-in Customizer & Project Uploader**: Click **Customize** (or **Add Project**) right on the website to add new projects, edit your bio/profile, and export an updated `js/portfolio-data.js` file.
- **Dark & Light Mode**: Automatically respects system preferences with a persistent toggle.
- **Zero Build Step**: Works immediately by opening `index.html` or pushing directly to GitHub Pages / Vercel.

## How to Customize

### Option 1: Using the Built-in UI (Fastest)
1. Open `index.html` in your browser.
2. Click **Customize** in the top navigation bar (or **Add Project** in the Projects section).
3. Add your projects (with GitHub Repo URL and Live Website URL) and edit your bio, name, role, and social links.
4. Go to the **Publish / Export** tab and click **Download portfolio-data.js**.
5. Replace `js/portfolio-data.js` in this folder with the downloaded file.

### Option 2: Editing `js/portfolio-data.js` Directly
Open `js/portfolio-data.js` in any code editor and update:
- `profile`: Your `name`, `role`, `tagline`, `location`, `email`, `resumeUrl`, and optional `avatarUrl`.
- `about`: Your `paragraphs` and `highlights`.
- `socials`: Your GitHub, LinkedIn, X/Twitter, and Email links.
- `skills`: Your skill categories and items.
- `projects`: Array of projects, each with `title`, `category`, `year`, `description`, `tech`, `githubUrl`, and `liveUrl`.

---

## Deploy for Free

### Option A: GitHub Pages
1. Create a new repository on GitHub (e.g. `portfolio` or `<your-username>.github.io`).
2. Push all files in this folder (`index.html`, `css/`, `js/`, `README.md`) to the `main` branch.
3. On GitHub, go to **Settings → Pages**.
4. Under **Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your site will be live in ~1 minute at `https://<your-username>.github.io/<repo-name>/`.

### Option B: Vercel
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your repository.
3. Leave the Framework Preset as **Other** (no build command needed) and click **Deploy**.
4. Or deploy directly from the terminal using Vercel CLI:
   ```bash
   npx vercel --prod
   ```
