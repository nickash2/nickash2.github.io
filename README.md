# Nicholas Assiotis

Machine learning projects, publications and blog posts at [nickash.dev](https://nickash.dev). Built with Astro, Tailwind CSS and TypeScript.

## Preview

[OCT classifier on desktop](screenshots/oct-desktop.png) · [OCT classifier on mobile](screenshots/oct-mobile.png)

[![Desktop homepage with the interactive forecast](screenshots/home-desktop.png)](screenshots/home-desktop.png)

| Explore the portfolio | Open a screenshot |
| --- | --- |
| Mobile views | [Homepage](screenshots/home-mobile.png) · [Selected work](screenshots/work-mobile.png) · [Blog](screenshots/blog-mobile.png) |
| Introduction and projects | [About me and selected work](screenshots/about-and-work.png) |
| Projects and research papers | [Selected work and publications](screenshots/work-and-publications.png) |
| Case studies | [Forecasting air pollution](screenshots/air-quality.png) · [Cancer detection with OCT](screenshots/project.png) |
| Blog | [The Illusion of Competence in the Age of AI](screenshots/essay.png) |
| Career and background | [Experience](screenshots/experience.png) · [Education and contact](screenshots/education-and-contact.png) |

The screenshots are captured from the local production build. They stay outside the deployed site.

On the homepage, switch between **NO₂ forecast** and **OCT classifier** beneath the animation. The slider pauses playback so you can examine a particular hour or block. Each view keeps its position when you switch. Both visualizations start paused if your device requests reduced motion.

## Run locally

```sh
npm ci
npm run dev
```

Run `npm run build` and then `npm run preview` to check the static site.

## Update the site

- Edit [the portfolio content](src/config.ts) to change the introduction, projects, publications, experience, education or links. A project’s slug sets its URL under `/work/` and connects it to its publication.
- Add Markdown posts to [the blog collection](src/content/blog/). Posts marked `draft: true` are only visible during local development.
- The [forecast samples](src/lib/forecast.ts) approximate the three prediction curves in [Figure 3 of the paper](https://proceedings.mlr.press/v277/assiotis25a). The homepage animation and project chart use these samples. The surface between the cities is illustrative. See the [original plot](public/figures/no2-forecast-1181.webp) for the comparison with observations.
- The [OCT diagram](src/components/art/DenseNet.astro) shows the output dimensions of the four dense blocks in DenseNet121. The [animation](src/scripts/classifier.ts) uses light to illustrate their order. The highlighted cells are schematic and contain no patient data. The project page includes the [full architecture diagram](public/figures/densenet121-architecture-470.webp) by Jee et al. (2022).
