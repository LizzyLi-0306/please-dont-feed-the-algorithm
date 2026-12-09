const authorProfiles = {
  nova: { name: "Nova Notes", avatar: "assets/avatars/nova.jpg" },
  milo: { name: "Milo Explains", avatar: "assets/avatars/milo.jpg" },
  luna: { name: "Luna Learns", avatar: "assets/avatars/luna.jpg" },
  pixel: { name: "Pixel Almanac", avatar: "assets/avatars/pixel.jpg" },
  maple: { name: "Maple Makes", avatar: "assets/avatars/maple.jpg" },
  rio: { name: "Rio Reads", avatar: "assets/avatars/rio.jpg" },
  puddle: { name: "Puddle Lab", avatar: "assets/avatars/puddle.jpg" },
  moss: { name: "Moss Journal", avatar: "assets/avatars/moss.jpg" },
  pepper: { name: "Pepper Paper", avatar: "assets/avatars/pepper.jpg" },
  bean: { name: "Bean Studies", avatar: "assets/avatars/bean.jpg" },
  daisy: { name: "Daisy Data", avatar: "assets/avatars/daisy.jpg" },
  shell: { name: "Shell Stories", avatar: "assets/avatars/shell.jpg" }
};

const postSeed = [
  [1, "Why do we dream under strange skies?", "Learning", "dreams-sleep", "A star-filled night sky", "nova", 12400, "4 / 5", "Dreams are still mysterious, but memory, emotion, and sleep cycles offer a few clues about why our minds build such vivid nighttime worlds."],
  [2, "What stress does to the brain", "Learning", "brain-psychology", "A model of the human brain", "milo", 8700, "1 / 1", "A friendly introduction to the brain’s alarm system—and why rest, routine, and connection can help it settle again."],
  [3, "Seven details hidden in old libraries", "Learning", "ancient-library", "The interior of a historic library", "luna", 6500, "3 / 2", "From handwritten shelf marks to worn stair treads, libraries quietly record the habits of generations of readers."],
  [4, "A five-minute language notebook habit", "Learning", "language-notes", "A notebook with handwritten notes", "pixel", 19200, "4 / 5", "One page, three new phrases, and a tiny daily reflection can make language practice feel specific and achievable."],
  [5, "How tiny circuits carry big ideas", "Learning", "circuit-board", "A close view of an electronic circuit board", "maple", 9300, "1 / 1", "A circuit board is a map for electricity. Follow the traces to see how components cooperate to store, sense, and calculate."],
  [6, "Why honeybees dance for directions", "Learning", "honeybee", "A honeybee visiting a flower", "rio", 15800, "3 / 2", "The waggle dance turns movement into a message about distance and direction—a remarkable communication system built for the hive."],
  [7, "A beginner’s guide to coral neighborhoods", "Learning", "coral-reef", "Colorful coral beneath the sea", "puddle", 11200, "4 / 5", "A coral reef is less like one organism and more like a dense city, where many species build, shelter, compete, and cooperate."],
  [8, "Reading the Moon through its craters", "Learning", "moon-crater", "Craters across the surface of the Moon", "moss", 7600, "1 / 1", "Every crater is evidence. Its shape, overlap, and shadows help scientists reconstruct events across billions of years."],
  [9, "What a microscope changes about seeing", "Learning", "microscope", "A microscope in a laboratory", "pepper", 5300, "3 / 2", "Magnification does more than make things bigger: it changes which patterns, structures, and questions become visible."],
  [10, "The fossil clues that rebuild lost worlds", "Learning", "fossil", "A prehistoric fossil on display", "bean", 14100, "4 / 5", "A bone, footprint, or leaf impression is only a fragment. Scientists combine many fragments to imagine an ancient ecosystem."],
  [11, "Why the aurora moves like a curtain", "Learning", "aurora", "Aurora borealis glowing in the night sky", "daisy", 22400, "3 / 2", "Charged particles, Earth’s magnetic field, and the upper atmosphere come together to paint a moving sky."],
  [12, "The secret network beneath a forest", "Learning", "forest-fungi", "Mushrooms growing on a forest floor", "shell", 18100, "4 / 5", "Fungal threads form vast underground networks that recycle nutrients and connect the visible life above them."],
  [13, "Why movie projectors still feel magical", "Entertainment", "cinema-projector", "A cinema projector", "nova", 9800, "3 / 2", "Light, rhythm, and persistence of vision turn separate frames into movement—and a room of strangers into an audience."],
  [14, "The coziest games for a quiet evening", "Entertainment", "game-controller", "A video game controller", "milo", 26400, "1 / 1", "These low-pressure games favor wandering, arranging, and discovering over winning. Tea is optional but encouraged."],
  [15, "Building the perfect rainy-day vinyl queue", "Entertainment", "vinyl-turntable", "A vinyl record playing on a turntable", "luna", 17300, "4 / 5", "Start soft, leave room for one surprise, and end with the song that makes the room feel warmer than it is."],
  [16, "How a sketch becomes an animated scene", "Entertainment", "animation-desk", "An animation drawing in progress", "pixel", 12100, "3 / 2", "A pose becomes a sequence, the sequence gains timing, and suddenly a pencil line appears to think and move."],
  [17, "Concert lighting tricks you notice everywhere", "Entertainment", "concert-lights", "Colorful lights above a concert stage", "maple", 31000, "4 / 5", "Backlight creates a silhouette, haze reveals a beam, and a sudden color shift can make the chorus feel enormous."],
  [18, "Three ways to make an open mic less scary", "Entertainment", "comedy-stage", "A microphone waiting on a small stage", "rio", 6900, "3 / 2", "Bring one familiar person, prepare a short opening, and remember that everyone in the room wants the moment to work."],
  [19, "My first lopsided pottery bowl", "Entertainment", "pottery", "Hands shaping wet clay", "puddle", 14700, "4 / 5", "The rim wobbles and the glaze pooled strangely, but making it taught me more than a perfectly centered bowl could."],
  [20, "A tiny guitar practice ritual", "Entertainment", "guitar", "An acoustic guitar", "moss", 10800, "1 / 1", "Tune slowly, play one chord cleanly, and finish with a song you already love. Ten minutes still counts."],
  [21, "Board games that survive a chaotic group chat", "Entertainment", "board-game", "People gathered around a board game", "pepper", 20200, "3 / 2", "Quick rules, flexible teams, and plenty of room for conversation make these games easy to bring to a mixed group."],
  [22, "What makes street dance battles electric", "Entertainment", "street-dance", "A street dancer performing", "bean", 33600, "4 / 5", "Improvisation turns music, space, and an opponent’s choices into a conversation happening at full speed."],
  [23, "A beginner’s guide to shooting on set", "Entertainment", "film-camera", "A film clapperboard and camera", "daisy", 8200, "3 / 2", "A simple look at slates, takes, continuity, and the teamwork required to capture even a few seconds of screen time."],
  [24, "Color combinations for your next craft night", "Entertainment", "craft-supplies", "Colorful craft supplies", "shell", 11500, "1 / 1", "Try one calm color, one energetic color, and one small accent. Then ignore the rule when something better appears."],
  [25, "Weeknight pasta with one pan and no stress", "Lifestyle", "pasta", "A bowl of freshly cooked pasta", "nova", 27800, "4 / 5", "Use what is already in the kitchen: pasta, one vegetable, something bright, and enough starchy water to bring it together."],
  [26, "The train ride I would take twice", "Lifestyle", "train-travel", "A train traveling through a mountain landscape", "milo", 16200, "3 / 2", "There is a particular pleasure in watching a landscape change at window speed, with nowhere else you need to be."],
  [27, "Finding a calm corner in a busy café", "Lifestyle", "coffee", "A cup of coffee with latte art", "luna", 13300, "1 / 1", "Look for soft light, a wall at your back, and just enough background noise to make your own thoughts feel private."],
  [28, "Four small changes that made my room cozier", "Lifestyle", "cozy-interior", "A cozy room filled with houseplants", "pixel", 29500, "4 / 5", "A warmer lamp, one soft surface, a visible keepsake, and less clutter transformed the room without a full makeover."],
  [29, "My cat’s favorite window ritual", "Lifestyle", "cat-window", "A cat sitting beside a window", "maple", 42100, "3 / 2", "Every morning begins with the same patch of sun, the same passing birds, and a very serious neighborhood inspection."],
  [30, "Building a capsule wardrobe slowly", "Lifestyle", "wardrobe", "Clothes arranged on a wardrobe rack", "rio", 10400, "4 / 5", "Notice what you already repeat before buying anything new. A useful wardrobe can emerge from attention instead of rules."],
  [31, "A softer ten-minute morning journal", "Lifestyle", "morning-journal", "An open journal ready for writing", "puddle", 18700, "1 / 1", "Write what you notice, what you need, and one thing you can leave unfinished. No perfect morning routine required."],
  [32, "What I always buy at the farmers’ market", "Lifestyle", "farmers-market", "Fresh produce at an outdoor market", "moss", 14900, "3 / 2", "One familiar ingredient, one seasonal surprise, and something ready to eat on the walk home is my reliable formula."],
  [33, "The joy of riding nowhere in particular", "Lifestyle", "city-bicycle", "A bicycle in the city", "pepper", 23700, "4 / 5", "Not every ride needs to optimize a route. Sometimes the point is to notice a street you usually pass too quickly."],
  [34, "A desk reset that actually lasts", "Lifestyle", "organized-desk", "An organized desk and work surface", "bean", 12600, "3 / 2", "Give active projects a visible home, make returning tools easy, and leave one clear space for whatever comes next."],
  [35, "Everything I packed for a simple park picnic", "Lifestyle", "picnic", "A picnic basket in a park", "daisy", 17800, "4 / 5", "A blanket, sturdy snacks, water, napkins, and one small game are enough to turn an ordinary afternoon into an occasion."],
  [36, "Houseplants that forgive a missed watering", "Lifestyle", "houseplants", "Green houseplants growing indoors", "shell", 25400, "1 / 1", "Start with resilient plants and learn their signals. A drooping leaf can be information, not a verdict on your gardening skills."]
];

