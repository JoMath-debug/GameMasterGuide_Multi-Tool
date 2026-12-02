const itemTypeDisplay = document.querySelector("#item-type-display");
const itemTitleEl = document.querySelector("#item-title");
const documentPreview = document.querySelector("#document-preview");
const documentLabel = document.querySelector("#document-label");
const itemNoteContent = document.querySelector("#item-note-content");
const itemBulletPointsSection = document.querySelector("#item-bullet-points-section");
const itemBulletPointsList = document.querySelector("#item-bullet-points-list");
const zoomOutBtn = document.querySelector(".zoom-controls button:first-of-type");
const zoomInBtn = document.querySelector(".zoom-controls button:last-of-type");

let currentZoom = 1;

function loadItemData() {
  try {
    const selectedItemJson = localStorage.getItem("gmspub.selectedItem");
    if (!selectedItemJson) {
      showNoItemError();
      return;
    }

    const item = JSON.parse(selectedItemJson);

    itemTypeDisplay.textContent = item.type;
    itemTitleEl.textContent = item.title;
    document.title = `Game Master Guide | ${item.title}`;

    if (item.note) {
      itemNoteContent.textContent = item.note;
    } else {
      itemNoteContent.textContent = "No note available for this item.";
    }

    // Display bullet points if they exist
    if (item.bulletPoints && item.bulletPoints.length > 0) {
      itemBulletPointsSection.style.display = "block";
      itemBulletPointsList.innerHTML = "";
      item.bulletPoints.forEach(bp => {
        const li = document.createElement("li");
        // Handle both old string format and new object format
        const text = typeof bp === 'string' ? bp : bp.text;
        li.textContent = text;
        li.style.marginBottom = "8px";
        itemBulletPointsList.appendChild(li);
      });
    } else {
      itemBulletPointsSection.style.display = "none";
    }

    if (item.fileData) {
      displayFilePreview(item);
    } else if (item.fileName) {
      documentPreview.innerHTML =
        '<p style="color: var(--muted); margin: 0;">File uploaded: ' +
        item.fileName +
        "</p>";
    } else {
      documentPreview.innerHTML =
        '<p style="color: var(--muted); margin: 0;">No file attached to this item.</p>';
    }
  } catch (error) {
    console.error("Error loading item:", error);
    showNoItemError();
  }
}

function displayFilePreview(item) {
  documentPreview.innerHTML = "";

  if (item.fileData.startsWith("data:image")) {
    const container = document.createElement("div");
    container.style.position = "relative";
    container.style.display = "inline-block";
    container.style.maxWidth = "100%";
    container.style.maxHeight = "100%";
    
    const img = document.createElement("img");
    img.src = item.fileData;
    img.alt = `Preview of ${item.title}`;
    img.style.maxWidth = "100%";
    img.style.maxHeight = "100%";
    img.style.objectFit = "contain";
    img.style.borderRadius = "4px";
    img.id = "preview-image";
    
    container.appendChild(img);
    
    // Add bullet point markers on the image
    if (item.bulletPoints && item.bulletPoints.length > 0) {
      item.bulletPoints.forEach((bp, index) => {
        if (typeof bp === 'object' && bp.x !== undefined && bp.y !== undefined) {
          const marker = document.createElement("div");
          marker.className = "bp-marker";
          marker.style.left = bp.x + "px";
          marker.style.top = bp.y + "px";
          marker.setAttribute("title", bp.text);
          
          // Apply custom styling
          marker.style.backgroundColor = bp.color || "#e74c3c";
          marker.classList.add(bp.size || "medium");
          marker.classList.add(bp.shape || "circle");
          
          container.appendChild(marker);
        }
      });
    }
    
    documentPreview.appendChild(container);
    documentLabel.textContent = "Image Preview";
  } else if (item.fileData.startsWith("data:text")) {
    const textDiv = document.createElement("pre");
    textDiv.style.whiteSpace = "pre-wrap";
    textDiv.style.wordWrap = "break-word";
    textDiv.style.padding = "16px";
    textDiv.style.margin = "0";
    textDiv.style.overflowY = "auto";
    textDiv.style.maxHeight = "100%";
    textDiv.style.fontFamily = "monospace";
    textDiv.style.fontSize = "12px";
    textDiv.textContent = item.fileData.split(",")[1]
      ? atob(item.fileData.split(",")[1])
      : item.fileData;
    documentPreview.appendChild(textDiv);
    documentLabel.textContent = "Text Preview";
  } else {
    documentPreview.innerHTML =
      '<p style="color: var(--muted); margin: 0;">File: ' +
      item.fileName +
      "</p>";
    documentLabel.textContent = "File Preview";
  }
}

function showNoItemError() {
  itemTypeDisplay.textContent = "Unknown";
  itemTitleEl.textContent = "No Item Selected";
  documentPreview.innerHTML =
    '<p style="color: var(--muted); margin: 0;">No item data available. Please select an item from your campaign.</p>';
  itemNoteContent.textContent = "No item data available.";
  itemBulletPointsSection.style.display = "none";
}

zoomOutBtn.addEventListener("click", () => {
  currentZoom = Math.max(0.5, currentZoom - 0.1);
  applyZoom();
});

zoomInBtn.addEventListener("click", () => {
  currentZoom = Math.min(3, currentZoom + 0.1);
  applyZoom();
});

function applyZoom() {
  const previewImage = document.querySelector("#preview-image");
  if (previewImage) {
    previewImage.style.transform = `scale(${currentZoom})`;
    previewImage.style.transformOrigin = "center top";
    documentPreview.style.overflowY = "auto";
  }
}

loadItemData();
