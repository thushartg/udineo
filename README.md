# UDINEO business card

## Add your details

Open `card-details.js` in any text editor. Replace the text inside the quotes and keep the quotes and commas in place. Open `index.html` in a browser to preview, then refresh it after each edit.

| Field | What to enter |
| --- | --- |
| `name` | The full name you want shown on the card. |
| `givenName`, `familyName` | Optional first and last name fields for the phone’s Contacts app. |
| `role`, `company` | Your job title and organization. `company` starts as `UDINEO`. |
| `email`, `phone` | The details you want to share publicly. Use a country code for the phone, such as `+1 202 555 0123`. |
| `website`, `linkedin` | Full URLs starting with `https://`. |
| `bio` | An optional short introduction. |

The front shows the UDINEO logo. Tap the card to flip it over and view your details. Add `name` to show **Save contact** on the back, which creates a `.vcf` file visitors can open in their contacts app. Leave unused fields as `""` to hide them.

## Publish on GitHub Pages

1. Create a public GitHub repository, for example `card`.
2. Upload the contents of this folder into the repository root so `index.html` is at the top level. There’s no build step.
3. In **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then select **Save**.
4. Once the site is live, use **Visit site** and copy the HTTPS address. It will look like `https://YOUR-USERNAME.github.io/card/`. Updates to `card-details.js` can be committed to the same repository without changing the site address. [GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Set up the NFC card

In your NFC writer app, choose **URL** or **Website** and write the published HTTPS address to the tag as a URL record. Tap the card with a phone to check that the link opens and **Save contact** offers your contact details. The tag stores the address, so you can edit the card later without rewriting the tag. [Apple’s NFC URL documentation](https://developer.apple.com/documentation/corenfc/adding-support-for-background-tag-reading)
