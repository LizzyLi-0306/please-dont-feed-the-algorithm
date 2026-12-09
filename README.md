# Please Don’t Feed the Algorithm

An interactive learning project that represents a social-media recommendation algorithm as a small digital creature. Browsing and reacting to posts feeds the creature, changes category weights, and gradually reshapes future recommendations.

Created by **Sixuan Li** and **Yu Chen** for the graduate course *Designing with Code & Computation*.

## How it works

- Opening a post adds 1 data point and slightly increases that category’s weight.
- Liking a post adds 2 data points and increases that category’s weight.
- Choosing **Not interested** adds 2 data points and decreases that category’s weight.
- The creature grows according to the total number of data points.
- Recommendation diversity is calculated separately using normalized Shannon entropy.
- The diversity display moves between **Balanced**, **Narrowing**, and **Filter Bubble** states.
- **End Experiment** summarizes the interaction history and recommendation distribution.

## Run locally

Open `index.html` in a browser. No build step, package installation, or server is required.

## Technology

The project uses plain HTML, CSS, JavaScript, and an inline SVG creature. All post and avatar images are stored locally so the project can be hosted as a static website with GitHub Pages.

## Image attribution

Image sources, creators, and licenses are documented in [ASSET_SOURCES.md](ASSET_SOURCES.md). Machine-readable attribution data is also available in [assets/manifest.json](assets/manifest.json).
