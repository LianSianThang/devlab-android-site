# DevLab website

Mobile-first Next.js App Router website for DevLab for Android. The page links to the signed APK attached to the `v0.1.37` GitHub release in this repository.

## Run locally

- `npm install`
- `npm run dev`

## Build

- `npm run build`
- `npm start`

The landing page only advertises features present in the Android project. The release page includes the APK SHA-256 checksum. Deployments are manual; this repository does not include GitHub Actions or other CI/CD automation.

## Manual Vercel deployment

Import this repository in Vercel or use the Vercel CLI. Keep the framework preset set to Next.js, with the project root at this directory. Deployments are intentionally manual.
