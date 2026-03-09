# God Mode (Palantir)

**God Mode (Palantir)** is a web piece that plays a music video with a scrolling ticker of lyrics addressing surveillance, prediction, and power. **Click the center of the video** to open the [Palantir (Wikipedia)](https://en.wikipedia.org/wiki/Palantir) page. Press **Spacebar** to start or pause; **F** to toggle fullscreen. Minimal layout—no other links.

## Live App

**[View Live →](https://marlonbarrios.github.io/god_mode_palantir/)**

## Description

Video and scrolling ticker move in sync. The ticker displays the lyrics (Predict. Punish. Profit. Repeat.; God mode / God code; Palantir, etc.). **Click the center of the video** to open the [Palantir (Wikipedia)](https://en.wikipedia.org/wiki/Palantir) page. Press **Spacebar** to start or pause; **F** to toggle fullscreen. Minimal layout—no other links.

## Technical Details

- Built with p5.js
- Video (`.mov`) scaled to window height, centered, aspect ratio preserved
- Scrolling ticker synced to video time (20 sec hold after “Repeat.”, then continues)
- App title "God Mode (Palantir)" in browser tab
- Center of video is a clickable hotspot linking to [Palantir (Wikipedia)](https://en.wikipedia.org/wiki/Palantir)
- **F** to toggle fullscreen (whole browser)
- Spacebar to play/pause

## Local Development

1. Clone this repository
2. Serve the folder with a local web server (e.g. `python -m http.server` or Live Server)
3. Open the app in a browser

## Credits

- Concept & Development: Marlon Barrios Solano
- Technical implementation: p5.js

## License

MIT License

Copyright (c) 2024 Marlon Barrios Solano

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
