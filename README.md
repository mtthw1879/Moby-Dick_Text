# Moby-Dick, or, The Whale

*Herman Melville*

[Contents](CONTENTS.md) · [Front matter](chapter/000-front-matter.md) · [Loomings](chapter/001-loomings.md) · [Epilogue](chapter/136-epilogue.md)

This reading edition contains all 135 chapters, the epilogue, Etymology and Extracts. The numbered Markdown files in [chapter](chapter/) are the editable text. Each chapter begins with one top-level heading. The file numbers 000 and 136 designate the front matter and epilogue.

## Source and editorial record

The reference is the [bundled transcription](2701.txt) of [Project Gutenberg eBook 2701](https://www.gutenberg.org/ebooks/2701), dated January 3, 2009. Keep that file byte-for-byte intact. See the [license](license.txt), [restoration record](RESTORATION.md), [original editing notes](notes.md) and [former introduction](history/original-readme.md).

## Build an offline book

With Node.js 20 or newer and npm, run these commands from the repository root.

```sh
npm install --ignore-scripts
npm test
npm run build
```

Open `dist/Moby-Dick.html` in a browser. The reader includes linked contents, previous and next links, light and dark colors, print styles and the license. It has no external assets or runtime scripts. The build also regenerates [CONTENTS.md](CONTENTS.md).

## Make an edit

Edit a Markdown file, run the checks and inspect the rendered passage. Preserve wording and spelling. Record suspected source errors in [RESTORATION.md](RESTORATION.md) with their source lines. Keep the two trailing spaces on verse lines that require a hard break. Use one blank line between paragraphs.