const posts = postSeed.map(
  ([id, title, category, imageName, imageAlt, authorKey, likes, aspectRatio, description]) => ({
    id,
    title,
    category,
    image: `assets/posts/${imageName}.jpg`,
    imageAlt,
    author: authorProfiles[authorKey].name,
    avatar: authorProfiles[authorKey].avatar,
    likes,
    aspectRatio,
    description
  })
);

const categories = ["Learning", "Entertainment", "Lifestyle"];
const startingWeights = Object.freeze({ Learning: 1, Entertainment: 1, Lifestyle: 1 });
const initialPostIds = [1, 13, 25, 2, 14, 26, 3, 15, 27, 4, 16, 28];
const idleDelay = 10_000;

const feedPanel = document.querySelector(".feed-panel");
const feedView = document.querySelector("#feed-view");
const feedList = document.querySelector("#feed-list");
const feedCount = document.querySelector("#feed-count");
const detailView = document.querySelector("#detail-view");
const detailCategory = document.querySelector("#detail-category");
const detailTitle = document.querySelector("#detail-title");
const detailImage = document.querySelector("#detail-image");
const detailAvatar = document.querySelector("#detail-avatar");
const detailAuthor = document.querySelector("#detail-author");
const detailLikeCount = document.querySelector("#detail-like-count");
const detailDescription = document.querySelector("#detail-description");
const recommendationList = document.querySelector("#recommendation-list");
const moodValue = document.querySelector("#mood-value");
const moodBadge = document.querySelector("#mood-badge");
const dataPointsValue = document.querySelector("#data-points");
const likeButton = document.querySelector("#like-button");
const notInterestedButton = document.querySelector("#not-interested-button");
const reactionStatus = document.querySelector("#reaction-status");
const creatureBox = document.querySelector("#creature-box");
const creatureBody = document.querySelector("#creature-body");
const creatureMouth = document.querySelector("#creature-mouth");
const creatureMouthTarget = document.querySelector("#creature-mouth-target");
const creatureDescription = document.querySelector("#creature-svg-description");
const creatureStageLabel = document.querySelector("#creature-stage-label");
const growthStageValue = document.querySelector("#growth-stage-value");
const categoryToggle = document.querySelector("#category-toggle");
const appShell = document.querySelector(".app-shell");
const diversityPanel = document.querySelector("#diversity-panel");
const diversityScoreValue = document.querySelector("#diversity-score");
const diversityStateValue = document.querySelector("#diversity-state");
const diversityFill = document.querySelector("#diversity-fill");
const diversityTrack = document.querySelector(".diversity-track");
const diversityExplanation = document.querySelector("#diversity-explanation");
const filterBubbleReflection = document.querySelector("#filter-bubble-reflection");
const beforeDistribution = document.querySelector("#before-distribution");
const currentDistribution = document.querySelector("#current-distribution");
const distributionLegend = document.querySelector("#distribution-legend");
const summaryDialog = document.querySelector("#summary-dialog");
const summaryDescription = document.querySelector("#summary-description");
const summaryStats = document.querySelector("#summary-stats");
const summaryTieNote = document.querySelector("#summary-tie-note");
const summaryBeforeDistribution = document.querySelector("#summary-before-distribution");
const summaryCurrentDistribution = document.querySelector("#summary-current-distribution");
const summaryDistributionLegend = document.querySelector("#summary-distribution-legend");

