# Sunroom

Explore four residential buildings in a browser, from an estate overview to a first-person walkthrough. Sunroom 6.0 runs from a single HTML file with embedded assets.

![Sunroom estate with lit windows, headlights and street lamps](media/estate.jpg)

[Live demo](https://sunroom-estate-6.luminoussandpiper128.chatgpt.site/) · [30-second video](media/showcase.mp4)

## Run locally

Download the repository, extract it and open `index.html` in Chrome or Edge. No build step or server is required. WebGL 2 enables the full lighting effects. The software renderer uses simplified lighting.

## Try a tour

1. Select the moon to enter night mode. Drag to orbit the estate and scroll to zoom.
2. Open Aria Heights to pick one of seven floors, or select Neem Cottage to see a single-storey home.
3. Drag the time slider to explore the changing daylight. Select **Walkthrough**, use **WASD** to move and the mouse to look around. Press **Esc** to release the pointer.
4. Open **Properties** and select the hearts on two or three listings. Choose **Compare** to see pricing, floor area and other differences.

![Neem Cottage floor view after dark](media/cottage.jpg)

## Project files

- `index.html` contains the interface, 3D renderer, models and embedded dependencies.
- `media/` contains the screenshots and demo video. These files are optional for running the app.

Sample listings use fictional prices and availability. The lighting is a visual simulation. Saved changes stay in browser storage. Embedded third-party notices are included in the HTML.
