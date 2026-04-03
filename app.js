const storiesData = [
  'maria',
  'jordan',
  'ava',
  'kai',
  'mia',
  'leo',
  'sofia',
  'liam'
];

const suggestionsData = ['design.daily', 'foodloops', 'streetpixels', 'trailgram'];

const initialPosts = [
  {
    id: 1,
    username: 'maria',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80',
    caption: 'Golden hour downtown 🌆',
    likes: 184,
    minutesAgo: 12,
    liked: false
  },
  {
    id: 2,
    username: 'kai',
    image:
      'https://images.unsplash.com/photo-1516569422865-8d6f89be940e?auto=format&fit=crop&w=1000&q=80',
    caption: 'Surf + sunset = perfect evening 🌊',
    likes: 321,
    minutesAgo: 47,
    liked: false
  },
  {
    id: 3,
    username: 'ava',
    image:
      'https://images.unsplash.com/photo-1499084732479-de2c02d45fc4?auto=format&fit=crop&w=1000&q=80',
    caption: 'Morning coffee with vinyl tunes ☕🎵',
    likes: 76,
    minutesAgo: 103,
    liked: false
  }
];

const storageKey = 'snapgram.posts.v1';
const feedEl = document.getElementById('feed');
const storiesEl = document.getElementById('stories');
const suggestionsEl = document.getElementById('suggestions');
const postDialog = document.getElementById('postDialog');
const postForm = document.getElementById('postForm');

let posts = loadPosts();

renderStories();
renderSuggestions();
renderFeed();

function loadPosts() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) {
    return structuredClone(initialPosts);
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : structuredClone(initialPosts);
  } catch {
    return structuredClone(initialPosts);
  }
}

function savePosts() {
  localStorage.setItem(storageKey, JSON.stringify(posts));
}

function initials(name) {
  return name.slice(0, 2).toUpperCase();
}

function renderStories() {
  storiesEl.innerHTML = '';

  storiesData.forEach((name) => {
    const item = document.createElement('article');
    item.className = 'story';
    item.innerHTML = `
      <div class="avatar">${initials(name)}</div>
      <small>${name}</small>
    `;
    storiesEl.append(item);
  });
}

function renderSuggestions() {
  suggestionsEl.innerHTML = '';
  suggestionsData.forEach((name) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>@${name}</span><button class="cta">Follow</button>`;
    suggestionsEl.append(li);
  });
}

function renderFeed() {
  feedEl.innerHTML = '';
  const template = document.getElementById('postTemplate');

  posts.forEach((post) => {
    const fragment = template.content.cloneNode(true);

    fragment.querySelector('.avatar').textContent = initials(post.username);
    fragment.querySelector('.username').textContent = post.username;
    fragment.querySelector('.meta').textContent = `${post.minutesAgo}m ago`;

    const image = fragment.querySelector('.post-image');
    image.src = post.image;
    image.alt = `${post.username}'s photo`;

    const likeButton = fragment.querySelector('.like-btn');
    likeButton.classList.toggle('liked', post.liked);
    likeButton.textContent = post.liked ? '♥' : '♡';

    fragment.querySelector('.likes').textContent = `${post.likes.toLocaleString()} likes`;
    fragment.querySelector('.caption').textContent = `${post.username}: ${post.caption}`;

    likeButton.addEventListener('click', () => toggleLike(post.id));

    const commentForm = fragment.querySelector('.comment-form');
    commentForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = commentForm.querySelector('input');
      if (input.value.trim()) {
        input.value = '';
        input.placeholder = 'Comment added ✔';
        setTimeout(() => {
          input.placeholder = 'Add a comment...';
        }, 1000);
      }
    });

    feedEl.append(fragment);
  });
}

function toggleLike(postId) {
  posts = posts.map((post) => {
    if (post.id !== postId) return post;

    const liked = !post.liked;
    return {
      ...post,
      liked,
      likes: liked ? post.likes + 1 : post.likes - 1
    };
  });

  savePosts();
  renderFeed();
}

document.getElementById('newPostBtn').addEventListener('click', () => {
  postDialog.showModal();
});

document.getElementById('cancelPost').addEventListener('click', () => {
  postDialog.close();
});

postForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(postForm);

  const newPost = {
    id: Date.now(),
    username: String(data.get('username')).trim().toLowerCase(),
    image: String(data.get('image')).trim(),
    caption: String(data.get('caption')).trim(),
    likes: 0,
    minutesAgo: 0,
    liked: false
  };

  if (!newPost.username || !newPost.image || !newPost.caption) {
    return;
  }

  posts.unshift(newPost);
  savePosts();
  renderFeed();
  postForm.reset();
  postDialog.close();
});