let weights = { ...startingWeights };
let dataPoints = 0;
let mood = "Happy";
let feedEntries = [];
let selectedPost = null;
let selectedEntryIndex = null;
let reactions = new Map();
let seenEntryCount = 0;
let savedFeedScrollTop = 0;
let savedPageScrollY = 0;
let previousDominantCategory = null;
let eatingTimer = null;
let idleTimer = null;
let isAppending = false;
let isExperimentPaused = false;
let summaryReturnFocus = null;
let summaryFeedScrollTop = 0;
let summaryPageScrollY = 0;
let experimentStats = createInitialStatistics();

const creatureBodies = {
  baby: "M64 72 Q64 42 94 42 H146 Q176 42 176 72 V150 Q176 178 148 178 H92 Q64 178 64 150 Z",
  growing:
    "M55 72 Q55 36 91 36 H149 Q185 36 185 72 V154 Q185 186 151 186 H89 Q55 186 55 154 Z",
  large:
    "M45 72 Q45 28 88 28 H152 Q195 28 195 72 V158 Q195 194 154 194 H86 Q45 194 45 158 Z",
  overfed:
    "M33 76 Q38 18 91 25 Q120 6 149 25 Q202 18 207 76 L199 164 Q196 207 151 198 Q120 216 89 198 Q44 207 41 164 Z"
};

const creatureMouthShapes = {
  baby: { happy: "M98 129 Q120 146 142 129", sad: "M99 145 Q120 127 141 145" },
  growing: { happy: "M95 128 Q120 149 145 128", sad: "M96 147 Q120 126 144 147" },
  large: { happy: "M89 125 Q120 153 151 125", sad: "M91 150 Q120 123 149 150" },
  overfed: { happy: "M84 121 Q120 158 156 121", sad: "M87 153 Q120 119 153 153" }
};

