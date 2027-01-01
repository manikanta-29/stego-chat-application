# StegoChat · Image-based messaging

A React and TypeScript chat prototype that carries hidden text in an image. Supabase supports the chat application. The image utility works with the least significant bits of pixel values.

This is a [fork of PavanSuryaChintada/stego-chat-application](https://github.com/PavanSuryaChintada/stego-chat-application). The original history is intact. This guide documents the root application and adds a manual verification plan.

## My contribution to this fork

I added [image dimension checks](src/utils/steganography.ts) before canvas allocation and when loading a preview. A 16 megapixel RGBA canvas alone takes about 64 MB. The check limits each side to 8192 pixels and the total to 16 megapixels. The browser still decodes the file first, so this only bounds subsequent canvas work.

Run the [boundary tests](src/utils/image-size.test.mjs) with Node 24 using `node --test src/utils/image-size.test.mjs`. They exercise 12 inputs including an exact limit, invalid numbers and oversized images.

## Code tour

- [Chat interface](src/components/) handles the conversation and message controls.
- [Stego dialog](src/components/StegoModal.tsx) connects image selection with the message workflow.
- [Image utility](src/utils/steganography.ts) handles payload structure, embedding and extraction.
- [Supabase files](supabase/) describe the backend setup. [Screenshots](docs/screenshots/) show the interface.

## Start from the repository root

Use the root [package.json](package.json) and lockfile. The nested stego-chat-app directory is a separate copy.

1. Install Node.js and run `npm ci`.
2. Create a development Supabase project following the [original setup notes](UPSTREAM.md). Copy `.env.example` to `.env` and set the project URL and publishable client key. Never place a service-role secret in the client.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run lint` and `npm run build` to check the client.

## Manual verification plan

| Input | What to check |
| --- | --- |
| Short synthetic message and a lossless image | Recover the same text after saving and reopening the image |
| Blank message or insufficient image capacity | Show a useful validation error |
| Image without a payload | Avoid displaying unrelated content as a message |
| Recompressed copy | Report an unreadable payload clearly |

These checks are suggestions, not recorded test results. Image transformations can change the stored bits. Hiding a message does not guarantee confidentiality. Use non-sensitive test messages only.

[Security notes](SECURITY.md) · [Deployment](DEPLOYMENT.md) · [Change history](CHANGELOG.md)
