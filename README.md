# Regent Hat Collection

Public website: **https://woodjamesley-cyber.github.io/regent-hat-collection/**

This site shows 60 CC0 hats rebuilt as Roblox UGC-ready models. It has one home page and one separate page for each hat.

## Pages

- Home page: https://woodjamesley-cyber.github.io/regent-hat-collection/
- Example hat page: https://woodjamesley-cyber.github.io/regent-hat-collection/models/ArcaneWizardHat.html
- Any hat page: `https://woodjamesley-cyber.github.io/regent-hat-collection/models/<HatName>.html`

Each hat page has a live 3D view, model specs, a GLB download, a texture PNG download, import steps, and source and license notes.

## Files

All website files are on the [gh-pages branch](https://github.com/woodjamesley-cyber/regent-hat-collection/tree/gh-pages):

- `index.html` and `models/` (60 hat pages)
- `glb/`, `albedo/`, `previews/`, `sheets/`, `stats/`
- `site.css`, `site.js`
- `manifest.json`, `manifest.csv`, `SOURCES.txt`, site `README.md`
- `RegentHatCollection_60.zip` (complete site bundle, 80.4 MB)

## Deploy

GitHub Pages serves the deployed site. To deploy again from the files on `gh-pages`, run the **Deploy Regent Hat Collection** workflow manually in the Actions tab.

The 3D view loads `model-viewer` from jsDelivr and works over HTTPS. Each page also shows a preview image.