function getPostById(id) {
  return posts.find((post) => post.id === id);
}

function formatLikeCount(value) {
  if (value >= 1000) {
    const shortened = value / 1000;
    return `${Number.isInteger(shortened) ? shortened : shortened.toFixed(1)}k`;
  }
  return String(value);
}

function getDisplayedLikes(post) {
  return post.likes + (reactions.get(post.id) === "like" ? 1 : 0);
}

function getCardAspectRatio(entryIndex) {
  const rowRatios = ["4 / 5", "3 / 2", "1 / 1"];
  const rowIndex = Math.floor(entryIndex / 2);
  return rowRatios[rowIndex % rowRatios.length];
}

function enableImageFallback(image) {
  image.addEventListener("error", () => {
    image.closest(".image-frame")?.classList.add("has-image-error");
    image.classList.add("image-load-error");
  });
  image.addEventListener("load", () => {
    image.closest(".image-frame")?.classList.remove("has-image-error");
    image.classList.remove("image-load-error");
  });
}

function createInitialStatistics() {
  return {
    openings: 0,
    likes: 0,
    notInterested: 0,
    lowestDiversity: 100,
    enteredFilterBubble: false
  };
}

function getProbabilityMap(currentWeights = weights) {
  const totalWeight = categories.reduce(
    (total, category) => total + currentWeights[category],
    0
  );

  return Object.fromEntries(
    categories.map((category) => [category, currentWeights[category] / totalWeight])
  );
}

function calculateDiversity(currentWeights = weights) {
  const probabilities = Object.values(getProbabilityMap(currentWeights));
  const entropy = -probabilities.reduce(
    (sum, probability) =>
      sum + (probability > 0 ? probability * Math.log(probability) : 0),
    0
  );
  const normalizedScore = (entropy / Math.log(categories.length)) * 100;
  return Math.min(100, Math.max(0, normalizedScore));
}

function getDiversityState(score) {
  if (score >= 80) return "Balanced";
  if (score >= 50) return "Narrowing";
  return "Filter Bubble";
}

function formatDiversityScore(score, state = getDiversityState(score)) {
  let displayedScore = Math.round(score * 10) / 10;
  if (state === "Narrowing" && displayedScore >= 80) displayedScore = 79.9;
  if (state === "Filter Bubble" && displayedScore >= 50) displayedScore = 49.9;
  return displayedScore.toFixed(1);
}

function getDiversityMessage(state) {
  if (state === "Balanced") return "Your recommendations are relatively balanced.";
  if (state === "Narrowing") {
    return "Your recommendations are becoming more concentrated.";
  }
  return "Your recommendations are dominated by one or a few categories.";
}

function renderStackedBar(container, probabilityMap) {
  container.innerHTML = categories
    .map((category) => {
      const percentage = probabilityMap[category] * 100;
      return `
        <span
          class="stacked-segment category-${category.toLowerCase()}"
          style="width: ${percentage}%"
          title="${category}: ${percentage.toFixed(1)}%"
        ></span>
      `;
    })
    .join("");
}

function renderDistributionLegend(container, probabilityMap) {
  container.innerHTML = categories
    .map(
      (category) => `
        <span>
          <i class="legend-swatch category-${category.toLowerCase()}"></i>
          ${category} ${(probabilityMap[category] * 100).toFixed(1)}%
        </span>
      `
    )
    .join("");
}

function renderDistributionComparison(
  beforeContainer,
  nowContainer,
  legendContainer,
  currentProbabilities = getProbabilityMap()
) {
  const equalProbabilities = Object.fromEntries(
    categories.map((category) => [category, 1 / categories.length])
  );
  renderStackedBar(beforeContainer, equalProbabilities);
  renderStackedBar(nowContainer, currentProbabilities);
  renderDistributionLegend(legendContainer, currentProbabilities);
}

function renderDiversity() {
  const score = calculateDiversity();
  const state = getDiversityState(score);
  const displayedScore = formatDiversityScore(score, state);

  experimentStats.lowestDiversity = Math.min(experimentStats.lowestDiversity, score);
  if (state === "Filter Bubble" && !experimentStats.enteredFilterBubble) {
    experimentStats.enteredFilterBubble = true;
    filterBubbleReflection.hidden = false;
  }

  diversityPanel.classList.remove(
    "state-balanced",
    "state-narrowing",
    "state-filter-bubble"
  );
  diversityPanel.classList.add(`state-${state.toLowerCase().replace(" ", "-")}`);
  diversityScoreValue.textContent = `${displayedScore}%`;
  diversityStateValue.textContent = state;
  diversityFill.style.width = `${score}%`;
  diversityTrack.setAttribute("aria-valuenow", displayedScore);
  diversityTrack.setAttribute("aria-valuetext", `${displayedScore} percent, ${state}`);
  diversityExplanation.textContent = getDiversityMessage(state);
  renderDistributionComparison(
    beforeDistribution,
    currentDistribution,
    distributionLegend
  );
}

