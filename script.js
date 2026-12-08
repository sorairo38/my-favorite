
/* =========================
   My Favorite Closet
   アイテム登録・表示機能
========================= */

let items = [];

let settings = {
  theme: "yamikawaii",
  viewMode: "card"
};

// データ読み込み
function loadItems() {
  try {
    const savedItems = localStorage.getItem(
      "myFavoriteClosetItems"
    );
    items = savedItems ? JSON.parse(savedItems) : [];
    if (!Array.isArray(items)) items = [];
  } catch (error) {
    items = [];
    console.error("アイテムデータを読み込めませんでした。", error);
  }
}

// データ保存
function saveItems() {
  localStorage.setItem(
    "myFavoriteClosetItems",
    JSON.stringify(items)
  );
}

// 画面切り替え
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.hidden = page.id !== pageId;
  });

  const addButton = document.getElementById("add-item-button");
  addButton.hidden = pageId === "register-page";
}

// アイテム登録
function addItem(event) {
  event.preventDefault();

  const item = {
    id: Date.now(),
    name: document.getElementById("item-name").value,
    image: document.getElementById("item-image").value,
    price: Number(document.getElementById("item-price").value),
    category: document.getElementById("item-category").value,
    genre: document.getElementById("item-genre").value,
    status: document.getElementById("item-status").value,
    date: document.getElementById("item-date").value,
    url: document.getElementById("item-url").value,
    memo: document.getElementById("item-memo").value,
    favorite: document.getElementById("item-favorite").checked,
    createdAt: new Date().toISOString()
  };

  items.push(item);
  saveItems();

  document.getElementById("item-form").reset();

  updateHome();
  showPage("home-page");

  alert("アイテムを登録したよ！♡");
}

// ホーム画面を更新
function updateHome() {
  const purchased = items.filter(
    item => item.status === "purchased"
  );

  const favorites = items.filter(
    item => item.favorite
  );

  const totalPrice = purchased.reduce(
    (total, item) => total + item.price,
    0
  );

  document.getElementById("total-items").textContent =
    items.length;

  document.getElementById("purchased-items").textContent =
    purchased.length;

  document.getElementById("favorite-items").textContent =
    favorites.length;

  document.getElementById("total-price").textContent =
    "¥" + totalPrice.toLocaleString("ja-JP");

  // 最近登録したアイテム
  const recentArea = document.getElementById("recent-items");

  if (items.length === 0) {
    recentArea.innerHTML =
      "<p>まだアイテムが登録されていません ♡</p>";
  } else {
    recentArea.innerHTML = items
      .slice()
      .reverse()
      .slice(0, 5)
      .map(item => `
        <div class="summary-card">
          <p>${escapeHTML(item.name)}</p>
          <strong>¥${item.price.toLocaleString("ja-JP")}</strong>
        </div>
      `).join("");
  }

  // お気に入り
  const favoriteArea =
    document.getElementById("home-favorites");

  if (favorites.length === 0) {
    favoriteArea.innerHTML =
      "<p>お気に入りの商品がここに表示されます。</p>";
  } else {
    favoriteArea.innerHTML = favorites
      .slice(0, 5)
      .map(item => `
        <div class="summary-card">
          <p>♡ ${escapeHTML(item.name)}</p>
          <strong>¥${item.price.toLocaleString("ja-JP")}</strong>
        </div>
      `).join("");
  }
}

// HTMLに文字を安全に表示する
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// 初期設定
function initializeSite() {
  loadItems();
  updateHome();

  document.getElementById("item-form")
    .addEventListener("submit", addItem);

  document.getElementById("add-item-button")
    .addEventListener("click", () => {
      showPage("register-page");
    });

  document.querySelectorAll(".bottom-nav button")
    .forEach(button => {
      button.addEventListener("click", () => {
        const pageId = button.dataset.page;

        if (document.getElementById(pageId)) {
          showPage(pageId);
        } else {
          alert("このページはこれから作っていくよ！♡");
        }
      });
    });

  showPage("home-page");
}

initializeSite();

