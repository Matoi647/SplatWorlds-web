# SplatWorlds GitHub Pages site

This folder contains the self-contained static website built from
`SplatWorlds_website` at commit `30929d4`. It requires no build step on GitHub.

To publish, create a GitHub repository, push this folder to its `main` branch,
then select **Settings → Pages → Deploy from a branch → main / (root)**.
The relative asset paths work for both `<user>.github.io` and project pages at
`<user>.github.io/<repo>/`. `.nojekyll` keeps the generated assets untouched.

To update the site, run `npm run build` in `SplatWorlds_website`, replace this
folder's `index.html` and `assets/` with the new `dist/` output, then commit.
The SPZ scenes and gzip trajectories are already included here.