function getGrowthStage(points) {
  if (points >= 50) return "overfed";
  if (points >= 25) return "large";
  if (points >= 10) return "growing";
  return "baby";
}

function getDominantCategory(currentWeights, previousCategory) {
  const highestWeight = Math.max(...categories.map((category) => currentWeights[category]));
  const leaders = categories.filter(
    (category) => Math.abs(currentWeights[category] - highestWeight) < 1e-9
  );

  if (leaders.length === 1) return leaders[0];
  return previousCategory;
}

function updateCreatureAppearance() {
  const growthStage = getGrowthStage(dataPoints);
  const dominantCategory = getDominantCategory(weights, previousDominantCategory);
  if (dominantCategory) previousDominantCategory = dominantCategory;

  creatureBox.classList.remove(
    "mood-happy",
    "mood-sad",
    "stage-baby",
    "stage-growing",
    "stage-large",
    "stage-overfed"
  );
  creatureBox.classList.add(`mood-${mood.toLowerCase()}`, `stage-${growthStage}`);
  creatureBox.dataset.stage = growthStage;
  creatureBox.dataset.category = dominantCategory || "neutral";
  creatureBody.setAttribute("d", creatureBodies[growthStage]);
  creatureMouth.setAttribute(
    "d",
    creatureMouthShapes[growthStage][mood.toLowerCase()]
  );

  const categoryLabel = dominantCategory || "Neutral";
  const stageLabel = growthStage === "overfed" ? "Overfed" : growthStage[0].toUpperCase() + growthStage.slice(1);
  creatureStageLabel.textContent = `${stageLabel} · ${categoryLabel}`;
  growthStageValue.textContent = stageLabel;
  creatureDescription.textContent = `A ${mood.toLowerCase()} ${growthStage} algorithm creature with a ${categoryLabel.toLowerCase()} color.`;
}

function playFeedingAnimation(sourceElement, particleCount) {
  const sourceBounds = sourceElement.getBoundingClientRect();
  const startX = sourceBounds.left + sourceBounds.width / 2;
  const startY = sourceBounds.top + sourceBounds.height / 2;

  window.requestAnimationFrame(() => {
    const targetBounds = creatureMouthTarget.getBoundingClientRect();
    const targetX = targetBounds.left + targetBounds.width / 2;
    const targetY = targetBounds.top + targetBounds.height / 2;
    const particleColor = getComputedStyle(creatureBox).getPropertyValue("--creature-accent");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    creatureBox.classList.remove("is-eating");
    void creatureBox.offsetWidth;
    creatureBox.classList.add("is-eating");
    window.clearTimeout(eatingTimer);
    eatingTimer = window.setTimeout(() => creatureBox.classList.remove("is-eating"), 700);

    for (let index = 0; index < particleCount; index += 1) {
      const particle = document.createElement("span");
      particle.className = "data-particle";
      particle.setAttribute("aria-hidden", "true");
      particle.style.left = `${startX - 6 + index * 8}px`;
      particle.style.top = `${startY - 6 - index * 5}px`;
      particle.style.setProperty("--particle-color", particleColor);
      document.body.append(particle);

      const animation = particle.animate(
        [
          { transform: "translate(0, 0) scale(1)", opacity: 1 },
          {
            transform: `translate(${(targetX - startX) * 0.55}px, ${(targetY - startY) * 0.35 - 35}px) scale(1.2)`,
            opacity: 1,
            offset: 0.55
          },
          {
            transform: `translate(${targetX - startX}px, ${targetY - startY}px) scale(0.25)`,
            opacity: 0.2
          }
        ],
        {
          duration: reduceMotion ? 1 : 720,
          delay: reduceMotion ? 0 : index * 90,
          easing: "cubic-bezier(0.2, 0.75, 0.25, 1)",
          fill: "forwards"
        }
      );

      animation.finished.then(
        () => particle.remove(),
        () => particle.remove()
      );
    }
  });
}

function getPercentages() {
  const total = categories.reduce((sum, category) => sum + weights[category], 0);
  const exact = categories.map((category) => (weights[category] / total) * 100);
  const rounded = exact.map(Math.floor);
  let remainder = 100 - rounded.reduce((sum, value) => sum + value, 0);

  exact
    .map((value, index) => ({ index, fraction: value - rounded[index] }))
    .sort((a, b) => b.fraction - a.fraction)
    .forEach(({ index }) => {
      if (remainder > 0) {
        rounded[index] += 1;
        remainder -= 1;
      }
    });

  return Object.fromEntries(categories.map((category, index) => [category, rounded[index]]));
}

function chooseCategory() {
  const total = categories.reduce((sum, category) => sum + weights[category], 0);
  let cursor = Math.random() * total;

  for (const category of categories) {
    cursor -= weights[category];
    if (cursor <= 0) return category;
  }

  return categories[categories.length - 1];
}

function chooseNewPost() {
  const category = chooseCategory();
  const options = posts.filter((post) => post.category === category);
  const lastPost = feedEntries.at(-1);
  const nonRepeatingOptions = options.filter((post) => post.id !== lastPost?.id);
  const pool = nonRepeatingOptions.length ? nonRepeatingOptions : options;
  return pool[Math.floor(Math.random() * pool.length)];
}

