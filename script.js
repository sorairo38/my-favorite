
/* =========================
   My Favorite Closet
   基本プログラム
========================= */

// 商品データを保存する場所
let items = [];

// サイトの設定
let settings = {
  theme: "yamikawaii",
  viewMode: "card"
};

// サイトの起動処理
function initializeSite() {
  console.log("My Favorite Closet 起動！");
  console.log("お気に入りのコレクションを管理しよう♡");
}

// 商品データを保存する関数
function saveItems() {
  localStorage.setItem(
    "myFavoriteClosetItems",
    JSON.stringify(items)
  );
}

// 商品データを読み込む関数
function loadItems() {
  const savedItems = localStorage.getItem(
    "myFavoriteClosetItems"
  );

  if (savedItems) {
    items = JSON.parse(savedItems);
  }
}

// 設定を保存する関数
function saveSettings() {
  localStorage.setItem(
    "myFavoriteClosetSettings",
    JSON.stringify(settings)
  );
}

// 設定を読み込む関数
function loadSettings() {
  const savedSettings = localStorage.getItem(
    "myFavoriteClosetSettings"
  );

  if (savedSettings) {
    settings = {
      ...settings,
      ...JSON.parse(savedSettings)
    };
  }
}

// サイトを起動
loadItems();
loadSettings();
initializeSite();
