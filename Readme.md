# Photomosaic Studio

A browser-based photomosaic maker that rebuilds one main portrait from thousands of small photo tiles. It comes in two versions:

- **2D (`index.html`)**: a flat mosaic with deep zoom. Zoom from the whole portrait down to every individual photo, then export up to 8K.
- **3D (`index-3d.html`)**: the tiles float at different depths in space. Drag to turn the cloud of photos; from one exact angle they line up into the portrait.

Everything runs in the browser. Photos are never uploaded anywhere.

Developed by Zeel.

---

## Folder structure

```
your-folder/
├── index.html        2D mosaic
├── index-3d.html     3D mosaic
├── config.json       default settings for both pages
├── main.png          the main portrait
└── shraddha/         the tile photos (JPG, PNG, WebP, GIF, BMP)
```

Photos are not included. Add your own portrait and tile photos, and use only images you have the right to use.

---

## Running it

The pages need to be opened through a web server; double-clicking `index.html` won't work. Browsers block a page opened from disk from reading `config.json`, `main.png` and the tile folder.

**Locally:**

```bash
cd your-folder
python3 -m http.server 8000
```

Then open:

- 2D: http://localhost:8000/index.html
- 3D: http://localhost:8000/index-3d.html

**Online:** upload the whole folder to any static host (Apache, nginx, GitHub Pages, Netlify, Vercel and so on).

The 3D page loads its 3D engine (three.js) from cdnjs, so it needs an internet connection.

---

## How the tile folder is read

Browsers cannot list a folder's contents on their own, so the pages find the tile photos in one of two ways:

1. **`shraddha/manifest.json`**, if it exists: a list of file names.
   ```json
   ["001.jpg", "002.jpg", "003.jpg"]
   ```
2. **The server's folder listing**: works with `python3 -m http.server`, and with Apache or nginx when folder listing is turned on.

GitHub Pages, Netlify and most hosted services don't list folders, so create a manifest there. To generate one:

```bash
cd shraddha
python3 -c "import os,json;print(json.dumps(sorted(f for f in os.listdir('.') if f.lower().endswith(('.jpg','.jpeg','.png','.webp')))))" > manifest.json
```

Run it again whenever you add or remove photos.

---

## Configuration (`config.json`)

Both pages read the same `config.json`. Any key that is missing or invalid falls back to the built-in default, and values outside their range are clamped to the nearest limit. Key names are not case-sensitive (`showControls`, `show_controls` and `ShowControls` all work), and `//` comments and trailing commas are tolerated.

```json
{
  "mainPortrait": "main.png",
  "tilesFolder": "shraddha",
  "showControls": true,

  "showCredit": true,
  "creditText": "Developed by Zeel",
  "creditLink": "",
  "creditPosition": "top-right",

  "gridColumns": 200,
  "tileDetail": 160,
  "variety": "maximum",
  "noRepeatWithin": 2,

  "portraitTintPercent": 60,
  "tintBlend": "normal",
  "fadeTintOnZoom": true,
  "groutPercent": 1.5,
  "groutPercent3d": "none",

  "depthSpreadPercent": 60,
  "depthStyle": "scatter",
  "snapToPerfectAngle": true,
  "startAtPerfectAngle": false
}
```

### Sources and layout

| Key | Values | Description |
|---|---|---|
| `mainPortrait` | path | The portrait to recreate. It is cropped to 4:5 from the centre. |
| `tilesFolder` | path | Folder containing the tile photos. |
| `showControls` | `true` / `false` | Shows or hides the whole controls panel. When it's hidden, the mosaic fills the screen. |

### Credit

| Key | Values | Description |
|---|---|---|
| `showCredit` | `true` / `false` | Shows or hides the credit label. |
| `creditText` | text | The credit text; it is also used as the page's author tag. |
| `creditLink` | `https://…` or `""` | Makes the credit a link that opens in a new tab. |
| `creditPosition` | `top-right`, `top-left`, `bottom-left`, `bottom-right` | Where the label sits. |

### Building the mosaic