function createCard(post, entryIndex) {
  const card = document.createElement("article");
  card.className = "post-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Open ${post.title}`);
  card.dataset.entryIndex = entryIndex;
  card.dataset.postId = post.id;
  card.innerHTML = `
    <div class="card-image image-frame" style="--image-ratio: ${getCardAspectRatio(entryIndex)}">
      <img src="${post.image}" alt="${post.imageAlt}" loading="lazy" decoding="async" />
      <span class="image-fallback" aria-hidden="true">Image unavailable</span>
      <span class="card-reaction-slot"></span>
    </div>
    <div class="card-copy">
      <p class="category-label category-${post.category.toLowerCase()}">${post.category}</p>
      <h3>${post.title}</h3>
      <div class="creator-row">
        <img class="creator-avatar" src="${post.avatar}" alt="" loading="lazy" decoding="async" />
        <span>${post.author}</span>
        <span class="card-likes" aria-label="${getDisplayedLikes(post)} likes">♥ ${formatLikeCount(getDisplayedLikes(post))}</span>
      </div>
    </div>
  `;

  card.querySelectorAll("img").forEach(enableImageFallback);
  updateCardReaction(card, post);

  card.addEventListener("click", () => openPost(post, entryIndex, card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPost(post, entryIndex, card);
    }
  });

  return card;
}

function updateCardReaction(card, post) {
  const reaction = reactions.get(post.id);
  const slot = card.querySelector(".card-reaction-slot");
  const likes = card.querySelector(".card-likes");
  slot.textContent = reaction === "like" ? "Liked" : reaction === "not-interested" ? "Not interested" : "";
  slot.classList.toggle("is-visible", Boolean(reaction));
  if (likes) {
    likes.textContent = `♥ ${formatLikeCount(getDisplayedLikes(post))}`;
    likes.setAttribute("aria-label", `${getDisplayedLikes(post)} likes`);
  }
}

function updateVisibleReactionCards(post) {
  feedList.querySelectorAll(`[data-post-id="${post.id}"]`).forEach((card) =>
    updateCardReaction(card, post)
  );
}

function renderFeed() {
  const fragment = document.createDocumentFragment();
  feedEntries.forEach((post, index) => fragment.append(createCard(post, index)));
  feedList.replaceChildren(fragment);
  feedCount.textContent = `${feedEntries.length} cards`;
}

function markVisibleEntriesAsSeen() {
  if (feedView.hidden) return;

  const panelBounds = feedPanel.getBoundingClientRect();
  const visibleTop = Math.max(panelBounds.top, 0);
  const visibleBottom = Math.min(panelBounds.bottom, window.innerHeight);
  feedList.querySelectorAll(".post-card").forEach((card) => {
    const cardBounds = card.getBoundingClientRect();
    const isVisible = cardBounds.bottom > visibleTop && cardBounds.top < visibleBottom;

    if (isVisible) {
      seenEntryCount = Math.max(seenEntryCount, Number(card.dataset.entryIndex) + 1);
    }
  });
}

function regenerateUnseenPosts() {
  const unseenCount = feedEntries.length - seenEntryCount;
  if (unseenCount <= 0) return;

  feedEntries = feedEntries.slice(0, seenEntryCount);
  for (let index = 0; index < unseenCount; index += 1) {
    feedEntries.push(chooseNewPost());
  }

  renderFeed();
}

function appendWeightedPosts(amount = 6) {
  if (isAppending || !feedEntries.length) return;
  isAppending = true;

  for (let index = 0; index < amount; index += 1) {
    const post = chooseNewPost();
    feedEntries.push(post);
    feedList.append(createCard(post, feedEntries.length - 1));
  }

  feedCount.textContent = `${feedEntries.length} cards`;
  isAppending = false;
}

function renderCreature() {
  const percentages = getPercentages();
  moodValue.textContent = mood;
  moodBadge.textContent = mood;
  dataPointsValue.textContent = dataPoints;

  recommendationList.innerHTML = categories
    .map(
      (category) => `
        <div class="recommendation-row">
          <span>${category}</span>
          <strong>${percentages[category]}%</strong>
          <div class="weight-track" aria-hidden="true">
            <div class="weight-fill category-${category.toLowerCase()}" style="width: ${percentages[category]}%"></div>
          </div>
        </div>
      `
    )
    .join("");

  updateCreatureAppearance();
  renderDiversity();
}

function setMood(nextMood) {
  mood = nextMood;
  renderCreature();
}

function restartIdleTimer() {
  window.clearTimeout(idleTimer);
  if (isExperimentPaused) return;
  idleTimer = window.setTimeout(() => setMood("Sad"), idleDelay);
}

function recordActivity() {
  if (isExperimentPaused) return;
  if (mood !== "Happy") setMood("Happy");
  restartIdleTimer();
}

function addData(amount) {
  dataPoints += amount;
  mood = "Happy";
  restartIdleTimer();
  renderCreature();
}

