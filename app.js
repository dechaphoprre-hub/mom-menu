(() => {
  const STORAGE_KEY = "mom_food_menu_v2";

  const DEFAULT_CATEGORIES = [
    { id: "rice", name: "ข้าว / จานเดียว", emoji: "🍚" },
    { id: "noodle", name: "เส้น / ก๋วยเตี๋ยว", emoji: "🍜" },
    { id: "sidedish", name: "กับข้าว / ของทอด", emoji: "🍲" },
    { id: "snack", name: "ขนม / ของกินเล่น", emoji: "🍮" },
    { id: "drink", name: "เครื่องดื่ม", emoji: "🥤" },
  ];

  // รายการอาหารและร้านประจำของคุณแม่
  const DEFAULT_DISHES = [
    // ข้าว / จานเดียว
    {
      id: "m1",
      name: "ข้าวต้มปลากะพง",
      categoryId: "rice",
      restaurant: "ร้านเจ๊หมวย ศรีเพชร",
      note: "",
      emoji: "🥣",
      photo: "",
      favorite: true,
    },
    {
      id: "m2",
      name: "บ๊ะจ่างใส่แปะก๊วย",
      categoryId: "rice",
      restaurant: "ตลาดดอนหวาย",
      note: "ใส่แปะก๊วย",
      emoji: "🍙",
      photo: "",
      favorite: false,
    },
    {
      id: "m3",
      name: "กระเพาะปลา",
      categoryId: "rice",
      restaurant: "Big C สาย 3",
      note: "",
      emoji: "🍲",
      photo: "",
      favorite: false,
    },

    // เส้น / ก๋วยเตี๋ยว
    {
      id: "m4",
      name: "ขนมจีนน้ำยา",
      categoryId: "noodle",
      restaurant: "ร้านคุณยา",
      note: "",
      emoji: "🍜",
      photo: "",
      favorite: true,
    },
    {
      id: "m5",
      name: "เส้นใหญ่เย็นตาโฟลูกชิ้นปลา",
      categoryId: "noodle",
      restaurant: "ร้านเจ๊หมวย ศรีเพชร",
      note: "",
      emoji: "🍥",
      photo: "",
      favorite: true,
    },
    {
      id: "m6",
      name: "เส้นหมี่น้ำ ไม่ใส่ถั่วงอก",
      categoryId: "noodle",
      restaurant: "ร้านก๋วยเตี๋ยวปลา ศรีเพชร",
      note: "ไม่ใส่ถั่วงอก • 20 บาท",
      emoji: "🍜",
      photo: "",
      favorite: true,
    },
    {
      id: "m7",
      name: "เส้นใหญ่ผัดซีอิ๊ว",
      categoryId: "noodle",
      restaurant: "ร้านราดหน้าศรีเพชร",
      note: "",
      emoji: "🍝",
      photo: "",
      favorite: false,
    },
    {
      id: "m8",
      name: "ผัดไทย 3 รส ไม่ใส่พริก",
      categoryId: "noodle",
      restaurant: "ร้านผัดไทย ศรีเพชร",
      note: "ไม่ใส่พริก",
      emoji: "🥘",
      photo: "",
      favorite: false,
    },

    // กับข้าว / ของทอด
    {
      id: "m9",
      name: "ต้มกะทิใบเหลียง",
      categoryId: "sidedish",
      restaurant: "ร้านครัว ฉวาง/ดาวใต้",
      note: "",
      emoji: "🥬",
      photo: "",
      favorite: true,
    },
    {
      id: "m10",
      name: "ปลาทูต้มหวาน",
      categoryId: "sidedish",
      restaurant: "ร้านครัว ฉวาง/ดาวใต้",
      note: "",
      emoji: "🐟",
      photo: "",
      favorite: true,
    },
    {
      id: "m11",
      name: "ปลาทอด",
      categoryId: "sidedish",
      restaurant: "ร้านครัว ฉวาง/ดาวใต้",
      note: "",
      emoji: "🐠",
      photo: "",
      favorite: false,
    },
    {
      id: "m12",
      name: "ปลากะพงทอดตัวใหญ่",
      categoryId: "sidedish",
      restaurant: "ตลาด 77",
      note: "ตัวใหญ่",
      emoji: "🐟",
      photo: "",
      favorite: true,
    },
    {
      id: "m13",
      name: "หมูทอด",
      categoryId: "sidedish",
      restaurant: "ครัวน้องเกรส",
      note: "",
      emoji: "🍖",
      photo: "",
      favorite: false,
    },
    {
      id: "m14",
      name: "ยำมะม่วง",
      categoryId: "sidedish",
      restaurant: "ครัวน้องเกรส",
      note: "",
      emoji: "🥭",
      photo: "",
      favorite: false,
    },

    // ขนม / ของกินเล่น
    {
      id: "m15",
      name: "ข้าวเหนียวเหลืองหน้ากุ้ง",
      categoryId: "snack",
      restaurant: "ร้านคุณยา",
      note: "",
      emoji: "🍤",
      photo: "",
      favorite: true,
    },
    {
      id: "m16",
      name: "ลูกเดือย (ขนมหวาน)",
      categoryId: "snack",
      restaurant: "ร้านคุณยา",
      note: "ขนมหวาน",
      emoji: "🍮",
      photo: "",
      favorite: false,
    },
    {
      id: "m17",
      name: "สาคู (ขนมหวาน)",
      categoryId: "snack",
      restaurant: "ร้านคุณยา",
      note: "ขนมหวาน",
      emoji: "🍨",
      photo: "",
      favorite: false,
    },
    {
      id: "m18",
      name: "หมูทุบ",
      categoryId: "snack",
      restaurant: "ตลาดดอนหวาย",
      note: "",
      emoji: "🥓",
      photo: "",
      favorite: false,
    },
    {
      id: "m19",
      name: "เม็ดมะม่วงโรยงาดำ",
      categoryId: "snack",
      restaurant: "ตลาดดอนหวาย",
      note: "",
      emoji: "🥜",
      photo: "",
      favorite: false,
    },
    {
      id: "m20",
      name: "ขนมแป้งไส้มะพร้าวโรยงา",
      categoryId: "snack",
      restaurant: "ตลาดดอนหวาย",
      note: "",
      emoji: "🥥",
      photo: "",
      favorite: false,
    },
    {
      id: "m21",
      name: "ข้าวตังหน้าหมูหยอง",
      categoryId: "snack",
      restaurant: "ตลาดดอนหวาย",
      note: "",
      emoji: "🍘",
      photo: "",
      favorite: false,
    },
    {
      id: "m22",
      name: "เมี่ยงคำ",
      categoryId: "snack",
      restaurant: "ตลาดดอนหวาย",
      note: "",
      emoji: "🌿",
      photo: "",
      favorite: false,
    },
    {
      id: "m23",
      name: "ถั่วทอด",
      categoryId: "snack",
      restaurant: "ตลาดดอนหวาย",
      note: "",
      emoji: "🫘",
      photo: "",
      favorite: false,
    },
    {
      id: "m24",
      name: "กุยช่ายทอด",
      categoryId: "snack",
      restaurant: "Big C สาย 3",
      note: "",
      emoji: "🥟",
      photo: "",
      favorite: false,
    },
    {
      id: "m25",
      name: "หมูแผ่น",
      categoryId: "snack",
      restaurant: "Big C สาย 3",
      note: "",
      emoji: "🥓",
      photo: "",
      favorite: false,
    },

    // เครื่องดื่ม
    {
      id: "m26",
      name: "ถั่วเหลืองเป็นขวด",
      categoryId: "drink",
      restaurant: "ตลาดดอนหวาย",
      note: "",
      emoji: "🥛",
      photo: "",
      favorite: false,
    },
    {
      id: "m27",
      name: "น้ำฟักทอง",
      categoryId: "drink",
      restaurant: "ตลาด 77",
      note: "",
      emoji: "🎃",
      photo: "",
      favorite: false,
    },
  ];

  let state = loadState();
  let activeCategory = "all"; // 'all' | categoryId | 'favorites'
  let caregiverMode = false;
  let voiceEnabled = true;
  let selectedIds = new Set();
  let pendingPhotoDataUrl = "";
  let quickCameraTargetDishId = null;
  let searchQuery = "";
  let restaurantFilter = "";

  // DOM References
  const categoryNav = document.getElementById("categoryNav");
  const menuGrid = document.getElementById("menuGrid");
  const emptyState = document.getElementById("emptyState");
  const currentCategoryTitle = document.getElementById("currentCategoryTitle");
  const dishCountBadge = document.getElementById("dishCountBadge");

  const voiceToggleBtn = document.getElementById("voiceToggleBtn");
  const voiceToggleIcon = document.getElementById("voiceToggleIcon");
  const voiceToggleLabel = document.getElementById("voiceToggleLabel");

  const caregiverModeBtn = document.getElementById("caregiverModeBtn");
  const caregiverBar = document.getElementById("caregiverBar");
  const exitCaregiverBtn = document.getElementById("exitCaregiverBtn");
  const filterRow = document.getElementById("filterRow");
  const searchInput = document.getElementById("searchInput");
  const restaurantFilterEl = document.getElementById("restaurantFilter");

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
  const dishCategoryInput = document.getElementById("dishCategoryInput");
  const dishRestaurantInput = document.getElementById("dishRestaurantInput");
  const restaurantSuggestions = document.getElementById("restaurantSuggestions");
  const dishNoteInput = document.getElementById("dishNoteInput");
  const dishEmojiInput = document.getElementById("dishEmojiInput");
  const dishFavoriteInput = document.getElementById("dishFavoriteInput");
  const dishCameraInput = document.getElementById("dishCameraInput");
  const dishPhotoInput = document.getElementById("dishPhotoInput");
  const quickCameraInput = document.getElementById("quickCameraInput");
  const dishPhotoPreview = document.getElementById("dishPhotoPreview");
  const removePhotoBtn = document.getElementById("removePhotoBtn");

  const manageCategoriesBtn = document.getElementById("manageCategoriesBtn");
  const categoryModal = document.getElementById("categoryModal");
  const categoryManageList = document.getElementById("categoryManageList");
  const addCategoryForm = document.getElementById("addCategoryForm");
  const newCatEmoji = document.getElementById("newCatEmoji");
  const newCatName = document.getElementById("newCatName");

  const printMenuBtn = document.getElementById("printMenuBtn");
  const exportDataBtn = document.getElementById("exportDataBtn");
  const importDataInput = document.getElementById("importDataInput");
  const toastEl = document.getElementById("toast");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.categories) && Array.isArray(parsed.dishes)) {
          return parsed;
        }
      }
    } catch (err) {
      console.error("Failed to load state:", err);
    }
    return {
      categories: DEFAULT_CATEGORIES,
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
      utter.rate = 0.88; // พูดช้าลงเล็กน้อยเพื่อให้ฟังชัด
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

  function getCategoryById(id) {
    return state.categories.find((c) => c.id === id);
  }

  function getUniqueRestaurants() {
    const set = new Set();
    state.dishes.forEach((d) => {
      if (d.restaurant && d.restaurant.trim()) {
        set.add(d.restaurant.trim());
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, "th"));
  }

  function renderCategories() {
    categoryNav.innerHTML = "";

    const tabs = [
      { id: "all", name: "ทั้งหมด", emoji: "🍽️" },
      ...state.categories,
      { id: "favorites", name: "เมนูโปรด", emoji: "⭐" },
    ];

    tabs.forEach((tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-tab${activeCategory === tab.id ? " active" : ""}`;
      btn.innerHTML = `<span class="cat-tab-emoji">${escapeHtml(tab.emoji || "🍽️")}</span><span>${escapeHtml(tab.name)}</span>`;
      btn.addEventListener("click", () => {
        activeCategory = tab.id;
        renderCategories();
        renderMenu();
      });
      categoryNav.appendChild(btn);
    });
  }

  function renderRestaurantFilter() {
    const restaurants = getUniqueRestaurants();
    const currentVal = restaurantFilter;
    restaurantFilterEl.innerHTML = `<option value="">ทุกร้านประจำ</option>`;
    restaurantSuggestions.innerHTML = "";

    restaurants.forEach((r) => {
      const opt = document.createElement("option");
      opt.value = r;
      opt.textContent = r;
      if (r === currentVal) opt.selected = true;
      restaurantFilterEl.appendChild(opt);

      const sug = document.createElement("option");
      sug.value = r;
      restaurantSuggestions.appendChild(sug);
    });
  }

  function getFilteredDishes() {
    return state.dishes.filter((dish) => {
      if (activeCategory === "favorites" && !dish.favorite) return false;
      if (activeCategory !== "favorites" && activeCategory !== "all" && dish.categoryId !== activeCategory) {
        return false;
      }
      if (restaurantFilter && dish.restaurant !== restaurantFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const hay = `${dish.name} ${dish.restaurant} ${dish.note || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderMenu() {
    const dishes = getFilteredDishes();

    if (activeCategory === "favorites") {
      currentCategoryTitle.textContent = "⭐ เมนูโปรดของแม่";
    } else if (activeCategory === "all") {
      currentCategoryTitle.textContent = "🍽️ เมนูทั้งหมด";
    } else {
      const cat = getCategoryById(activeCategory);
      currentCategoryTitle.textContent = cat ? `${cat.emoji} ${cat.name}` : "เมนูอาหาร";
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
          <div class="dish-restaurant">📍 ${escapeHtml(dish.restaurant || "ร้านประจำ")}</div>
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

      // Clicking the card toggles selection (unless clicking caregiver, camera, or speak buttons)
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
        speakThai(`${dish.name} จาก${dish.restaurant || "ร้านประจำ"}`);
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
            renderRestaurantFilter();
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
              <div class="order-item-meta">📍 ${escapeHtml(d.restaurant || "ร้านประจำ")}</div>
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

    const lines = ["🍽️ เมนูที่แม่เลือกวันนี้:"];
    selectedDishes.forEach((d, idx) => {
      lines.push(`${idx + 1}. ${d.name} (${d.restaurant || "ร้านประจำ"})${d.note ? ` — ${d.note}` : ""}`);
    });
    const text = lines.join("\n");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("คัดลอกรายการเรียบร้อย เอาไปวางใน LINE ได้เลยครับ"),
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
    showToast("คัดลอกรายการเรียบร้อย เอาไปวางใน LINE ได้เลยครับ");
  }

  // Caregiver Mode Toggle
  function setCaregiverMode(enabled) {
    caregiverMode = enabled;
    caregiverBar.classList.toggle("hidden", !enabled);
    filterRow.classList.toggle("hidden", !enabled);
    caregiverModeBtn.classList.toggle("active", enabled);
    caregiverModeBtn.textContent = enabled ? "✓ โหมดคนดูแล" : "⚙️ จัดการเมนู";
    if (!enabled) {
      searchQuery = "";
      restaurantFilter = "";
      searchInput.value = "";
      restaurantFilterEl.value = "";
    }
    renderMenu();
  }

  // Dish Add / Edit Modal
  function populateCategorySelect(selectedCatId) {
    dishCategoryInput.innerHTML = state.categories
      .map(
        (c) =>
          `<option value="${escapeHtml(c.id)}"${c.id === selectedCatId ? " selected" : ""}>${escapeHtml(
            c.emoji
          )} ${escapeHtml(c.name)}</option>`
      )
      .join("");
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
    const defaultCat =
      dish?.categoryId ||
      (activeCategory !== "favorites" && activeCategory !== "all" ? activeCategory : state.categories[0]?.id || "");
    populateCategorySelect(defaultCat);

    if (dish) {
      dishModalTitle.textContent = "แก้ไขเมนูอาหาร";
      dishIdInput.value = dish.id;
      dishNameInput.value = dish.name;
      dishRestaurantInput.value = dish.restaurant || "";
      dishNoteInput.value = dish.note || "";
      dishEmojiInput.value = dish.emoji || "";
      dishFavoriteInput.checked = Boolean(dish.favorite);
      updatePhotoPreview(dish.photo || "");
    } else {
      dishModalTitle.textContent = "เพิ่มเมนูใหม่ให้แม่";
      dishIdInput.value = "";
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

  // Category Management Modal
  function renderCategoryManageList() {
    categoryManageList.innerHTML = "";
    state.categories.forEach((cat) => {
      const count = state.dishes.filter((d) => d.categoryId === cat.id).length;
      const row = document.createElement("div");
      row.className = "cat-manage-item";
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(cat.emoji)} ${escapeHtml(cat.name)}</strong>
          <span style="color: var(--text-muted); margin-left: 8px;">(${count} เมนู)</span>
        </div>
        <button type="button" class="btn btn-danger" style="padding: 6px 12px; font-size: 0.9rem;">ลบหมวด</button>
      `;
      row.querySelector("button").addEventListener("click", () => {
        if (state.categories.length <= 1) {
          showToast("ต้องมีอย่างน้อย 1 หมวดหมู่ครับ");
          return;
        }
        if (count > 0 && !confirm(`หมวด "${cat.name}" มีอาหารอยู่ ${count} เมนู หากลบจะย้ายไปหมวดแรกแทน ยืนยันไหมครับ?`)) {
          return;
        }
        state.categories = state.categories.filter((c) => c.id !== cat.id);
        const fallbackCatId = state.categories[0].id;
        state.dishes.forEach((d) => {
          if (d.categoryId === cat.id) d.categoryId = fallbackCatId;
        });
        if (activeCategory === cat.id) activeCategory = "all";
        saveState();
        renderCategoryManageList();
        renderCategories();
        renderMenu();
      });
      categoryManageList.appendChild(row);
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
  voiceToggleBtn.addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    voiceToggleIcon.textContent = voiceEnabled ? "🔊" : "🔇";
    voiceToggleLabel.textContent = voiceEnabled ? "อ่านออกเสียง: เปิด" : "อ่านออกเสียง: ปิด";
    if (voiceEnabled) {
      speakThai("เปิดเสียงอ่านชื่ออาหารแล้วครับ");
    } else if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  });

  caregiverModeBtn.addEventListener("click", () => setCaregiverMode(!caregiverMode));
  exitCaregiverBtn.addEventListener("click", () => setCaregiverMode(false));

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderMenu();
  });

  restaurantFilterEl.addEventListener("change", (e) => {
    restaurantFilter = e.target.value;
    renderMenu();
  });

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

  addDishBtn.addEventListener("click", () => openDishModal(null));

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
    const id = dishIdInput.value || `d_${Date.now()}`;
    const payload = {
      id,
      name: dishNameInput.value.trim(),
      categoryId: dishCategoryInput.value,
      restaurant: dishRestaurantInput.value.trim(),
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
      showToast("เพิ่มเมนูใหม่เรียบร้อยแล้ว");
    }

    saveState();
    dishModal.classList.add("hidden");
    renderRestaurantFilter();
    renderMenu();
    renderSelectionTray();
  });

  manageCategoriesBtn.addEventListener("click", () => {
    renderCategoryManageList();
    categoryModal.classList.remove("hidden");
  });

  addCategoryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = newCatName.value.trim();
    if (!name) return;
    const emoji = newCatEmoji.value.trim() || "🍽️";
    state.categories.push({
      id: `cat_${Date.now()}`,
      name,
      emoji,
    });
    newCatName.value = "";
    newCatEmoji.value = "";
    saveState();
    renderCategoryManageList();
    renderCategories();
    showToast("เพิ่มหมวดหมู่ใหม่เรียบร้อยแล้ว");
  });

  printMenuBtn.addEventListener("click", () => {
    const prevCat = activeCategory;
    activeCategory = "all";
    renderCategories();
    renderMenu();
    window.print();
    activeCategory = prevCat;
    renderCategories();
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
        if (!Array.isArray(parsed.categories) || !Array.isArray(parsed.dishes)) {
          throw new Error("Invalid format");
        }
        state = parsed;
        selectedIds.clear();
        activeCategory = "favorites";
        saveState();
        renderCategories();
        renderRestaurantFilter();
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

  [orderModal, dishModal, categoryModal].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  });

  // Initial Render
  renderCategories();
  renderRestaurantFilter();
  renderMenu();
  renderSelectionTray();
})();
