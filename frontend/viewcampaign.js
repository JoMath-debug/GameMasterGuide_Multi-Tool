const campaignNameForm = document.querySelector("#campaign-name-form");
const campaignNameInput = document.querySelector("#campaign-name");
const campaignNameStatus = document.querySelector("#campaign-name-status");
const itemList = document.querySelector(".item-list");
const emptyState = document.querySelector(".empty-state");
const campaignStorageKey = "gmspub.campaignName";
const itemsStorageKey = "gmspub.campaignItems";
const campaignsStorageKey = "gmspub.campaigns";

let currentCampaign = null;

// Initialize campaign form for new or existing campaign
function initializeCampaignForm() {
  const selectedCampaign = localStorage.getItem("gmspub.selectedCampaign");
  
  if (!selectedCampaign) {
    // Creating new campaign - clear the form
    campaignNameInput.value = "";
    campaignNameStatus.textContent = "";
    document.title = "Game Master Guide | Campaign";
    console.log("Form cleared for new campaign creation");
  } else {
    // Editing existing campaign - populate with saved name
    const savedCampaignName = localStorage.getItem(campaignStorageKey);
    if (savedCampaignName) {
      campaignNameInput.value = savedCampaignName;
      document.title = `Game Master Guide | ${savedCampaignName}`;
    }
  }
}

// Initialize form on page load
initializeCampaignForm();

campaignNameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const campaignName = campaignNameInput.value.trim();
  if (!campaignName) {
    campaignNameInput.reportValidity();
    return;
  }

  campaignNameInput.value = campaignName;
  try {
    // Save campaign name
    localStorage.setItem(campaignStorageKey, campaignName);
    campaignNameStatus.textContent = `Campaign name saved as ${campaignName}.`;

    // Also save/update campaign in campaigns list
    saveCampaignToList(campaignName);

    document.title = `Game Master Guide | ${campaignName}`;
  } catch {
    campaignNameStatus.textContent = "Campaign name changed but could not be saved.";
  }
});

function saveCampaignToList(campaignName) {
  try {
    let campaigns = JSON.parse(localStorage.getItem(campaignsStorageKey) || "[]");

    // Check if campaign already exists
    const existingCampaign = campaigns.find((c) => c.name === campaignName);

    if (!existingCampaign) {
      // Create new campaign
      const newCampaign = {
        id: Date.now().toString(),
        name: campaignName,
        createdAt: new Date().toISOString(),
      };

      campaigns.push(newCampaign);
      localStorage.setItem(campaignsStorageKey, JSON.stringify(campaigns));
      console.log("Campaign saved to list:", campaignName);
    }
  } catch (error) {
    console.error("Error saving campaign to list:", error);
  }
}

function loadCampaignItems() {
  try {
    const items = JSON.parse(localStorage.getItem(itemsStorageKey) || "[]");

    if (items.length === 0) {
      itemList.style.display = "none";
      emptyState.style.display = "block";
      return;
    }

    itemList.style.display = "grid";
    emptyState.style.display = "none";
    itemList.innerHTML = "";

    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "item-card";
      li.style.position = "relative";

      const previewDiv = document.createElement("div");
      previewDiv.className = "item-preview-placeholder";

      if (item.fileData && item.fileData.startsWith("data:image")) {
        const img = document.createElement("img");
        img.src = item.fileData;
        img.alt = `Preview of ${item.title}`;
        img.style.maxWidth = "100%";
        img.style.maxHeight = "100%";
        img.style.objectFit = "contain";
        img.style.borderRadius = "4px";
        previewDiv.innerHTML = "";
        previewDiv.appendChild(img);
      } else {
        const typeIcon = getTypeIcon(item.type);
        previewDiv.innerHTML = typeIcon;
      }

      const titleEl = document.createElement("h3");
      titleEl.style.margin = "0";
      titleEl.style.fontSize = "16px";
      titleEl.style.fontWeight = "600";
      titleEl.textContent = item.title;

      const typeEl = document.createElement("p");
      typeEl.textContent = item.type;

      li.appendChild(previewDiv);
      li.appendChild(titleEl);
      li.appendChild(typeEl);

      // Create delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "item-delete-btn";
      deleteBtn.title = `Delete ${item.title}`;
      deleteBtn.textContent = "✕";
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteItem(item.id);
      });
      li.appendChild(deleteBtn);

      li.addEventListener("click", () => {
        viewItem(item);
      });

      li.style.cursor = "pointer";

      itemList.appendChild(li);
    });
  } catch (error) {
    console.error("Error loading items:", error);
    emptyState.style.display = "block";
  }
}

function getTypeIcon(type) {
  const icons = {
    Map: "🗺️",
    Item: "📦",
    "NPC/PC": "👤",
    Creature: "🐉",
    Misc: "📝",
  };
  return icons[type] || "📋";
}

function viewItem(item) {
  localStorage.setItem("gmspub.selectedItem", JSON.stringify(item));
  window.location.href = "itemview.html";
}

// Add click handler to "New Item" links to clear selected item
function setupNewItemButtons() {
  const newItemButtons = document.querySelectorAll('a[href="createitem.html"]');
  newItemButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // Clear the selected item so we start fresh
      localStorage.removeItem("gmspub.selectedItem");
    });
  });
}

// Setup buttons on page load
setupNewItemButtons();

function deleteItem(itemId) {
  if (confirm("Are you sure you want to delete this item? This action cannot be undone.")) {
    try {
      let items = JSON.parse(localStorage.getItem(itemsStorageKey) || "[]");
      items = items.filter((i) => i.id !== itemId);
      localStorage.setItem(itemsStorageKey, JSON.stringify(items));
      console.log("Item deleted:", itemId);
      loadCampaignItems();
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  }
}

loadCampaignItems();

