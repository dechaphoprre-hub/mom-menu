(() => {
  const STORAGE_KEY = "mom_food_menu_v3";

  const DEFAULT_SHOPS = [
    { id: "chawang", name: "ร้านครัว ฉวาง/ดาวใต้", emoji: "🍛" },
    { id: "khunya", name: "ร้านคุณยา", emoji: "🍮" },
    { id: "jemuay", name: "ร้านเจ๊หมวย ศรีเพชร", emoji: "🥣" },
    { id: "fishnoodle", name: "ร้านก๋วยเตี๋ยวปลา ศรีเพชร", emoji: "🍜" },
    { id: "radna", name: "ร้านราดหน้าศรีเพชร", emoji: "🍝" },
    { id: "padthai", name: "ร้านผัดไทย ศรีเพชร", emoji: "🥘" },
    { id: "donwai", name: "ตลาดดอนหวาย", emoji: "🛒" },
    { id: "market77", name: "ตลาด 77", emoji: "🐟" },
    { id: "bigc3", name: "Big C สาย 3", emoji: "🏬" },
    { id: "nonggrace", name: "ครัวน้องเกรส", emoji: "🍖" },
  ];

  const DEFAULT_DISHES = [
    // ร้านครัว ฉวาง/ดาวใต้
    {
      id: "m1",
      name: "ต้มกะทิใบเหลียง",
      shopId: "chawang",
      foodType: "กับข้าว / ของทอด",
      note: "",
      emoji: "🥬",
      photo: "",
      favorite: true,
    },
    {
      id: "m2",
      name: "ปลาทูต้มหวาน",
      shopId: "chawang",
      foodType: "กับข้าว / ของทอด",
      note: "",
      emoji: "🐟",
      photo: "",
      favorite: true,
    },
    {
      id: "m3",
      name: "ปลาทอด",
      shopId: "chawang",
      foodType: "กับข้าว / ของทอด",
      note: "",
      emoji: "🐠",
      photo: "",
      favorite: false,
    },

    // ร้านคุณยา
    {
      id: "m4",
      name: "ขนมจีนน้ำยา",
      shopId: "khunya",
      foodType: "เส้น / ก๋วยเตี๋ยว",
      note: "",
      emoji: "🍜",
      photo: "",
      favorite: true,
    },
    {
      id: "m5",
      name: "ข้าวเหนียวเหลืองหน้ากุ้ง",
      shopId: "khunya",
      foodType: "ขนม / ของกินเล่น",
      note: "",
      emoji: "🍤",
      photo: "",
      favorite: true,
    },
    {
      id: "m6",
      name: "ลูกเดือย (ขนมหวาน)",
      shopId: "khunya",
      foodType: "ขนม / ของกินเล่น",
      note: "ขนมหวาน",
      emoji: "🍮",
      photo: "",
      favorite: false,
    },
    {
      id: "m7",
      name: "สาคู (ขนมหวาน)",
      shopId: "khunya",
      foodType: "ขนม / ของกินเล่น",
      note: "ขนมหวาน",
      emoji: "🍨",
      photo: "",
      favorite: false,
    },

    // ร้านเจ๊หมวย ศรีเพชร
    {
      id: "m8",
      name: "ข้าวต้มปลากะพง",
      shopId: "jemuay",
      foodType: "ข้าว / จานเดียว",
      note: "",
      emoji: "🥣",
      photo: "",
      favorite: true,
    },
    {
      id: "m9",
      name: "เส้นใหญ่เย็นตาโฟลูกชิ้นปลา",
      shopId: "jemuay",
      foodType: "เส้น / ก๋วยเตี๋ยว",
      note: "",
      emoji: "🍥",
      photo: "",
      favorite: true,
    },

    // ร้านก๋วยเตี๋ยวปลา ศรีเพชร
    {
      id: "m10",
      name: "เส้นหมี่น้ำ ไม่ใส่ถั่วงอก",
      shopId: "fishnoodle",
      foodType: "เส้น / ก๋วยเตี๋ยว",
      note: "ไม่ใส่ถั่วงอก • 20 บาท",
      emoji: "🍜",
      photo: "",
      favorite: true,
    },

    // ร้านราดหน้าศรีเพชร
    {
      id: "m11",
      name: "เส้นใหญ่ผัดซีอิ๊ว",
      shopId: "radna",
      foodType: "เส้น / ก๋วยเตี๋ยว",
      note: "",
      emoji: "🍝",
      photo: "",
      favorite: false,
    },

    // ร้านผัดไทย ศรีเพชร
    {
      id: "m12",
      name: "ผัดไทย 3 รส ไม่ใส่พริก",
      shopId: "padthai",
      foodType: "เส้น / ก๋วยเตี๋ยว",
      note: "ไม่ใส่พริก",
      emoji: "🥘",
      photo: "",
      favorite: false,
    },

    // ตลาดดอนหวาย
    {
      id: "m13",
      name: "หมูทุบ",
      shopId: "donwai",
      foodType: "ขนม / ของกินเล่น",
      note: "",
      emoji: "🥓",
      photo: "",
      favorite: false,
    },
    {
      id: "m14",
      name: "เม็ดมะม่วงโรยงาดำ",
      shopId: "donwai",
      foodType: "ขนม / ของกินเล่น",
      note: "",
      emoji: "🥜",
      photo: "",
      favorite: false,
    },
    {
      id: "m15",
      name: "ขนมแป้งไส้มะพร้าวโรยงา",
      shopId: "donwai",
      foodType: "ขนม / ของกินเล่น",
      note: "",
      emoji: "🥥",
      photo: "",
      favorite: false,
    },
    {
      id: "m16",
      name: "ข้าวตังหน้าหมูหยอง",
      shopId: "donwai",
      foodType: "ขนม / ของกินเล่น",
      note: "",
      emoji: "🍘",
      photo: "",
      favorite: false,
    },
    {
      id: "m17",
      name: "เมี่ยงคำ",
      shopId: "donwai",
      foodType: "ขนม / ของกินเล่น",
      note: "",
      emoji: "🌿",
      photo: "",
      favorite: false,
    },
    {
      id: "m18",
      name: "ถั่วเหลืองเป็นขวด",
      shopId: "donwai",
      foodType: "เครื่องดื่ม",
      note: "",
      emoji: "🥛",
      photo: "",
      favorite: false,
    },
    {
      id: "m19",
      name: "ถั่วทอด",
      shopId: "donwai",
      foodType: "ขนม / ของกินเล่น",
      note: "",
      emoji: "🫘",
      photo: "",
      favorite: false,
    },
    {
      id: "m20",
      name: "บ๊ะจ่างใส่แปะก๊วย",
      shopId: "donwai",
      foodType: "ข้าว / จานเดียว",
      note: "ใส่แปะก๊วย",
      emoji: "🍙",
      photo: "",
      favorite: false,
    },

    // ตลาด 77
    {
      id: "m21",
      name: "ปลากะพงทอดตัวใหญ่",
      shopId: "market77",
      foodType: "กับข้าว / ของทอด",
      note: "ตัวใหญ่",
      emoji: "🐟",
      photo: "",
      favorite: true,
    },
    {
      id: "m22",
      name: "น้ำฟักทอง",
      shopId: "market77",
      foodType: "เครื่องดื่ม",
      note: "",
      emoji: "🎃",
      photo: "",
      favorite: false,
    },

    // Big C สาย 3
    {
      id: "m23",
      name: "กระเพาะปลา",
      shopId: "bigc3",
      foodType: "ข้าว / จานเดียว",
      note: "",
      emoji: "🍲",
      photo: "",
      favorite: false,
    },
    {
      id: "m24",
      name: "กุยช่ายทอด",
      shopId: "bigc3",
      foodType: "ขนม / ของกินเล่น",
      note: "",
      emoji: "🥟",
      photo: "",
      favorite: false,
    },
    {
      id: "m25",
      name: "หมูแผ่น",
      shopId: "bigc3",
      foodType: "ขนม / ของกินเล่น",
      note: "",
      emoji: "🥓",
      photo: "",
      favorite: false,
    },

    // ครัวน้องเกรส
    {
      id: "m26",
      name: "ยำมะม่วง",
      shopId: "nonggrace",
      foodType: "กับข้าว / ของทอด",
      note: "",
      emoji: "🥭",
      photo: "",
      favorite: false,
    },
    {
      id: "m27",
      name: "หมูทอด",
      shopId: "nonggrace",
      foodType: "กับข้าว / ของทอด",
      note: "",
      emoji: "🍖",
      photo: "",
      favorite: false,
    },
  ];

  let state = loadState();
  let activeShop = "chawang"; // shopId | 'all' | 'favorites'
  let sidebarCollapsed = window.innerWidth <= 820;
  let caregiverMode = false;
  let voiceEnabled = true;
  let selectedIds = new Set();
  let pendingPhotoDataUrl = "";
  let quickCameraTargetDishId = null;
  let searchQuery = "";

  // DOM References
  const appLayout = document.getElementById("appLayout");
  const collapseSidebarBtn = document.getElementById("collapseSidebarBtn");
  const collapseSidebarIcon = document.getElementById("collapseSidebarIcon");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const sidebarAddShopBtn = document.getElementById("sidebarAddShopBtn");
  const shopNav = document.getElementById("shopNav");
  const menuGrid = document.getElementById("menuGrid");
  const emptyState = document.getElementById("emptyState");
  const currentShopTitle = document.getElementById("currentShopTitle");
  const dishCountBadge = document.getElementById("dishCountBadge");
  const selectedStatBadge = document.getElementById("selectedStatBadge");
  const addDishInShopBtn = document.getElementById("addDishInShopBtn");

  const quickAddDishBtn = document.getElementById("quickAddDishBtn");
  const voiceToggleBtn = document.getElementById("voiceToggleBtn");
  const voiceToggleIcon = document.getElementById("voiceToggleIcon");
  const voiceToggleLabel = document.getElementById("voiceToggleLabel");

  const caregiverModeBtn = document.getElementById("caregiverModeBtn");
  const caregiverBar = document.getElementById("caregiverBar");
  const exitCaregiverBtn = document.getElementById("exitCaregiverBtn");
  const searchInput = document.getElementById("searchInput");

  const selectionTray = document.getElementById("selectionTray");
  const selectedCountBadge = document.getElementById("selectedCountBadge");
  const selectedPreviewList = document.getElementById("selectedPreviewList");
  const viewOrderBtn = document.getElementById("viewOrderBtn");
  const clearSelectionBtn = document.getElementById("clearSelectionBtn");

  const orderModal = document.getElementById("orderModal");
  const orderModalBody = document.getElementById("orderModalBody");
  const copyOrderBtn = document.getElementById("copyOrderBtn");
  const clearAndCloseOrderBtn = document.getElementById("clearAndCloseOrderBtn");

  const addDishBtn = document.getElementById("addDishBtn");
  const dishModal = document.getElementById("dishModal");
  const dishModalTitle = document.getElementById("dishModalTitle");
  const dishForm = document.getElementById("dishForm");
  const dishIdInput = document.getElementById("dishIdInput");
  const dishNameInput = document.getElementById("dishNameInput");
  const dishShopInput = document.getElementById("dishShopInput");
  const dishTypeInput = document.getElementById("dishTypeInput");
  const newShopInlineGroup = document.getElementById("newShopInlineGroup");
  const newShopInlineName = document.getElementById("newShopInlineName");
  const dishNoteInput = document.getElementById("dishNoteInput");
  const dishEmojiInput = document.getElementById("dishEmojiInput");
  const dishFavoriteInput = document.getElementById("dishFavoriteInput");
  const dishCameraInput = document.getElementById("dishCameraInput");
  const dishPhotoInput = document.getElementById("dishPhotoInput");
  const quickCameraInput = document.getElementById("quickCameraInput");
  const dishPhotoPreview = document.getElementById("dishPhotoPreview");
  const removePhotoBtn = document.getElementById("removePhotoBtn");

  const manageShopsBtn = document.getElementById("manageShopsBtn");
  const shopModal = document.getElementById("shopModal");
  const shopManageList = document.getElementById("shopManageList");
  const addShopForm = document.getElementById("addShopForm");
  const newShopEmoji = document.getElementById("newShopEmoji");
  const newShopName = document.getElementById("newShopName");

  const printMenuBtn = document.getElementById("printMenuBtn");
  const exportDataBtn = document.getElementById("exportDataBtn");
  const importDataInput = document.getElementById("importDataInput");
  const toastEl = document.getElementById("toast");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.shops) && Array.isArray(parsed.dishes)) {
          return parsed;
        }
      }
    } catch (err) {
      console.error("Failed to load state:", err);
    }
    return {
      shops: DEFAULT_SHOPS,
      dishes: DEFAULT_DISHES,
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast("พื้นที่จัดเก็บในเบราว์เซอร์เต็ม แนะนำให้สำรองข้อมูลหรือลดขนาดรูป");
      console.error(err);
    }
  }

  function speakThai(text) {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "th-TH";
      utter.rate = 0.88;
      window.speechSynthesis.speak(utter);
    } catch (err) {
      console.warn("Speech synthesis unavailable:", err);
    }
  }

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 2600);
  }

  function getShopById(id) {
    return state.shops.find((s) => s.id === id);
  }

  function getShopName(shopId) {
    return getShopById(shopId)?.name || "ร้านประจำ";
  }

  function isNarrowScreen() {
    return window.innerWidth <= 820;
  }

  function applySidebarState() {
    appLayout.classList.toggle("sidebar-collapsed", sidebarCollapsed);
    collapseSidebarIcon.textContent = sidebarCollapsed ? "»" : "◧";
    sidebarBackdrop.classList.toggle("hidden", sidebarCollapsed || !isNarrowScreen());
  }

  function toggleSidebar(forceCollapsed = null) {
    sidebarCollapsed = forceCollapsed !== null ? forceCollapsed : !sidebarCollapsed;
    applySidebarState();
  }

  function countDishesForTab(tabId) {
    if (tabId === "all") return state.dishes.length;
    if (tabId === "favorites") return state.dishes.filter((d) => d.favorite).length;
    return state.dishes.filter((d) => d.shopId === tabId).length;
  }

  function renderShops() {
    shopNav.innerHTML = "";

    const appendSectionLabel = (text) => {
      const el = document.createElement("div");
      el.className = "sidebar-section-label";
      el.textContent = text;
      shopNav.appendChild(el);
    };

    const appendTab = (tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.title = tab.name;
      btn.className = `sidebar-item${activeShop === tab.id ? " active" : ""}`;
      const count = countDishesForTab(tab.id);
      btn.innerHTML = `
        <span class="sidebar-item-left">
          <span class="sidebar-item-icon">${escapeHtml(tab.emoji || "🏪")}</span>
          <span class="sidebar-item-label">${escapeHtml(tab.name)}</span>
        </span>
        <span class="sidebar-item-count">${count}</span>
      `;
      btn.addEventListener("click", () => {
        activeShop = tab.id;
        renderShops();
        renderMenu();
        if (isNarrowScreen()) {
          toggleSidebar(true);
        }
      });
      shopNav.appendChild(btn);
    };

    appendSectionLabel("ภาพรวม");
    appendTab({ id: "all", name: "เมนูทุกร้าน", emoji: "🍽️" });
    appendTab({ id: "favorites", name: "เมนูโปรดของแม่", emoji: "⭐" });

    appendSectionLabel("ร้านประจำ");
    state.shops.forEach(appendTab);
  }

  function getFilteredDishes() {
    return state.dishes.filter((dish) => {
      if (activeShop === "favorites" && !dish.favorite) return false;
      if (activeShop !== "favorites" && activeShop !== "all" && dish.shopId !== activeShop) {
        return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const shopName = getShopName(dish.shopId);
        const hay = `${dish.name} ${shopName} ${dish.foodType || ""} ${dish.note || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderMenu() {
    const dishes = getFilteredDishes();

    if (activeShop === "favorites") {
      currentShopTitle.textContent = "⭐ เมนูโปรดของแม่";
      addDishInShopBtn.textContent = "＋ เพิ่มเมนูใหม่";
    } else if (activeShop === "all") {
      currentShopTitle.textContent = "🍽️ เมนูทุกร้าน";
      addDishInShopBtn.textContent = "＋ เพิ่มเมนูใหม่";
    } else {
      const shop = getShopById(activeShop);
      currentShopTitle.textContent = shop ? `${shop.emoji} ${shop.name}` : "เมนูอาหาร";
      addDishInShopBtn.textContent = "＋ เพิ่มเมนูในร้านนี้";
    }

    dishCountBadge.textContent = `${dishes.length} เมนู`;
    menuGrid.innerHTML = "";

    if (dishes.length === 0) {
      emptyState.classList.remove("hidden");
      return;
    }
    emptyState.classList.add("hidden");

    dishes.forEach((dish) => {
      const isSelected = selectedIds.has(dish.id);
      const shopName = getShopName(dish.shopId);
      const card = document.createElement("article");
      card.className = `dish-card${isSelected ? " selected" : ""}`;
      card.setAttribute("role", "listitem");

      const mediaHtml = dish.photo
        ? `<img src="${dish.photo}" alt="${escapeHtml(dish.name)}" loading="lazy" />`
        : `<span class="dish-emoji-fallback">${escapeHtml(dish.emoji || "🍽️")}</span>`;

      const showQuickCameraBtn = !dish.photo || caregiverMode;
      const quickCameraLabel = dish.photo ? "📸 ถ่ายใหม่" : "📸 ถ่ายรูปเมนูนี้";

      card.innerHTML = `
        <div class="dish-media">
          ${mediaHtml}
          ${dish.favorite ? `<span class="dish-fav-badge">⭐ เมนูโปรด</span>` : ""}
          ${isSelected ? `<span class="dish-selected-ribbon">✓ แม่เลือกแล้ว</span>` : ""}
          ${
            showQuickCameraBtn
              ? `<button type="button" class="quick-camera-btn no-print" title="ถ่ายรูปอาหารบันทึกไว้สำหรับเมนูนี้">${quickCameraLabel}</button>`
              : ""
          }
        </div>
        <div class="dish-body">
          <h3 class="dish-name">${escapeHtml(dish.name)}</h3>
          <div class="dish-badges-row">
            <span class="dish-restaurant">📍 ${escapeHtml(shopName)}</span>
            ${dish.foodType ? `<span class="dish-type-tag">${escapeHtml(dish.foodType)}</span>` : ""}
          </div>
          ${dish.note ? `<p class="dish-note">${escapeHtml(dish.note)}</p>` : ""}
          <div class="dish-card-footer no-print">
            <button type="button" class="select-dish-btn">
              ${isSelected ? "✓ เลือกเมนูนี้แล้ว" : "อยากกินเมนูนี้"}
            </button>
            <button type="button" class="speak-btn" title="ฟังเสียงอ่านชื่อเมนู">🔊</button>
          </div>
          ${
            caregiverMode
              ? `<div class="caregiver-card-actions no-print">
                   <button type="button" class="btn btn-secondary edit-dish-btn">✏️ แก้ไข</button>
                   <button type="button" class="btn btn-danger delete-dish-btn">🗑️ ลบ</button>
                 </div>`
              : ""
          }
        </div>
      `;

      card.addEventListener("click", (e) => {
        if (
          e.target.closest(".caregiver-card-actions") ||
          e.target.closest(".speak-btn") ||
          e.target.closest(".quick-camera-btn")
        ) {
          return;
        }
        toggleDishSelection(dish);
      });

      const quickCamBtn = card.querySelector(".quick-camera-btn");
      if (quickCamBtn) {
        quickCamBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          quickCameraTargetDishId = dish.id;
          quickCameraInput.value = "";
          quickCameraInput.click();
        });
      }

      card.querySelector(".speak-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        speakThai(`${dish.name} จาก${shopName}`);
      });

      if (caregiverMode) {
        card.querySelector(".edit-dish-btn").addEventListener("click", (e) => {
          e.stopPropagation();
          openDishModal(dish);
        });
        card.querySelector(".delete-dish-btn").addEventListener("click", (e) => {
          e.stopPropagation();
          if (confirm(`ต้องการลบเมนู "${dish.name}" ออกจากรายการใช่ไหมครับ?`)) {
            state.dishes = state.dishes.filter((d) => d.id !== dish.id);
            selectedIds.delete(dish.id);
            saveState();
            renderShops();
            renderMenu();
            renderSelectionTray();
            showToast("ลบเมนูเรียบร้อยแล้ว");
          }
        });
      }

      menuGrid.appendChild(card);
    });
  }

  function toggleDishSelection(dish) {
    if (selectedIds.has(dish.id)) {
      selectedIds.delete(dish.id);
    } else {
      selectedIds.add(dish.id);
      speakThai(dish.name);
    }
    renderMenu();
    renderSelectionTray();
  }

  function renderSelectionTray() {
    const selectedDishes = state.dishes.filter((d) => selectedIds.has(d.id));
    selectedStatBadge.textContent = `${selectedDishes.length} เมนู`;
    if (selectedDishes.length === 0) {
      selectionTray.classList.add("hidden");
      return;
    }

    selectionTray.classList.remove("hidden");
    selectedCountBadge.textContent = String(selectedDishes.length);
    selectedPreviewList.innerHTML = selectedDishes
      .map((d) => `<span class="tray-chip">${escapeHtml(d.name)}</span>`)
      .join("");
  }

  function openOrderModal() {
    const selectedDishes = state.dishes.filter((d) => selectedIds.has(d.id));
    if (selectedDishes.length === 0) return;

    orderModalBody.innerHTML = selectedDishes
      .map((d) => {
        const thumb = d.photo
          ? `<img src="${d.photo}" alt="${escapeHtml(d.name)}" />`
          : escapeHtml(d.emoji || "🍽️");
        return `
          <div class="order-item-row">
            <div class="order-item-thumb">${thumb}</div>
            <div class="order-item-info">
              <div class="order-item-name">${escapeHtml(d.name)}</div>
              <div class="order-item-meta">📍 ${escapeHtml(getShopName(d.shopId))}</div>
              ${d.note ? `<div class="order-item-meta">📝 ${escapeHtml(d.note)}</div>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    orderModal.classList.remove("hidden");
  }

  function copyOrderToClipboard() {
    const selectedDishes = state.dishes.filter((d) => selectedIds.has(d.id));
    if (selectedDishes.length === 0) return;

    // Group order by shop for super easy buying!
    const grouped = new Map();
    selectedDishes.forEach((d) => {
      const shopName = getShopName(d.shopId);
      if (!grouped.has(shopName)) grouped.set(shopName, []);
      grouped.get(shopName).push(d);
    });

    const lines = ["🍽️ เมนูที่แม่เลือกวันนี้:"];
    grouped.forEach((dishes, shopName) => {
      lines.push(`\n📍 ${shopName}`);
      dishes.forEach((d) => {
        lines.push(`  - ${d.name}${d.note ? ` (${d.note})` : ""}`);
      });
    });

    const text = lines.join("\n");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("คัดลอกรายการแยกตามร้านเรียบร้อย เอาไปวางใน LINE ได้เลยครับ"),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("คัดลอกรายการแยกตามร้านเรียบร้อย เอาไปวางใน LINE ได้เลยครับ");
  }

  // Caregiver Mode Toggle
  function setCaregiverMode(enabled) {
    caregiverMode = enabled;
    caregiverBar.classList.toggle("hidden", !enabled);
    caregiverModeBtn.classList.toggle("active", enabled);
    caregiverModeBtn.textContent = enabled ? "✓ โหมดคนดูแล" : "⚙️ จัดการ";
    renderMenu();
  }

  // Dish Add / Edit Modal
  function populateShopSelect(selectedShopId) {
    const options = state.shops
      .map(
        (s) =>
          `<option value="${escapeHtml(s.id)}"${s.id === selectedShopId ? " selected" : ""}>${escapeHtml(
            s.emoji
          )} ${escapeHtml(s.name)}</option>`
      )
      .join("");
    dishShopInput.innerHTML = `${options}<option value="__new__">＋ เพิ่มร้านใหม่...</option>`;
    toggleInlineNewShop();
  }

  function toggleInlineNewShop() {
    const isNew = dishShopInput.value === "__new__";
    newShopInlineGroup.classList.toggle("hidden", !isNew);
    newShopInlineName.required = isNew;
    if (isNew) {
      newShopInlineName.focus();
    } else {
      newShopInlineName.value = "";
    }
  }

  function updatePhotoPreview(dataUrl) {
    pendingPhotoDataUrl = dataUrl || "";
    if (pendingPhotoDataUrl) {
      dishPhotoPreview.innerHTML = `<img src="${pendingPhotoDataUrl}" alt="ตัวอย่างรูปอาหาร" />`;
      removePhotoBtn.classList.remove("hidden");
    } else {
      dishPhotoPreview.innerHTML = `<span class="photo-preview-placeholder">ยังไม่ได้เลือกรูป</span>`;
      removePhotoBtn.classList.add("hidden");
    }
  }

  function openDishModal(dish = null) {
    dishForm.reset();
    dishCameraInput.value = "";
    dishPhotoInput.value = "";
    const defaultShop =
      dish?.shopId ||
      (activeShop !== "favorites" && activeShop !== "all" ? activeShop : state.shops[0]?.id || "");
    populateShopSelect(defaultShop);

    if (dish) {
      dishModalTitle.textContent = "แก้ไขเมนูอาหาร";
      dishIdInput.value = dish.id;
      dishNameInput.value = dish.name;
      dishTypeInput.value = dish.foodType || "ข้าว / จานเดียว";
      dishNoteInput.value = dish.note || "";
      dishEmojiInput.value = dish.emoji || "";
      dishFavoriteInput.checked = Boolean(dish.favorite);
      updatePhotoPreview(dish.photo || "");
    } else {
      dishModalTitle.textContent = "เพิ่มเมนูใหม่ให้แม่";
      dishIdInput.value = "";
      dishTypeInput.value = "ข้าว / จานเดียว";
      dishEmojiInput.value = "🍽️";
      dishFavoriteInput.checked = false;
      updatePhotoPreview("");
    }
    dishModal.classList.remove("hidden");
    dishNameInput.focus();
  }

  // Compress uploaded photo so many real photos fit smoothly in localStorage (iPad Safari)
  function compressImageFile(file, maxWidth = 640, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Shop Management Modal
  function renderShopManageList() {
    shopManageList.innerHTML = "";
    state.shops.forEach((shop) => {
      const count = state.dishes.filter((d) => d.shopId === shop.id).length;
      const row = document.createElement("div");
      row.className = "cat-manage-item";
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(shop.emoji)} ${escapeHtml(shop.name)}</strong>
          <span style="color: var(--text-muted); margin-left: 8px;">(${count} เมนู)</span>
        </div>
        <button type="button" class="btn btn-danger" style="padding: 6px 12px; font-size: 0.9rem;">ลบร้าน</button>
      `;
      row.querySelector("button").addEventListener("click", () => {
        if (state.shops.length <= 1) {
          showToast("ต้องมีอย่างน้อย 1 ร้านครับ");
          return;
        }
        if (count > 0 && !confirm(`ร้าน "${shop.name}" มีอาหารอยู่ ${count} เมนู หากลบจะย้ายไปร้านแรกแทน ยืนยันไหมครับ?`)) {
          return;
        }
        state.shops = state.shops.filter((s) => s.id !== shop.id);
        const fallbackShopId = state.shops[0].id;
        state.dishes.forEach((d) => {
          if (d.shopId === shop.id) d.shopId = fallbackShopId;
        });
        if (activeShop === shop.id) activeShop = fallbackShopId;
        saveState();
        renderShopManageList();
        renderShops();
        renderMenu();
      });
      shopManageList.appendChild(row);
    });
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Event Listeners
  collapseSidebarBtn.addEventListener("click", () => toggleSidebar());
  mobileMenuBtn.addEventListener("click", () => toggleSidebar(false));
  sidebarBackdrop.addEventListener("click", () => toggleSidebar(true));
  sidebarAddShopBtn.addEventListener("click", () => {
    renderShopManageList();
    shopModal.classList.remove("hidden");
  });
  window.addEventListener("resize", applySidebarState);

  voiceToggleBtn.addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    voiceToggleIcon.textContent = voiceEnabled ? "🔊" : "🔇";
    voiceToggleLabel.textContent = voiceEnabled ? "เสียงอ่าน: เปิด" : "เสียงอ่าน: ปิด";
    if (voiceEnabled) {
      speakThai("เปิดเสียงอ่านชื่ออาหารแล้วครับ");
    } else if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  });

  quickAddDishBtn.addEventListener("click", () => openDishModal(null));
  addDishInShopBtn.addEventListener("click", () => openDishModal(null));
  addDishBtn.addEventListener("click", () => openDishModal(null));

  caregiverModeBtn.addEventListener("click", () => setCaregiverMode(!caregiverMode));
  exitCaregiverBtn.addEventListener("click", () => setCaregiverMode(false));

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderMenu();
  });

  dishShopInput.addEventListener("change", toggleInlineNewShop);

  viewOrderBtn.addEventListener("click", openOrderModal);
  clearSelectionBtn.addEventListener("click", () => {
    selectedIds.clear();
    renderMenu();
    renderSelectionTray();
  });

  copyOrderBtn.addEventListener("click", copyOrderToClipboard);
  clearAndCloseOrderBtn.addEventListener("click", () => {
    selectedIds.clear();
    orderModal.classList.add("hidden");
    renderMenu();
    renderSelectionTray();
  });

  async function handleModalPhotoFile(file) {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      updatePhotoPreview(compressed);
    } catch (err) {
      showToast("ไม่สามารถอ่านไฟล์รูปภาพนี้ได้");
      console.error(err);
    }
  }

  dishCameraInput.addEventListener("change", (e) => handleModalPhotoFile(e.target.files?.[0]));
  dishPhotoInput.addEventListener("change", (e) => handleModalPhotoFile(e.target.files?.[0]));

  quickCameraInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    const targetId = quickCameraTargetDishId;
    quickCameraTargetDishId = null;
    e.target.value = "";
    if (!file || !targetId) return;

    const dish = state.dishes.find((d) => d.id === targetId);
    if (!dish) return;

    try {
      const compressed = await compressImageFile(file);
      dish.photo = compressed;
      saveState();
      renderMenu();
      renderSelectionTray();
      showToast(`บันทึกรูป "${dish.name}" เรียบร้อยแล้ว`);
    } catch (err) {
      showToast("ไม่สามารถบันทึกรูปภาพนี้ได้ กรุณาลองใหม่");
      console.error(err);
    }
  });

  removePhotoBtn.addEventListener("click", () => {
    dishCameraInput.value = "";
    dishPhotoInput.value = "";
    updatePhotoPreview("");
  });

  dishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let shopId = dishShopInput.value;

    if (shopId === "__new__") {
      const customShopName = newShopInlineName.value.trim();
      if (!customShopName) return;
      shopId = `shop_${Date.now()}`;
      state.shops.push({
        id: shopId,
        name: customShopName,
        emoji: "🏪",
      });
    }

    const id = dishIdInput.value || `d_${Date.now()}`;
    const payload = {
      id,
      name: dishNameInput.value.trim(),
      shopId,
      foodType: dishTypeInput.value,
      note: dishNoteInput.value.trim(),
      emoji: dishEmojiInput.value.trim() || "🍽️",
      photo: pendingPhotoDataUrl,
      favorite: dishFavoriteInput.checked,
    };

    const existingIdx = state.dishes.findIndex((d) => d.id === id);
    if (existingIdx >= 0) {
      state.dishes[existingIdx] = payload;
      showToast("อัปเดตเมนูเรียบร้อยแล้ว");
    } else {
      state.dishes.unshift(payload);
      activeShop = shopId;
      showToast("เพิ่มเมนูใหม่เรียบร้อยแล้ว");
    }

    saveState();
    dishModal.classList.add("hidden");
    renderShops();
    renderMenu();
    renderSelectionTray();
  });

  manageShopsBtn.addEventListener("click", () => {
    renderShopManageList();
    shopModal.classList.remove("hidden");
  });

  addShopForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = newShopName.value.trim();
    if (!name) return;
    const emoji = newShopEmoji.value.trim() || "🏪";
    const newId = `shop_${Date.now()}`;
    state.shops.push({ id: newId, name, emoji });
    newShopName.value = "";
    newShopEmoji.value = "";
    saveState();
    renderShopManageList();
    renderShops();
    showToast("เพิ่มร้านประจำใหม่เรียบร้อยแล้ว");
  });

  printMenuBtn.addEventListener("click", () => {
    const prevShop = activeShop;
    activeShop = "all";
    renderShops();
    renderMenu();
    window.print();
    activeShop = prevShop;
    renderShops();
    renderMenu();
  });

  exportDataBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mom-menu-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("บันทึกไฟล์สำรองเมนูเรียบร้อยแล้ว");
  });

  importDataInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed.shops) || !Array.isArray(parsed.dishes)) {
          throw new Error("Invalid format");
        }
        state = parsed;
        selectedIds.clear();
        activeShop = state.shops[0]?.id || "all";
        saveState();
        renderShops();
        renderMenu();
        renderSelectionTray();
        showToast("นำเข้าข้อมูลเมนูเรียบร้อยแล้ว");
      } catch (err) {
        showToast("ไฟล์สำรองไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  // Modal Close Handlers
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close-modal");
      document.getElementById(targetId)?.classList.add("hidden");
    });
  });

  [orderModal, dishModal, shopModal].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  });

  // Initial Render
  applySidebarState();
  renderShops();
  renderMenu();
  renderSelectionTray();
})();
