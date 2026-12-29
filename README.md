# Sunroom

Explore four residential buildings in a browser, from an estate overview to a first-person walkthrough. Sunroom 6.0 supports static hosting and standalone offline exports.

![Sunroom estate with lit windows, headlights and street lamps](media/estate.jpg)

[Live demo](https://sunroom-estate-6.luminoussandpiper128.chatgpt.site/) · [30-second video](media/showcase.mp4)

## Run locally

With Node.js 18 or newer, run this command from the repository root.

```sh
node build.js
```

Open **dist/index.html** in Chrome or Edge. This file includes everything needed to run offline. Rebuild it after editing the source. No npm packages are required.

For development, serve the repository root with any static HTTP server, for example `python -m http.server 8000 --bind 127.0.0.1`, then open [localhost:8000](http://localhost:8000). The source page needs HTTP to read its separate files. WebGL 2 enables full lighting effects. Software rendering uses simpler lighting.

## Try a tour

1. Select the moon to enter night mode. Drag to orbit the estate and scroll to zoom.
2. Open Aria Heights to pick one of seven floors, or select Neem Cottage to see a single-storey home.
3. Drag the time slider to explore the changing daylight. Select **Walkthrough**, use **WASD** to move and the mouse to look around. Press **Esc** to release the pointer.
4. Open **Properties** and select the hearts on two or three listings. Choose **Compare** to see pricing, floor area and other differences.

![Neem Cottage floor view after dark](media/cottage.jpg)

## Project files

| Path | Contents |
| --- | --- |
| `index.html` | Page markup and controls |
| `css/` | Base styles, estate, listings and themes |
| `src/start.js`, `src/assemble.js` | Browser startup and shared offline assembly |
| `src/architecture.js`, `src/estate.js`, `src/furniture.js` | Building meshes, grounds, cars and objects |
| `src/renderer.js`, `src/shaders.js`, `src/lighting.js` | WebGL rendering, materials, light and shadow |
| `src/listings.js`, `src/workspace.js`, `src/tours.js` | Listing data, comparison tools and tours |
| `assets/`, `data/` | Images, floor plan, font, WebAssembly binary and demo JSON |
| `media/` | README screenshots and video |
| `build.js` | Generates the standalone HTML in the ignored dist folder |

The JavaScript files listed in `src/order.json` share a private scope. Keep their order when adding files. Both startup paths embed the assets at runtime or build time so downloaded tours remain portable. Third-party notices are in `THIRD_PARTY_NOTICES.txt` and included in the offline build.

Sample listings use fictional prices and availability. The lighting is a visual simulation. Saved changes stay in browser storage.
