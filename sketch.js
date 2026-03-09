let video;
let playing = false;
let videoStarted = false;
let scrollX;
let textHeight;
let videoDuration;

// Ticker text — lyrics (God mode / Palantir / empire)
let poem = [
    "Predict.",
    "Punish.",
    "Profit.",
    "Repeat.",
    "They don't need bombs when they've got your thoughts,",
    "Palantir watches what you forgot.",
    "Drag the future into the now,",
    "Target locked — no sweat on the brow.",
    "Karp in the hoodie, talks of restraint,",
    "But sells war tools dressed up as saints.",
    "Thiel funds the myth of sovereign AI,",
    "While JD Vance waves the flag and lies.",
    "God mode / God code",
    "Watching every zip code",
    "Truth sold / blood cold",
    "Empire in download.",
    "Elon in orbit, dreaming of Mars,",
    "Feeding the grid with Neural scars.",
    "Trump at the rally, laughs and roars,",
    "While Palantir knocks on refugee doors.",
    "\"We don't make weapons\" — it's a joke.",
    "Just systems that guide every drone strike spoke.",
    "They don't drop bombs, they drop the math —",
    "And leave no trace on the aftermath.",
    "Input: behavior.",
    "Output: control.",
    "Who needs walls",
    "when you own the soul?",
    "God mode / kill switch",
    "Bias baked in every glitch",
    "Truth bent / consent gone",
    "Feed the beast until it's dawn.",
    "Surveillance chic / democracy hacked",
    "Datastreams wired to military tact.",
    "Boardroom prophets / empire disguise,",
    "Build the war, then monetize.",
    "Who decides who's real or threat?",
    "Algorithm's bet, no human sweat.",
    "Palantir smiles in grayscale tone —",
    "The future's scripted, line by drone.",
    "Watch the map / it breathes, it burns",
    "History loops / and never learns.",
    "This isn't freedom / it's prediction's grip —",
    "God mode, baby — enjoy the script."
].join("  ·  ");

// Invisible hotspot in center of video (opens Palantir Wikipedia on click)
const HOTSPOT_RADIUS = 80;
const HOTSPOT_URL = "https://en.wikipedia.org/wiki/Palantir";

function preload() {
    video = createVideo('all.mov', videoLoaded);
}

function videoLoaded() {
    video.elt.pause();
    videoDuration = video.duration();
    scrollX = width;
    videoStarted = true;
}

function setup() {
    createCanvas(windowWidth, windowHeight);
    video.hide();
    video.elt.pause();
    playing = false;
    
    // Initialize text scroll
    textHeight = height * 0.93;
    
    // Set text properties
    textSize(20);
    textFont('Courier');
    textAlign(LEFT, CENTER);
}

function draw() {
    background(0);
    
    // Scale video by window height to keep proportions in relationship to height
    let scale = height / video.height;
    let newWidth = video.width * scale;
    let newHeight = height;
    
    // Center the video horizontally (and vertically; at this scale it fills height)
    let x = (width - newWidth) / 2;
    let y = 0;
    
    // Display video scaled and centered
    image(video, x, y, newWidth, newHeight);
    
    // Update cursor for center hotspot (invisible clickable circle)
    let centerX = width / 2;
    let centerY = height / 2;
    if (dist(mouseX, mouseY, centerX, centerY) <= HOTSPOT_RADIUS) {
        cursor(HAND);
    } else {
        cursor(ARROW);
    }

    // Draw ticker text — 20 sec pause after "Repeat." then continue
    if (videoStarted && videoDuration) {
        let textW = textWidth(poem);
        let totalScrollWidth = width + textW;
        const repeatSection = "Predict.  ·  Punish.  ·  Profit.  ·  Repeat.";
        let repeatSectionWidth = textWidth(repeatSection);
        let P1 = repeatSectionWidth / totalScrollWidth; // progress when "Repeat." has just passed
        const maxProgress = 5.76 / 5 / 1.5 * 1.1 * 1.1 * 1.2; // 50% slower then 20% faster then 20% faster
        let t1 = (P1 * videoDuration) / maxProgress; // time when we reach end of "Repeat."
        const pauseDuration = 20;
        let t = video.time();
        let progress;
        if (t <= t1) {
            progress = (t / t1) * P1;
        } else if (t < t1 + pauseDuration) {
            progress = P1; // 20 sec hold
        } else {
            let remainingTime = videoDuration - (t1 + pauseDuration);
            progress = P1 + ((t - t1 - pauseDuration) / max(remainingTime, 0.001)) * (maxProgress - P1);
        }
        scrollX = width - (totalScrollWidth * progress);
        let textStillVisible = scrollX + textW > 0;

        if (textStillVisible) {
            push();
            // Black background strip for text (50% transparent)
            noStroke();
            fill(0, 0, 0, 128);
            rect(0, textHeight - 25, width, 50);
            // Add subtle gradient edges
            for (let i = 0; i < 10; i++) {
                let alpha = map(i, 0, 10, 50, 0);
                fill(0, 0, 0, alpha);
                rect(0, textHeight - 25 - i, width, 1);
                rect(0, textHeight + 24 + i, width, 1);
            }
            fill(255);
            text(poem, scrollX, textHeight);
            pop();
        }
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    textHeight = height * 0.93;
}

function keyPressed() {
    if (keyCode === 32) { // spacebar — play/pause
        if (playing) {
            video.elt.pause();
            playing = false;
        } else {
            const p = video.elt.play();
            if (p && typeof p.catch === 'function') p.catch(function() {});
            playing = true;
        }
    }
    if (key === "f" || key === "F") { // F — toggle fullscreen
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
}

function mousePressed() {
    // Invisible circular hotspot in center of video
    let centerX = width / 2;
    let centerY = height / 2;
    if (dist(mouseX, mouseY, centerX, centerY) <= HOTSPOT_RADIUS) {
        window.open(HOTSPOT_URL, "_blank");
    }
}
