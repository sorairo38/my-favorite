
/* =========================
   My Favorite Closet
   アイテム管理プログラム
========================= */

// アイテムデータ
let items = [];

// サイト設定
let settings = {
  theme: "yamikawaii",
  viewMode: "card"
};

// 保存データを読み込む
function loadItems() {
  const savedItems = localStorage.getItem(
    "myFavoriteClosetItems"
  );

  if (savedItems) {
    items = JSON.parse(savedItems);
  }
}

// アイテムを保存する
function saveItems() {
  localStorage.setItem(
    "myFavoriteClosetItems",
    JSON.stringify(items)
  );
}

// 設定を読み込む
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

// 設定を保存する
function saveSettings() {
  localStorage.setItem(
    "myFavoriteClosetSettings",
    JSON.stringify(settings)
  );
}

// アイテムを新しく登録する
function addItem(item) {
  item.id = Date.now();
  item.createdAt = new Date().toISOString();

  items.push(item);

  saveItems();
}

// アイテムを削除する
function deleteItem(id) {
  items = items.filter(item => item.id !== id);

  saveItems();
}

// アイテムを編集する
function updateItem(id, updatedItem) {
  items = items.map(item => {
    if (item.id === id) {
      return {
        ...item,
        ...updatedItem
      };
    }

    return item;
  });

  saveItems();
}

// 登録アイテム数を取得する
function getTotalItems() {
  return items.length;
}

// 購入済みアイテム数を取得する
function getPurchasedItems() {
  return items.filter(
    item => item.status === "purchased"
  ).length;
}

// お気に入り数を取得する
function getFavoriteItems() {
  return items.filter(
    item => item.favorite
  ).length;
}

// 購入済み商品の合計金額
function getTotalPrice() {
  return items
    .filter(item => item.status === "purchased")
    .reduce((total, item) => total + Number(item.price || 0), 0);
}

// サイト起動
function initializeSite() {
  console.log("My Favorite Closet 起動！");
  console.log("登録アイテム数：" + getTotalItems());
}

loadItems();
loadSettings();
initializeSite();