| Key | Values | Description |
|---|---|---|
| `gridColumns` | 40–200 (even) | Number of columns. Rows = columns × 1.25, so 200 gives 200 × 250 = 50,000 tiles. |
| `tileDetail` | `64`, `96`, `128`, `160` | Resolution each tile is stored at. Use 160 for sharp 8K exports. |
| `variety` | `closest`, `balanced`, `maximum`, or 0–3 | Trades the closest colour match against spreading out all your photos. |
| `noRepeatWithin` | 0–4 | Stops the same photo from appearing within N tiles of itself. 0 turns this off. |

### Finish

| Key | Values | Description |
|---|---|---|
| `portraitTintPercent` | 0–60 | How much of the main portrait's colour is washed over the tiles. Higher values make the face clearer from a distance. |
| `tintBlend` | `normal`, `soft-light`, `color`, `overlay` | How the tint mixes with the tiles. |
| `fadeTintOnZoom` | `true` / `false` | Reduces the tint as you zoom in, so each photo shows in its true colours. |
| `groutPercent` | 0–10 or `"none"` | Gap between tiles, as a percentage of the tile size. |
| `groutPercent3d` | 0–10 or `"none"` | 3D page only. Overrides `groutPercent` there. |

### 3D only

| Key | Values | Description |
|---|---|---|
| `depthSpreadPercent` | 0–90 | How deep the cloud of tiles is. 0 is flat. |
| `depthStyle` | `scatter`, `relief` | Random depths, or brighter tiles placed closer for a sculpted look. |
| `snapToPerfectAngle` | `true` / `false` | Eases into perfect alignment when you let go close to it. |
| `startAtPerfectAngle` | `true` / `false` | Opens already aligned instead of as a scattered cloud. |

After editing `config.json`, reload the page. If the file has a formatting error, a red warning appears over the mosaic explaining what's wrong, and the built-in defaults are used.

---

## Using the pages

### 2D (`index.html`)

| Action | How |
|---|---|
| Zoom | Mouse wheel, pinch, double-click (Shift + double-click zooms out), or the + / − buttons |
| Pan | Drag |
| Fit whole portrait | ⤢ button or the `0` key |
| Zoom to a single tile | 1:1 button |
| Jump around | Click or drag on the minimap |
| See which photo a tile is | Hover over it when zoomed in |
| Export | 4K, 6K or 8K PNG, in 4:5 |

### 3D (`index-3d.html`)

| Action | How |
|---|---|
| Turn the cloud | Drag |
| Pan | Right-drag, Shift + drag, or two-finger drag |
| Zoom | Mouse wheel, pinch or double-click. Zooming keeps the alignment. |
| Jump to the perfect angle | ◎ button or the `A` key |
| Side view | ↻ button |
| Save | Saves the current view as a PNG at up to 3× screen resolution |

The readout in the top-left corner shows the zoom level and how many degrees you are from the perfect angle.

---

## Overriding the defaults in the browser

When the controls panel is shown, viewers can pick their own portrait and tile photos. These choices:

- override `mainPortrait` and `tilesFolder` for that browser only;
- are remembered between visits, in the browser's local storage;
- are never uploaded.

**Clear tiles** returns to the default tile folder, and **Reset to default photos** returns to both defaults. When `showControls` is `false`, viewers can't pick photos, so the files named in `config.json` are always used.

---

## Tips for a better likeness

- Use **300 to 2,000 tile photos**, with a good spread of dark, mid-tone and bright shots. A range of brightness matters more than the number of photos.
- Use a main portrait with the **face roughly centred**, since it is cropped to 4:5 from the centre.
- Keep the main portrait out of the tile folder unless you want it used as a tile too.
- A portrait tint of **40–60%** makes the face clearly recognisable from a distance. Turn on fade on zoom so the individual photos still read clearly up close.

---

## Performance notes

- A 200 × 250 grid with 1,000+ photos takes roughly 10–30 seconds to build, and a progress bar shows how far along it is.
- 8K exports need a lot of memory and may fail on phones. Use 4K there.
- In 3D, tiles are drawn at 64 px (32 px with more than 4,096 photos) to fit the graphics card, so they're slightly softer than in 2D at extreme zoom.

---

## Browser support

The pages work in current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. The 3D page needs WebGL.
