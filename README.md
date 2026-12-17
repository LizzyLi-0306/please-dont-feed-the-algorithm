# Please Don’t Feed the Algorithm

**Please Don’t Feed the Algorithm** is an interactive educational simulation by **Sixuan Li** and **Yu Chen** for the graduate course *Designing with Code & Computation*.

## Project overview

Recommendation systems learn from many small signals. Opening a post, reacting to it, or simply spending time looking at it can influence what appears next. Because this process is usually invisible, a personalized feed can feel neutral even while it gradually becomes narrower.

This project turns that process into a small digital creature. The creature grows as it collects data, while the feed changes according to the interests inferred from the visitor’s behavior. The goal is to make an abstract recommendation loop visible, playful, and open to reflection.

This is a simplified educational simulation, not a model of any specific commercial platform. It stores the experiment state only in the current browser session and does not collect or transmit personal information.

## How to use the experience

1. Browse the single-column social-media feed as you normally would.
2. Open posts, like them, choose **Not interested**, or pause on a post without clicking.
3. Notice how the creature grows and how later recommendations change.
4. Select **End Experiment** to move through a three-stage reflection about collected data, feed diversity, and the creature’s purpose.
5. Continue browsing with the same state, or start a new experiment.

The feed contains **36 posts** divided evenly among three categories: **Learning**, **Entertainment**, and **Lifestyle**.

## Interaction rules

| Behavior | Data points | Category-weight change |
| --- | ---: | ---: |
| Open a post | +1 | +0.12 |
| Like a post | +2 | +0.40 |
| Mark a post **Not interested** | +2 | −0.30 |
| Keep a post visibly in view for 5 seconds | +1 | +0.10 |
| Keep the same post visibly in view for 10 seconds | +1 additional | +0.15 additional |

The visibility timer is an approximation of attention based on which post occupies the primary visible area of the page. It is not eye tracking and cannot know whether a person is actually reading or looking at the screen.

## Computational model

### Creature growth and personality

The creature’s size and life stage depend on total data points. It starts with a transparent body and takes on the category color of the last post you opened or reacted to. Its mood changes with recent activity. Its increasingly data-hungry messages give the recommendation system a persuasive personality: it asks for attention because every behavior helps it learn.

Creature growth and recommendation diversity are intentionally independent. A visitor can produce a large, overfed creature while keeping the three category weights balanced, or produce a smaller creature inside a narrow feed.

### Recommendation weights

The three categories begin with equal weights:

```js
{ Learning: 1, Entertainment: 1, Lifestyle: 1 }
```

Accepted interactions change the matching category’s weight. New recommendations are selected through weighted random choice, so a category with a larger weight is more likely—but never guaranteed—to appear. The project keeps every weight above a small minimum so no category disappears permanently.

### Recommendation diversity

The project converts category weights into probabilities and measures their spread with normalized Shannon entropy:

```js
const entropy = -probabilities.reduce(
  (sum, probability) => sum + probability * Math.log(probability),
  0
);
const normalizedScore = (entropy / Math.log(categories.length)) * 100;
```

A score near 100 means the three categories are similarly likely. A lower score means one or two categories dominate. The interface translates the score into **Balanced**, **Narrowing**, and **Filter Bubble** states. This diversity calculation uses the interest weights, while creature growth uses accumulated data points.

### Passive dwell signals

The simulation treats time spent with a visible post as another behavioral signal. After 5 seconds, the post earns one point and a small category-weight increase. At 10 seconds, it earns one additional point and another increase. A single viewing episode cannot earn more dwell rewards after those two thresholds. Timers pause when the experiment summary is open or the page is hidden.

### Three-stage ending

The ending separates the reflection into three reveals:

1. **Invisible data:** compares deliberate actions with points inferred from dwell time.
2. **Feed change:** compares the starting distribution with the current recommendation distribution and diversity score.
3. **Creature purpose:** reveals that caring for the creature was also a metaphor for training a recommendation system with attention.

## Revision After Instructor Feedback

The project was revised after classroom presentation and instructor feedback in five important ways:

1. The interface changed from a multi-column gallery to a single-column feed so browsing pace and attention are easier to observe.
2. The content library expanded to 36 posts across three balanced categories, giving the recommendation model enough variety to change visibly.
3. Passive dwell-time signals were added to show that an algorithm can infer interest even when a user does not click or react.
4. The live numerical dashboard was simplified so the experience begins like ordinary browsing and saves the detailed explanation for the ending.
5. The ending became a three-stage reveal that connects invisible data collection, feed narrowing, and the creature metaphor.

The creature’s cute but increasingly greedy personality is an intentional persuasive-design metaphor. It encourages the visitor to keep feeding it, echoing how platforms can make continued engagement feel rewarding while collecting more behavioral data.

## Technology

- Semantic HTML
- CSS, including responsive layouts and SVG animation styling
- Plain JavaScript with no framework or build step
- Inline SVG for the algorithm creature
- Local JPG assets and relative paths for static hosting

## Run locally

Clone or download the repository, then open `index.html` in a modern browser:

```text
please-dont-feed-the-algorithm/
└── index.html
```

No package installation or build command is required. Running a simple local static server is optional.

## Deployment

The project is compatible with GitHub Pages, but a public live URL should be added here only after deployment is enabled and verified.

## Image sources

All post and avatar images are stored locally. Source pages, creators, and licenses are recorded in [ASSET_SOURCES.md](ASSET_SOURCES.md), with machine-readable records in [assets/manifest.json](assets/manifest.json).

## Known limitations

- The recommendation model uses three hand-authored categories and simplified weights; real platforms use far more signals and models.
- Visible time is only a browser-based approximation of attention, not eye tracking or proof that content was read.
- Weighted random selection means two experiments with the same behavior may not produce identical post sequences.
- Experiment state is not saved after the page is refreshed or closed.
- The project describes filter bubbles as an educational concept and does not claim to reproduce a real platform’s internal system.
