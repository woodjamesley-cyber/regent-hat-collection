# Regent Hat Collection — 60 Roblox Hat UGC-ready models + website

60 new hats made from real CC0 3D models on the web, plus the earlier `RegentTopHat.glb` (61 total). The folder is now a complete multi-page static website: one home page and one separate page for each hat.

## Website

| File / folder | Contents |
| --- | --- |
| `index.html` | Home page: search, category filters, all 60 hats, links to each model page |
| `models/` | **60 standalone model pages** — `models/<Name>.html`, one per hat |
| `site.css` / `site.js` | Shared styles and home-page search/filter script |
| `glb/` | 60 final GLB files — each model page links to its own |
| `albedo/` | 60 baked 1024 × 1024 PNG textures (also embedded in each GLB) |
| `previews/` | One 900 × 900 preview per hat (used on cards, pages and as 3D fallback) |
| `sheets/` | Four contact sheets (`sheet_01.jpg` … `sheet_04.jpg`) |
| `manifest.csv` / `manifest.json` | Names, counts, sizes, bounds, sources, checks |
| `SOURCES.txt` | Source page and CC0 license line for every hat |
| `RegentHatCollection_60.zip` | The whole website plus GLBs, textures, previews, sheets, catalog, docs |

Each model page has a live 3D viewer (drag to spin, scroll to zoom, reset button), a preview image, full specs, a quality-check note, source and license details, four import steps, previous/next links and four related hats.

The 3D viewer uses `model-viewer` from jsDelivr. If it cannot load, the preview image still shows. Browsers block local GLB loads from `file://`, so serve the folder over HTTP for the live 3D view:

```bash
cd ugc/collection
python3 -m http.server 3001
# open http://127.0.0.1:3001/index.html
```

## Rules met by every hat

- One mesh, one material, one embedded texture.
- Triangles: 3,510 to 3,960 (limit 4,000).
- Texture: 1024 × 1024 PNG (limit 2048).
- Bounds: X ±1.475, Z ±1.475, Y −0.50 to +1.98 studs (limits: X/Z ±1.5, Y ±2.0).
- Origin = `HatAttachment` point, +Y up, front = −Z.
- No degenerate triangles, unit normals, UVs inside 0–1.
- All 60 GLBs were reloaded and checked after export. All 60 previews were reviewed by eye. Five weak models were removed during review.

Five hats come from Grab3D and keep the source model's open shell edges (28–306 boundary edges). They looked clean from front, back and side views, and their model pages note this. All 55 Mint models are closed after welding.

## Sources and license

- 55 models from Mint (mint.gg), 5 from Grab3D (grab3d.com).
- Every source is CC0 1.0 Universal (public domain): commercial use, edits and resale are allowed; credit is not required.
- Exact source URLs are in `SOURCES.txt`, `manifest.csv` and on each model page.

## Import notes

1. Download a GLB from its model page or from `RegentHatCollection_60.zip`.
2. In Rustudio Web, use **Menu → FILE → Import File / Animation…** and pick the GLB.
3. Wrap the imported mesh as an `Accessory`: rename the MeshPart `Handle`, add an `Attachment` named `HatAttachment` at the origin, set `AccessoryType = Hat`, `CanCollide = false`, `Anchored = false`, `Material = Plastic`, `Transparency = 0`.
4. Place the accessory at the head's `HatAttachment`. The GLB origin is already the attachment point.

## Rebuild scripts

- `../collection_pipeline.py` — weld → decimate → xatlas unwrap → bake → fit → validate (run with `/tmp/ugcvenv/bin/python`).
- `../make_site.py` — builds `index.html` and the 60 pages in `models/`.
- `../finalize_collection.py` — re-check GLBs, build sheets, manifest, sources, the website and the full ZIP.
- Source GLBs were downloaded to `/tmp/mint` and `/tmp/grab3d`; download them again from the URLs in `SOURCES.txt` if you rebuild.
