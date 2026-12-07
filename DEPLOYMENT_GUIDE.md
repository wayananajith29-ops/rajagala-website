# Publish the exhibition website

## GitHub Pages

1. Extract the ZIP. Open the **rediscover-rajagala** folder and make sure you can see **index.html**, the other HTML pages and the **assets**, **css**, **data** and **js** folders.
2. Create a GitHub account and verify the email address. Sign in when you are ready to publish. [GitHub sign-up](https://github.com/signup)
3. Choose **New repository**. Use the name `rediscover-rajagala` or another exhibition name. Choose **Public** for GitHub Pages on GitHub Free. Review the files for personal information before uploading. [New repository](https://github.com/new)
4. Open the repository and choose **Add file → Upload files**, or the upload link in an empty repository. Upload the *contents* of the extracted folder so that **index.html** appears at the root. In a desktop browser, drag the top-level files and folders from your file manager. Use the file manager’s show-hidden-files setting to include **.nojekyll**. If it is missing, use **Add file → Create new file**, name it `.nojekyll`, and commit the empty file. Commit the upload to **main**.
5. Go to **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, the **main** branch and **/ (root)**. Click **Save**. [Choosing a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
6. Return to **Settings → Pages** after GitHub finishes. Use **Visit site** and copy the address. A project site address usually looks like `https://your-user.github.io/rediscover-rajagala/`.
7. Open the live address on a phone. Change language, open the planner, use the gallery and check the source links. If you need rich social previews, set the `og:image` metadata in each HTML file to the full public HTTPS image URL after publishing. Internal navigation stays relative.
8. To update it later, change the local file and upload the replacement to the same path in the repository. GitHub will republish after you commit. Confirm the refreshed site on a phone before printing materials.
9. For the exhibition QR code, copy the final HTTPS address. In desktop Chrome, open the live site and use **Cast, save and share → Create QR code** if available, then download the image. Add the title and readable short address to the poster. Test the printed QR code on at least two phones and in exhibition lighting. [Chrome QR instructions](https://support.google.com/chrome/answer/10051760)

## Cloudflare Pages

1. In the Cloudflare dashboard, open **Workers & Pages** and create a **Pages** project.
2. Choose **Direct Upload** and upload the extracted website folder containing **index.html**. You can also connect a Git repository, leave the build command blank, use no framework and select the repository root as the output directory.
3. After deployment, open the assigned **pages.dev** address and repeat the mobile and link checks above. [Cloudflare static HTML guide](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/), [Cloudflare Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## Optional Google Sites embed

Google Sites embeds an already hosted site. It cannot directly host this custom folder of HTML, CSS and JavaScript. On a Google Sites page, choose **Insert → Embed → By URL**, paste the published site URL and allow room for navigation and scrolling. Include a normal link to the standalone site for mobile visitors. If an embed is blocked or too small, use the link. [Google Sites embed instructions](https://support.google.com/sites/answer/90569)

## Exhibition setup

- Before sharing the site publicly, obtain the project owner’s approval and review contact details, photo credits and external forms.
- To use live feedback, connect the approved respondent URL in **data/config.js**, then check that permissions allow the intended audience to reach the form. Tour interest has its own optional field.
- Use published HTTPS to test supported AR devices and native share. Test OpenStreetMap street tiles, external video and Google Forms on the exhibition network. The bundled site, location pins and educational activities can be demonstrated from the local folder via a local web server.

## V3.0 production archive

Extract **Rediscover-Rajagala-V3.0-Premium-Heritage-Edition.zip**. The archive root is the static document root and contains **index.html**, **404.html**, **.nojekyll**, and the asset and script directories. Upload the contents of that root together. The comparison and verification bundle is separate from the deployment package.

Run a local check from the extracted root with `python3 -m http.server 8100 --bind 127.0.0.1` and visit the local server on port 8100. View both language modes, follow a deep link such as `discover.html#references`, and check an itinerary or certificate in print preview.