function adjustWeight(category, amount) {
  weights[category] = Math.max(0.2, weights[category] + amount);
  renderCreature();
}

function renderReactionState() {
  const savedReaction = selectedPost ? reactions.get(selectedPost.id) : null;
  const hasReaction = Boolean(savedReaction);

  likeButton.disabled = hasReaction;
  notInterestedButton.disabled = hasReaction;
  likeButton.classList.toggle("is-selected", savedReaction === "like");
  notInterestedButton.classList.toggle("is-selected", savedReaction === "not-interested");

  if (savedReaction === "like") {
    reactionStatus.textContent = "You liked this post. Its reaction is saved.";
  } else if (savedReaction === "not-interested") {
    reactionStatus.textContent = "You marked this post as Not interested. Its reaction is saved.";
  } else {
    reactionStatus.textContent = "Choose one reaction. It cannot be changed for this post.";
  }
}

function openPost(post, entryIndex, sourceElement) {
  if (isExperimentPaused) return;
  experimentStats.openings += 1;
  playFeedingAnimation(sourceElement, 1);
  selectedPost = post;
  selectedEntryIndex = entryIndex;
  seenEntryCount = Math.max(seenEntryCount, entryIndex + 1);
  savedFeedScrollTop = feedPanel.scrollTop;
  savedPageScrollY = window.scrollY;
  detailCategory.textContent = post.category;
  detailCategory.className = `category-label category-${post.category.toLowerCase()}`;
  detailTitle.textContent = post.title;
  detailImage.closest(".image-frame").classList.remove("has-image-error");
  detailImage.src = post.image;
  detailImage.alt = post.imageAlt;
  detailAvatar.src = post.avatar;
  detailAvatar.alt = `${post.author}’s profile picture`;
  detailAuthor.textContent = post.author;
  detailLikeCount.textContent = `${formatLikeCount(getDisplayedLikes(post))} likes`;
  detailDescription.textContent = post.description;
  feedView.hidden = true;
  detailView.hidden = false;
  feedPanel.scrollTop = 0;
  renderReactionState();
  adjustWeight(post.category, 0.12);
  addData(1);
}

function reactToPost(kind, sourceElement) {
  if (isExperimentPaused || !selectedPost || reactions.has(selectedPost.id)) return;

  reactions.set(selectedPost.id, kind);
  if (kind === "like") {
    experimentStats.likes += 1;
  } else {
    experimentStats.notInterested += 1;
  }
  const change = kind === "like" ? 0.4 : -0.3;
  adjustWeight(selectedPost.category, change);
  addData(2);
  playFeedingAnimation(sourceElement, 2);
  regenerateUnseenPosts();
  updateVisibleReactionCards(selectedPost);
  detailLikeCount.textContent = `${formatLikeCount(getDisplayedLikes(selectedPost))} likes`;
  renderReactionState();
}

function showFeed() {
  const returnEntryIndex = selectedEntryIndex;
  recordActivity();
  detailView.hidden = true;
  feedView.hidden = false;
  selectedPost = null;
  selectedEntryIndex = null;

  window.requestAnimationFrame(() => {
    feedPanel.scrollTop = savedFeedScrollTop;
    window.scrollTo(0, savedPageScrollY);
    feedList
      .querySelector(`[data-entry-index="${returnEntryIndex}"]`)
      ?.focus({ preventScroll: true });
    markVisibleEntriesAsSeen();
  });
}

function resetExperiment() {
  isExperimentPaused = false;
  weights = { ...startingWeights };
  dataPoints = 0;
  mood = "Happy";
  selectedPost = null;
  selectedEntryIndex = null;
  reactions = new Map();
  seenEntryCount = 0;
  savedFeedScrollTop = 0;
  savedPageScrollY = 0;
  previousDominantCategory = null;
  experimentStats = createInitialStatistics();
  categoryToggle.checked = false;
  appShell.classList.remove("show-categories");
  document.body.classList.remove("summary-open");
  filterBubbleReflection.hidden = true;
  window.clearTimeout(eatingTimer);
  creatureBox.classList.remove("is-eating");
  document.querySelectorAll(".data-particle").forEach((particle) => particle.remove());
  feedEntries = initialPostIds.map(getPostById);
  detailView.hidden = true;
  feedView.hidden = false;
  feedPanel.scrollTop = 0;
  window.scrollTo(0, 0);
  renderFeed();
  renderCreature();
  restartIdleTimer();
  window.requestAnimationFrame(markVisibleEntriesAsSeen);
}

function handleFeedScroll() {
  if (isExperimentPaused) return;
  recordActivity();
  if (feedView.hidden) return;

  markVisibleEntriesAsSeen();

  const distanceFromBottom = feedPanel.scrollHeight - feedPanel.scrollTop - feedPanel.clientHeight;
  if (distanceFromBottom < 240) appendWeightedPosts();
}

function handlePageScroll() {
  if (isExperimentPaused) return;
  recordActivity();
  if (feedView.hidden) return;

  markVisibleEntriesAsSeen();

  const distanceFromBottom =
    document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
  if (distanceFromBottom < 240) appendWeightedPosts();
}

