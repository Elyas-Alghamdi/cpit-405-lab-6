// Elyas Abdullah Alghamdi - 2336000 - CPIT-405 Lab 6

// ---------- Cookie helpers ----------
function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = name + "=" + encodeURIComponent(value) + "; expires=" + expires + "; path=/";
}

function getCookie(name) {
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    const [key, ...rest] = part.split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
}

// ---------- Elements ----------
const likeBtn = document.getElementById("like-btn");
const dislikeBtn = document.getElementById("dislike-btn");
const likeCount = document.getElementById("like-count");
const dislikeCount = document.getElementById("dislike-count");
const commentInput = document.getElementById("comment-input");
const submitBtn = document.getElementById("submit-btn");
const resetBtn = document.getElementById("reset-btn");
const commentsList = document.getElementById("comments");
const message = document.getElementById("message");

// ---------- Step 2: initial state ----------
const BASE_LIKES = 100;
const BASE_DISLIKES = 20;
let likes = BASE_LIKES;
let dislikes = BASE_DISLIKES;
let comments = [];

function loadState() {
  const vote = getCookie("vote");          // "like" | "dislike" | null
  if (vote === "like") likes++;
  if (vote === "dislike") dislikes++;

  const saved = getCookie("comments");
  comments = saved ? JSON.parse(saved) : [];
}

function render() {
  likeCount.textContent = likes;
  dislikeCount.textContent = dislikes;

  const vote = getCookie("vote");
  likeBtn.disabled = dislikeBtn.disabled = vote !== null;
  likeBtn.classList.toggle("chosen", vote === "like");
  dislikeBtn.classList.toggle("chosen", vote === "dislike");

  commentsList.innerHTML = "";
  comments.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    commentsList.appendChild(li);
  });

  const hasCommented = getCookie("commented") === "true";
  submitBtn.disabled = commentInput.disabled = hasCommented;
  commentInput.placeholder = hasCommented ? "You already commented." : "Write a comment...";
}

// ---------- Step 3: like / dislike ----------
function vote(type) {
  if (getCookie("vote")) return; // already voted
  if (type === "like") likes++;
  else dislikes++;
  setCookie("vote", type, 30);

  const btn = type === "like" ? likeBtn : dislikeBtn;
  btn.classList.add("pop");
  setTimeout(() => btn.classList.remove("pop"), 300);

  message.textContent = "";
  render();
}

likeBtn.addEventListener("click", () => vote("like"));
dislikeBtn.addEventListener("click", () => vote("dislike"));

// ---------- Step 4: comment ----------
submitBtn.addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (!text) return;
  if (getCookie("commented") === "true") return;

  comments.push(text);
  setCookie("comments", JSON.stringify(comments), 30);
  setCookie("commented", "true", 30);
  commentInput.value = "";
  message.textContent = "";
  render();
});

// ---------- Step 5: reset ----------
resetBtn.addEventListener("click", () => {
  deleteCookie("vote");
  deleteCookie("comments");
  deleteCookie("commented");
  likes = BASE_LIKES;
  dislikes = BASE_DISLIKES;
  comments = [];
  commentInput.value = "";
  render();
  message.textContent = "Your vote and comment were reset. You can vote again.";
});

// ---------- Step 6: restore state on page load ----------
loadState();
render();
