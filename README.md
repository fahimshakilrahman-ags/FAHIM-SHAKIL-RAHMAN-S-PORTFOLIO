# Fahim Shakil Rahman — Personal Portfolio

A responsive, single-page portfolio built with plain HTML, CSS and JavaScript. No build tools, paid services, or framework required.

## Files

```text
fahim-rahman-portfolio/
├── index.html
├── styles.css
├── app.js
├── content.js                 # Edit this file for almost all portfolio content
├── README.md
└── assets/
    ├── Fahim-Shakil-Rahman-CV.docx
    ├── gallery-fieldwork.jpg   # Add your own image (optional)
    ├── gallery-poster.jpg      # Add your own image (optional)
    ├── gallery-campus.jpg      # Add your own image (optional)
    └── certificates/           # Add certificate PDFs/images here
```

## Run locally

1. Download and unzip the project.
2. Open `index.html` in Chrome, Edge, Firefox, or Safari.
3. Internet access is needed for Google Fonts and the QR-code library CDN. The portfolio content itself is local.

## Edit your information

The hero section includes a **Download CV** link. Replace the file in `assets/` and update `site.cvFile` in `content.js` if you upload a newer CV. The current uploaded CV was provided as a Word document (`.docx`), so that is the downloadable format included here.


Open **`content.js`** in Notepad, VS Code, or another text editor. This is the main editable content file.

- **Personal details:** edit `profile` (name, headline, intro, study focus, location).
- **Contact and links:** edit `contact`. Replace every `[YOUR-...]` placeholder with your real profile URL / ORCID ID. Email, phone and address currently come from the supplied CV.
- **Education:** edit the `education` array.
- **Skills:** edit the `skills` array; add/remove skill names.
- **Experience:** edit the `experience` array. Verify the ResearchOrbit dates and fill in `[ADD DATES]` if you know them.
- **Research projects:** edit the `projects` array. The project summaries are short portfolio descriptions of titles in the CV; update them if you have final abstracts or publication links.
- **Publications:** edit `publications`. Add publication status, journal, DOI, co-authors and links only when verified.
- **Awards:** edit `awards`.
- **Certifications:** edit `certifications`. The CV lists certificate names but does not include certificate scan files; upload scans into `assets/certificates/` and add them to the `certificates` array if you want a certificate-download gallery.
- **Gallery:** put image files in `assets/`, then edit the `gallery` array with the exact file path, title, category and accurate alt text.
- **Videos:** paste the YouTube video ID into `youtubeId`. Example: for `https://www.youtube.com/watch?v=AbCdEf12345`, use `AbCdEf12345`.
- **QR code:** after deployment, replace `site.publicUrl` with the full public URL, including `https://`. The QR code and PNG download will then point to your live site.

To add an item, copy one existing object in its array and edit the values. To remove an item, delete that object and tidy the comma. Keep quotation marks and commas in valid JavaScript format.

## Free hosting: GitHub Pages

1. Create or sign in to a free GitHub account.
2. Create a **public** repository, for example `fahim-rahman-portfolio`.
3. Upload the contents of this folder to the repository's root (upload `index.html`, `styles.css`, `app.js`, `content.js`, `README.md`, and the `assets` folder—not the enclosing folder itself).
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then click **Save**.
7. Wait for GitHub Pages to publish. The URL will usually be:
   `https://fahimshakilrahman-ags.github.io/fahim-rahman-portfolio/`
8. Copy that exact URL into `site.publicUrl` in `content.js`, save, and upload/commit the updated file. GitHub Pages will update automatically.

Your repository must be public for free GitHub Pages on the standard free plan. Do not upload private documents, personal data you do not want public, or certificates containing sensitive information.

## Updating later

1. Edit `content.js` on your computer.
2. Add/remove image, video or certificate files in `assets/` as needed.
3. Upload the changed files to the same GitHub repository (or edit `content.js` directly on GitHub).
4. Commit the changes. GitHub Pages republishes automatically.

## QR code

The QR code is generated in the browser from `site.publicUrl` in `content.js`; no paid QR service is used. After the public URL is set and the updated site is published, open the live site and use **Download QR image** in the contact section. Test the PNG with a phone before printing it. For print, use a high-resolution export if you need a very large QR; the built-in PNG is intended for normal CV/business-card placement.

## Important content notes

- The source CV was supplied as a Word document (`.docx`), not a PDF. The portfolio facts were transcribed from that CV.
- The CV provides labels for LinkedIn, ORCID, ResearchGate and GitHub, but no actual profile URLs/ORCID number. These remain explicit placeholders.
- The CV does not provide Facebook URL, publication DOI/journal/status details, certificate scans, gallery images, video URLs, or detailed descriptions for separate field projects. Add only verified information.
- The ResearchOrbit role has no dates in the CV; its date is marked `[ADD DATES]`.
- Your CV lists “Conference Paper 01/02/03” without titles or bibliographic information; these were not presented as named publications.
- Review all details before publishing, especially contact details and postal address, because a public portfolio is visible to anyone.


## Latest personalisation update

- The header now displays the full name **FAHIM SHAKIL RAHMAN**.
- The abstract geometric hero artwork has been replaced with an original anime-style agricultural researcher illustration at `assets/fahim-agriculturist-anime.png`.
- The hero headline and introduction now emphasize research, sustainable agriculture, and the user's research interest.
- A direct CV download link is included in the hero.
- To replace the anime artwork later, overwrite `assets/fahim-agriculturist-anime.png` with another image using the same filename, or update the image path in `index.html`.

## Editing the live website

For ordinary text edits, open `content.js` and change the relevant values. For the name shown in the top navigation, edit the brand text in `index.html`. For the hero illustration, replace the image file in `assets/`. After editing, upload the changed file(s) to the same GitHub repository and commit the changes. GitHub Pages will publish the update automatically.