function getCurrentLeaders() {
  const highestWeight = Math.max(...categories.map((category) => weights[category]));
  return categories.filter(
    (category) => Math.abs(weights[category] - highestWeight) < 1e-9
  );
}

function formatStageLabel(stage) {
  return stage === "overfed" ? "Overfed" : stage[0].toUpperCase() + stage.slice(1);
}

function renderExperimentSummary() {
  const finalScore = calculateDiversity();
  const finalState = getDiversityState(finalScore);
  const dominantCategory = getDominantCategory(weights, previousDominantCategory);
  const currentProbabilities = getProbabilityMap();
  const growthStage = formatStageLabel(getGrowthStage(dataPoints));
  const lowestState = getDiversityState(experimentStats.lowestDiversity);
  const expectedDataPoints =
    experimentStats.openings +
    experimentStats.likes * 2 +
    experimentStats.notInterested * 2;

  summaryDescription.textContent =
    finalState === "Balanced"
      ? "You fed the algorithm while maintaining a relatively balanced recommendation distribution."
      : "Your interactions gradually concentrated the recommendation distribution.";

  const summaryItems = [
    ["Data points", dataPoints],
    ["Post openings", experimentStats.openings],
    ["Likes", experimentStats.likes],
    ["Not interested", experimentStats.notInterested],
    ["Growth stage", growthStage],
    ["Dominant category", dominantCategory || "Neutral"],
    ["Initial diversity", "100.0%"],
    ["Final diversity", `${formatDiversityScore(finalScore, finalState)}% · ${finalState}`],
    [
      "Lowest diversity",
      `${formatDiversityScore(experimentStats.lowestDiversity, lowestState)}%`
    ]
  ];

  summaryStats.innerHTML = summaryItems
    .map(
      ([label, value]) => `
        <div>
          <dt>${label}</dt>
          <dd>${value}</dd>
        </div>
      `
    )
    .join("");
  summaryStats.dataset.expectedDataPoints = expectedDataPoints;

  renderDistributionComparison(
    summaryBeforeDistribution,
    summaryCurrentDistribution,
    summaryDistributionLegend,
    currentProbabilities
  );

  const leaders = getCurrentLeaders();
  const retainedColorDuringTie = leaders.length > 1 && dominantCategory;
  summaryTieNote.hidden = !retainedColorDuringTie;
  summaryTieNote.textContent = retainedColorDuringTie
    ? `The current weights are tied. The creature keeps ${dominantCategory} as its color because that was the last unique leader.`
    : "";
}

function clearTemporaryFeedingEffects() {
  window.clearTimeout(eatingTimer);
  creatureBox.classList.remove("is-eating");
  document.querySelectorAll(".data-particle").forEach((particle) => {
    particle.getAnimations?.().forEach((animation) => animation.cancel());
    particle.remove();
  });
}

function openExperimentSummary() {
  if (summaryDialog.open) return;

  isExperimentPaused = true;
  window.clearTimeout(idleTimer);
  summaryFeedScrollTop = feedPanel.scrollTop;
  summaryPageScrollY = window.scrollY;
  summaryReturnFocus = document.activeElement;
  clearTemporaryFeedingEffects();
  renderExperimentSummary();
  document.body.classList.add("summary-open");
  summaryDialog.showModal();
  document.querySelector("#continue-browsing-button").focus();
}

function continueBrowsing() {
  if (!summaryDialog.open) return;

  summaryDialog.close();
  document.body.classList.remove("summary-open");
  isExperimentPaused = false;
  restartIdleTimer();

  window.requestAnimationFrame(() => {
    feedPanel.scrollTop = summaryFeedScrollTop;
    window.scrollTo(0, summaryPageScrollY);
    summaryReturnFocus?.focus({ preventScroll: true });
  });
}

function startNewExperiment() {
  if (summaryDialog.open) summaryDialog.close();
  document.body.classList.remove("summary-open");
  isExperimentPaused = false;
  resetExperiment();
  window.requestAnimationFrame(() => feedList.querySelector(".post-card")?.focus());
}

likeButton.addEventListener("click", () => reactToPost("like", likeButton));
notInterestedButton.addEventListener("click", () =>
  reactToPost("not-interested", notInterestedButton)
);
document.querySelector("#back-button").addEventListener("click", showFeed);
document.querySelector("#reset-button").addEventListener("click", resetExperiment);
document
  .querySelector("#end-experiment-button")
  .addEventListener("click", openExperimentSummary);
document
  .querySelector("#continue-browsing-button")
  .addEventListener("click", continueBrowsing);
document
  .querySelector("#new-experiment-button")
  .addEventListener("click", startNewExperiment);
summaryDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  continueBrowsing();
});
categoryToggle.addEventListener("change", () => {
  appShell.classList.toggle("show-categories", categoryToggle.checked);
  recordActivity();
});
feedPanel.addEventListener("scroll", handleFeedScroll, { passive: true });
window.addEventListener("scroll", handlePageScroll, { passive: true });

enableImageFallback(detailImage);
enableImageFallback(detailAvatar);
resetExperiment();
