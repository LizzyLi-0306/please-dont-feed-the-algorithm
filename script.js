const posts = [
  { id: 1, title: "A short guide to repairing everyday objects", category: "Learning" },
  { id: 2, title: "Five ideas that changed how maps are made", category: "Learning" },
  { id: 3, title: "Why some questions are harder than they look", category: "Learning" },
  { id: 4, title: "A beginner’s field note on urban trees", category: "Learning" },
  { id: 5, title: "A tiny review of a very long movie", category: "Entertainment" },
  { id: 6, title: "The fictional tournament everyone is discussing", category: "Entertainment" },
  { id: 7, title: "Three songs for an uneventful afternoon", category: "Entertainment" },
  { id: 8, title: "A dramatic ranking of ordinary household sounds", category: "Entertainment" },
  { id: 9, title: "A quiet walk through a neighborhood garden", category: "Lifestyle" },
  { id: 10, title: "The simplest possible weekend checklist", category: "Lifestyle" },
  { id: 11, title: "Notes from a deliberately slow morning", category: "Lifestyle" },
  { id: 12, title: "Four ways to reorganize a crowded desk", category: "Lifestyle" }
];

const categories = ["Learning", "Entertainment", "Lifestyle"];
const startingWeights = Object.freeze({ Learning: 1, Entertainment: 1, Lifestyle: 1 });
const initialPostIds = [1, 5, 9, 2, 6, 10, 3, 7, 11, 4, 8, 12];
const idleDelay = 10_000;

const feedPanel = document.querySelector(".feed-panel");
const feedView = document.querySelector("#feed-view");
const feedList = document.querySelector("#feed-list");
const feedCount = document.querySelector("#feed-count");
const detailView = document.querySelector("#detail-view");
const detailCategory = document.querySelector("#detail-category");
const detailTitle = document.querySelector("#detail-title");
const recommendationList = document.querySelector("#recommendation-list");
const moodValue = document.querySelector("#mood-value");
const moodBadge = document.querySelector("#mood-badge");
const dataPointsValue = document.querySelector("#data-points");

let weights = { ...startingWeights };
let dataPoints = 0;
let mood = "Happy";
let feedEntries = [];
let selectedPost = null;
let idleTimer = null;
let isAppending = false;

function getPostById(id) {
  return posts.find((post) => post.id === id);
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
  card.innerHTML = `
    <div>
      <p class="category-label">${post.category}</p>
      <h3>${post.title}</h3>
    </div>
    <span class="card-link-label">Open post</span>
  `;

  card.addEventListener("click", () => openPost(post));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPost(post);
    }
  });

  return card;
}

function renderFeed() {
  const fragment = document.createDocumentFragment();
  feedEntries.forEach((post, index) => fragment.append(createCard(post, index)));
  feedList.replaceChildren(fragment);
  feedCount.textContent = `${feedEntries.length} cards`;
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
            <div class="weight-fill" style="width: ${percentages[category]}%"></div>
          </div>
        </div>
      `
    )
    .join("");
}

function setMood(nextMood) {
  mood = nextMood;
  renderCreature();
}

function restartIdleTimer() {
  window.clearTimeout(idleTimer);
  idleTimer = window.setTimeout(() => setMood("Sad"), idleDelay);
}

function recordActivity() {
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

function openPost(post) {
  selectedPost = post;
  detailCategory.textContent = post.category;
  detailTitle.textContent = post.title;
  feedView.hidden = true;
  detailView.hidden = false;
  feedPanel.scrollTop = 0;
  adjustWeight(post.category, 0.12);
  addData(1);
}

function reactToPost(kind) {
  if (!selectedPost) return;
  const change = kind === "like" ? 0.4 : -0.3;
  adjustWeight(selectedPost.category, change);
  addData(2);
}

function showFeed() {
  recordActivity();
  detailView.hidden = true;
  feedView.hidden = false;
  selectedPost = null;
  feedPanel.scrollTop = 0;
  feedList.querySelector(".post-card")?.focus();
}

function resetExperiment() {
  weights = { ...startingWeights };
  dataPoints = 0;
  mood = "Happy";
  selectedPost = null;
  feedEntries = initialPostIds.map(getPostById);
  detailView.hidden = true;
  feedView.hidden = false;
  feedPanel.scrollTop = 0;
  renderFeed();
  renderCreature();
  restartIdleTimer();
}

function handleFeedScroll() {
  recordActivity();
  if (feedView.hidden) return;

  const distanceFromBottom = feedPanel.scrollHeight - feedPanel.scrollTop - feedPanel.clientHeight;
  if (distanceFromBottom < 240) appendWeightedPosts();
}

document.querySelector("#like-button").addEventListener("click", () => reactToPost("like"));
document
  .querySelector("#not-interested-button")
  .addEventListener("click", () => reactToPost("not-interested"));
document.querySelector("#back-button").addEventListener("click", showFeed);
document.querySelector("#reset-button").addEventListener("click", resetExperiment);
feedPanel.addEventListener("scroll", handleFeedScroll, { passive: true });

resetExperiment();
