# Nitya Goel — Personal Portfolio

A responsive, single-page personal portfolio built with plain HTML, CSS and vanilla JavaScript. Project cards open accessible detail dialogs, and verified public repositories are linked directly from those dialogs. No build tools or package installation are required.

## Run it locally

1. Unzip the folder.
2. Open `index.html` in Chrome, Edge or Firefox.
3. For a local development server, open the folder in VS Code and use the **Live Server** extension, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Project interactions

- Select a project card to open its detail panel.
- Use Enter or Space when a project card has keyboard focus.
- Close a detail panel with the close button, Escape, the dimmed backdrop, or the Back to portfolio control.
- Use the GitHub action in the detail panel to open the matching public repository where one has been confirmed.

## Before the interview

- Open the portfolio and test each project card and category filter.
- Check the GitHub repositories and confirm each project's current implementation and your contribution.
- The repository READMEs currently describe the Research Paper Assistant as a local Ollama/Qwen3 + FAISS pipeline, while the repository's short About description mentions Gemini. Confirm which version you want to discuss before the interview and align the README/project description accordingly.
- The Fake News Detector README reports approximately 98% test accuracy. Be ready to explain the dataset, train/test split, evaluation metric and how you obtained that figure.
- Only describe demos as live if you have deployed them. The linked GitHub actions open source repositories, not hosted app demos.

## Publish with GitHub Pages

1. Create a public repository named `goelnitya07.github.io` (if the name is available), or use an existing personal-site repository.
2. Upload the contents of this folder — `index.html`, `styles.css`, `script.js` and `README.md` — to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. GitHub Pages will show the published URL in the Pages section once deployment is complete.

The page uses Google Fonts when an internet connection is available and falls back to system fonts otherwise.
