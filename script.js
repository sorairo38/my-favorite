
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
   if (pageId === "collection-page") updateCollection();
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


function updateHome() {
  const purchased = items.filter(
    item => item.status === "purchased"
  );

  const favorites = items.filter(
    item => item.favorite
  );

  const totalPrice = purchased.reduce(
    (total, item) => total + Number(item.price || 0),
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

  // 商品カードを作る
  function createItemCard(item) {
  const imageHTML = item.image
  ? `<img
      src="${escapeHTML(item.image)}"
      alt="${escapeHTML(item.name)}"
      onerror="this.outerHTML='<div class=no-image>画像を読み込めませんでした</div>'"
    >`
  : `<div class="no-image">No Image ♡</div>`;

    return `
      <div class="item-card">
        ${imageHTML}
        <p class="item-name">${escapeHTML(item.name)}</p>
        <p class="item-price">¥${Number(item.price || 0).toLocaleString("ja-JP")}</p>
        <p class="item-category">${escapeHTML(item.category || "")}</p>
      </div>
    `;
  }

  // 最近登録した商品
  const recentArea =
    document.getElementById("recent-items");

  if (items.length === 0) {
    recentArea.innerHTML =
      "<p>まだアイテムが登録されていません ♡</p>";
  } else {
    recentArea.innerHTML = items
      .slice()
      .reverse()
      .slice(0, 5)
      .map(createItemCard)
      .join("");
  }

  // お気に入り商品
  const favoriteArea =
    document.getElementById("home-favorites");

  if (favorites.length === 0) {
    favoriteArea.innerHTML =
      "<p>お気に入りの商品がここに表示されます。</p>";
  } else {
    favoriteArea.innerHTML = favorites
      .slice(0, 5)
      .map(createItemCard)
      .join("");
  }
}
// 商品一覧を表示する
function updateCollection() {
  const area = document.getElementById("collection-items");

  if (items.length === 0) {
    area.innerHTML = "<p>まだ商品が登録されていません ♡</p>";
    return;
  }

  area.innerHTML = items
    .slice()
    .reverse()
    .map(item => {
      const imageHTML = item.image
        ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" onerror="this.outerHTML='<div class=no-image>画像なし</div>'">`
        : `<div class="no-image">No Image ♡</div>`;

      return `
        <div class="item-card">
          ${imageHTML}
          <p class="item-name">${escapeHTML(item.name)}</p>
          <p class="item-price">¥${Number(item.price || 0).toLocaleString("ja-JP")}</p>
          <p class="item-category">${escapeHTML(item.category || "")}</p>
          <p>${escapeHTML(item.genre || "")}</p>
        </div>
      `;
    })
    .join("");
}

// 商品検索・絞り込み
function filterCollection() {
  const keyword = document.getElementById("search-item").value.toLowerCase();
  const category = document.getElementById("filter-category").value;
  const genre = document.getElementById("filter-genre").value.toLowerCase();

  const filteredItems = items.filter(item => {
    const nameMatch = (item.name || "").toLowerCase().includes(keyword);
    const categoryMatch = !category || item.category === category;
    const genreMatch = (item.genre || "").toLowerCase().includes(genre);

    return nameMatch && categoryMatch && genreMatch;
  });

  const area = document.getElementById("collection-items");

  if (filteredItems.length === 0) {
    area.innerHTML = "<p>該当する商品がありません ♡</p>";
    return;
  }

  area.innerHTML = filteredItems
    .slice()
    .reverse()
    .map(item => {
      const imageHTML = item.image
        ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" onerror="this.outerHTML='<div class=no-image>画像なし</div>'">`
        : `<div class="no-image">No Image ♡</div>`;

      return `
        <div class="item-card">
          ${imageHTML}
          <p class="item-name">${escapeHTML(item.name)}</p>
          <p class="item-price">¥${Number(item.price || 0).toLocaleString("ja-JP")}</p>
          <p class="item-category">${escapeHTML(item.category || "")}</p>
          <p>${escapeHTML(item.genre || "")}</p>
        </div>
      `;
    })
    .join("");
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
   const searchItem = document.getElementById("search-item");
  if (searchItem) {
    searchItem.addEventListener("input", filterCollection);
  }

  const filterCategory = document.getElementById("filter-category");
  if (filterCategory) {
    filterCategory.addEventListener("change", filterCollection);
  }

  const filterGenre = document.getElementById("filter-genre");
  if (filterGenre) {
    filterGenre.addEventListener("input", filterCollection);
  }
  const itemForm = document.getElementById("item-form");
  if (itemForm) {
    itemForm.addEventListener("submit", addItem);
  }
  const addButton = document.getElementById("add-item-button");
  if (addButton) {
    addButton.addEventListener("click", () => {
      showPage("register-page");
    });
  }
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

