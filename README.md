# eBridge service suspension notice

This static site preserves the English eBridge project homepage and adds a standing notice about the suspension of the official hosted cross-chain service. Documentation, audit reports, source repositories, and project information are available from the homepage. GitHub Pages serves the exported `404.html` for missing paths, with the suspension notice and a return link.

## Local development

Use Node.js 22 and install the locked dependencies.

```sh
npm ci
npm run lint
npm run build
npm run typecheck
npm run verify:static
python3 -m http.server 8000 --directory out
```

For a project-path deployment, set `NEXT_PUBLIC_BASE_PATH=/ebridge-landing-page` for both `build` and `verify:static`. For a custom-domain root, leave it empty. A base-path preview must be served under that path. The Python preview serves the home page, while GitHub Pages serves the exported `404.html` for missing paths. The GitHub Actions workflow derives the actual base path from the Pages settings.

## Release

1. The target repository was empty at preparation time. Review the initial commit and initialize the approved default branch. If a default branch already exists by release time, merge through a pull request. Enable GitHub Pages with GitHub Actions as the source in repository Settings → Pages.
2. Confirm the intended custom domain and ownership. Currently `ebridge.exchange`, `www.ebridge.exchange` and `app.ebridge.exchange` resolve to existing Cloudflare IPs. No DNS records are included or modified. Confirm separately how the legacy app domain will serve the notice, since a Pages site cannot replace both hostnames without DNS/redirect configuration.
3. Set the approved custom domain in Pages settings, if applicable. When using GitHub Actions, Pages stores the custom domain in settings, so a checked-in `CNAME` file is not required. Verify DNS against GitHub's official instructions and arrange the cutover with the domain owner. Enable HTTPS when available.
4. Run the **Build and deploy suspension notice** workflow manually from the default branch. Confirm the home, unknown path, and former transaction paths show the notice, and check all intended hostnames and HTTPS.
5. If cutover fails, preserve the service-suspension state by serving the verified static output via the previous hosting setup or correcting Pages configuration. Avoid restoring the active bridge UI.

GitHub Pages documentation: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Local assets

The site was adapted from `eBridgeCrosschain/ebridge-website` at `78334335700697bcc992c893509b6b75daf9401c`. The public production CMS snapshot provides the frozen content in `src/content/home.json` and images in `public/brand/`. The original Poppins fonts and OFL license are in `public/font/`. Builds and page rendering use repository-local inputs.

[Original homepage content comparison](content-review.md)
