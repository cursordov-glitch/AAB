const posts = [
  {
    user: "urbanpixels",
    location: "New York, USA",
    image: "https://picsum.photos/seed/city/900/900",
    caption: "Golden hour over the avenue.",
    likes: 1284,
    comments: ["This is unreal 🔥", "Color grading is perfect!"]
  },
  {
    user: "mountainlens",
    location: "Banff, Canada",
    image: "https://picsum.photos/seed/mountain/900/900",
    caption: "Cold air, warm coffee, wild views.",
    likes: 973,
    comments: ["Need this trip.", "Where exactly is this spot?"]
  },
  {
    user: "foodframes",
    location: "Austin, USA",
    image: "https://picsum.photos/seed/food/900/900",
    caption: "Brunch that deserves a photoshoot.",
    likes: 562,
    comments: ["Saved for later 😋"]
  }
];

const suggested = ["travelvibe", "dailydesign", "captureclub", "streetpalette"];

const storyUsers = ["you", "mia", "nate", "jules", "kai", "rio", "ava"];

function renderStories() {
  const storyContainer = document.getElementById("stories");
  storyUsers.forEach((name, idx) => {
    const node = document.createElement("div");
    node.className = "story";
    node.innerHTML = `
      <img src="https://picsum.photos/seed/story-${idx}/90/90" alt="${name}'s story" />
      <p>${name}</p>
    `;
    storyContainer.appendChild(node);
  });
}

function renderSuggestions() {
  const list = document.getElementById("suggestions");
  list.innerHTML = suggested
    .map((user) => `<li><strong>${user}</strong> · Follow</li>`)
    .join("");
}

function renderFeed() {
  const feed = document.getElementById("feed");
  const template = document.getElementById("postTemplate");

  posts.forEach((post) => {
    const fragment = template.content.cloneNode(true);
    const avatar = fragment.querySelector(".avatar");
    avatar.src = `https://picsum.photos/seed/${post.user}/80/80`;
    avatar.alt = `${post.user} avatar`;

    fragment.querySelector(".post-user").textContent = post.user;
    fragment.querySelector(".post-location").textContent = post.location;

    const image = fragment.querySelector(".post-image");
    image.src = post.image;
    image.alt = `Post by ${post.user}`;

    const likesNode = fragment.querySelector(".likes");
    likesNode.textContent = `${post.likes.toLocaleString()} likes`;

    fragment.querySelector(
      ".caption"
    ).innerHTML = `<span>${post.user}</span> ${post.caption}`;

    const commentsNode = fragment.querySelector(".comments");
    commentsNode.innerHTML = post.comments
      .map((comment) => `<li>${comment}</li>`)
      .join("");

    const likeButton = fragment.querySelector(".like-btn");
    let liked = false;
    likeButton.addEventListener("click", () => {
      liked = !liked;
      post.likes += liked ? 1 : -1;
      likeButton.textContent = liked ? "♥" : "♡";
      likesNode.textContent = `${post.likes.toLocaleString()} likes`;
    });

    const commentForm = fragment.querySelector(".comment-form");
    const input = commentForm.querySelector("input");
    commentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = input.value.trim();
      if (!value) return;
      const item = document.createElement("li");
      item.textContent = `you_creator ${value}`;
      commentsNode.appendChild(item);
      input.value = "";
    });

    feed.appendChild(fragment);
  });
}

function setupThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  toggle.addEventListener("change", () => {
    document.documentElement.classList.toggle("dark", toggle.checked);
  });
}

renderStories();
renderSuggestions();
renderFeed();
setupThemeToggle();
