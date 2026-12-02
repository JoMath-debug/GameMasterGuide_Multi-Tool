const fileInput = document.querySelector("#item-file");
const workspacePreview = document.querySelector(".workspace-preview");
const uploadToolLabel = document.querySelector(".upload-tool");
const saveButton = document.querySelector("nav.site-nav .action-button-primary");
const itemTitleInput = document.querySelector("#item-title");
const itemTypeSelect = document.querySelector("select[name='item-type']");
const itemNoteTextarea = document.querySelector("#item-note");

// Bullet Points Elements
const addBPBtn = document.querySelector("#add-bp-btn");
const editBPBtn = document.querySelector("#edit-bp-btn");
const bulletPointsList = document.querySelector("#bullet-points-list");
const bpModal = document.querySelector("#bp-modal");
const bpModalTitle = document.querySelector("#bp-modal-title");
const bpModalTextarea = document.querySelector("#bp-modal-textarea");
const bpModalSubmit = document.querySelector("#bp-modal-submit");
const bpModalCancel = document.querySelector("#bp-modal-cancel");

// Marker Customization Elements
const bpColorPicker = document.querySelector("#bp-color-picker");
const colorPresets = document.querySelectorAll(".color-preset");
const sizeOptions = document.querySelectorAll(".size-option");
const shapeOptions = document.querySelectorAll(".shape-option");

let uploadedFile = null;
let uploadedFileData = null;
let bulletPoints = [];
let editingBPIndex = -1;
let isPlacementMode = false;
let placementInProgress = false;
let lastClickCoordinates = null;
let currentMarkerColor = "#e74c3c";
let currentMarkerSize = "medium";
let currentMarkerShape = "circle";

console.log("createitem.js loaded");
console.log("Save button found:", saveButton);
console.log("Add BP button found:", addBPBtn);
console.log("Edit BP button found:", editBPBtn);

// Clear form for new item creation
function clearForm() {
  itemTitleInput.value = "";
  itemTypeSelect.value = "Map";
  itemNoteTextarea.value = "";
  fileInput.value = "";
  uploadedFile = null;
  uploadedFileData = null;
  bulletPoints = [];
  editingBPIndex = -1;
  isPlacementMode = false;
  placementInProgress = false;
  workspacePreview.innerHTML = '<p>File Preview / Workspace</p>';
  workspacePreview.classList.remove("interactive");
  workspacePreview.classList.remove("placement-mode");
  renderBulletPoints();
  console.log("Form cleared for new item creation");
}

// Check if editing an existing item or creating new
function initializeForm() {
  const selectedItem = localStorage.getItem("gmspub.selectedItem");
  
  if (!selectedItem) {
    clearForm();
  } else {
    console.log("Loading existing item data");
  }
}

// Initialize form on page load
initializeForm();

// Render bullet points list and visual markers on document
function renderBulletPoints() {
  bulletPointsList.innerHTML = "";
  
  if (bulletPoints.length === 0) {
    bulletPointsList.innerHTML = '<div class="bullet-points-empty">No bullet points yet</div>';
  } else {
    bulletPoints.forEach((bp, index) => {
      const item = document.createElement("div");
      item.className = "bullet-point-item";
      
      const text = document.createElement("span");
      text.className = "bullet-point-text";
      text.textContent = typeof bp === 'string' ? bp : bp.text;
      
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "bullet-point-delete";
      deleteBtn.type = "button";
      deleteBtn.setAttribute("aria-label", "Delete bullet point");
      deleteBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6L6 18M6 6l12 12"/></svg>';
      deleteBtn.addEventListener("click", (e) => {
        e.preventDefault();
        bulletPoints.splice(index, 1);
        renderBulletPoints();
      });
      
      item.appendChild(text);
      item.appendChild(deleteBtn);
      bulletPointsList.appendChild(item);
    });
  }
  
  // Render visual markers on document
  renderDocumentMarkers();
}

// Render visual bullet point markers on the document
function renderDocumentMarkers() {
  // Remove existing markers
  const existingMarkers = workspacePreview.querySelectorAll(".bp-marker");
  existingMarkers.forEach(marker => marker.remove());
  
  // Add new markers for each bullet point
  bulletPoints.forEach((bp, index) => {
    if (typeof bp === 'object' && bp.x !== undefined && bp.y !== undefined) {
      const marker = document.createElement("div");
      marker.className = "bp-marker";
      marker.style.left = bp.x + "px";
      marker.style.top = bp.y + "px";
      marker.setAttribute("data-index", index);
      marker.setAttribute("title", bp.text);
      
      // Apply custom styling
      marker.style.backgroundColor = bp.color || "#e74c3c";
      marker.classList.add(bp.size || "medium");
      marker.classList.add(bp.shape || "circle");
      
      marker.addEventListener("click", (e) => {
        e.stopPropagation();
        editingBPIndex = index;
        bpModalTitle.textContent = "Edit Bullet Point";
        bpModalTextarea.value = bp.text;
        bpModalSubmit.textContent = "Update";
        
        // Set customization UI to current marker's values
        bpColorPicker.value = bp.color || "#e74c3c";
        currentMarkerColor = bp.color || "#e74c3c";
        currentMarkerSize = bp.size || "medium";
        currentMarkerShape = bp.shape || "circle";
        
        // Update active states
        updateCustomizationUI();
        
        bpModal.classList.add("active");
        bpModalTextarea.focus();
        bpModalTextarea.select();
      });
      
      workspacePreview.appendChild(marker);
    }
  });
}

// Open modal for adding bullet point (from button or document click)
function openAddBPModal() {
  editingBPIndex = -1;
  bpModalTitle.textContent = "Add Bullet Point";
  bpModalTextarea.value = "";
  bpModalSubmit.textContent = "Add";
  
  // Reset to defaults for new marker
  currentMarkerColor = "#e74c3c";
  currentMarkerSize = "medium";
  currentMarkerShape = "circle";
  
  updateCustomizationUI();
  
  bpModal.classList.add("active");
  bpModalTextarea.focus();
}

// Update customization UI active states
function updateCustomizationUI() {
  // Update color picker
  bpColorPicker.value = currentMarkerColor;
  colorPresets.forEach(preset => {
    preset.classList.toggle("active", preset.dataset.color === currentMarkerColor);
  });
  
  // Update size selector
  sizeOptions.forEach(option => {
    option.classList.toggle("active", option.dataset.size === currentMarkerSize);
  });
  
  // Update shape selector
  shapeOptions.forEach(option => {
    option.classList.toggle("active", option.dataset.shape === currentMarkerShape);
  });
}

// Color picker change
bpColorPicker.addEventListener("input", (e) => {
  currentMarkerColor = e.target.value;
  updateCustomizationUI();
});

// Color preset buttons
colorPresets.forEach(preset => {
  preset.addEventListener("click", (e) => {
    e.preventDefault();
    currentMarkerColor = preset.dataset.color;
    updateCustomizationUI();
  });
});

// Size options
sizeOptions.forEach(option => {
  option.addEventListener("click", (e) => {
    e.preventDefault();
    currentMarkerSize = option.dataset.size;
    updateCustomizationUI();
  });
});

// Shape options
shapeOptions.forEach(option => {
  option.addEventListener("click", (e) => {
    e.preventDefault();
    currentMarkerShape = option.dataset.shape;
    updateCustomizationUI();
  });
});

// Enter placement mode for adding bullet point
function enterPlacementMode() {
  isPlacementMode = true;
  placementInProgress = true;
  workspacePreview.classList.add("placement-mode");
  
  // Show instruction message
  if (!workspacePreview.querySelector(".placement-instruction")) {
    const instruction = document.createElement("div");
    instruction.className = "placement-instruction";
    instruction.textContent = "Click on the document to place a bullet point";
    workspacePreview.appendChild(instruction);
  }
  
  console.log("Entered placement mode - waiting for document click");
}

// Exit placement mode
function exitPlacementMode() {
  isPlacementMode = false;
  placementInProgress = false;
  workspacePreview.classList.remove("placement-mode");
  
  const instruction = workspacePreview.querySelector(".placement-instruction");
  if (instruction) {
    instruction.remove();
  }
  
  console.log("Exited placement mode");
}

// Add BP button click - enter placement mode
addBPBtn.addEventListener("click", (e) => {
  e.preventDefault();
  
  if (!uploadedFile) {
    alert("Please upload a file first!");
    return;
  }
  
  if (isPlacementMode) {
    // If already in placement mode, cancel it
    exitPlacementMode();
  } else {
    // Enter placement mode
    enterPlacementMode();
  }
});

// Edit BP button click
editBPBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (bulletPoints.length === 0) {
    alert("No bullet points to edit. Add one first!");
    return;
  }
  
  const index = prompt("Enter bullet point number to edit (1-" + bulletPoints.length + "):");
  if (index === null) return;
  
  const bpIndex = parseInt(index) - 1;
  if (bpIndex < 0 || bpIndex >= bulletPoints.length) {
    alert("Invalid bullet point number");
    return;
  }
  
  editingBPIndex = bpIndex;
  bpModalTitle.textContent = "Edit Bullet Point";
  bpModalTextarea.value = bulletPoints[bpIndex];
  bpModalSubmit.textContent = "Update";
  bpModal.classList.add("active");
  bpModalTextarea.focus();
  bpModalTextarea.select();
});

// Submit bullet point (add or update)
bpModalSubmit.addEventListener("click", (e) => {
  e.preventDefault();
  const text = bpModalTextarea.value.trim();
  
  if (!text) {
    alert("Please enter bullet point text");
    bpModalTextarea.focus();
    return;
  }
  
  if (editingBPIndex === -1) {
    // Adding new bullet point with coordinates and styling
    const bulletPoint = {
      text: text,
      x: lastClickCoordinates?.x || 0,
      y: lastClickCoordinates?.y || 0,
      color: currentMarkerColor,
      size: currentMarkerSize,
      shape: currentMarkerShape
    };
    bulletPoints.push(bulletPoint);
    lastClickCoordinates = null;
  } else {
    // Updating existing bullet point
    if (typeof bulletPoints[editingBPIndex] === 'string') {
      // Migrate old format to new format
      bulletPoints[editingBPIndex] = {
        text: text,
        x: 0,
        y: 0,
        color: currentMarkerColor,
        size: currentMarkerSize,
        shape: currentMarkerShape
      };
    } else {
      bulletPoints[editingBPIndex].text = text;
      bulletPoints[editingBPIndex].color = currentMarkerColor;
      bulletPoints[editingBPIndex].size = currentMarkerSize;
      bulletPoints[editingBPIndex].shape = currentMarkerShape;
    }
  }
  
  bpModal.classList.remove("active");
  renderBulletPoints();
});

// Cancel modal
bpModalCancel.addEventListener("click", (e) => {
  e.preventDefault();
  bpModal.classList.remove("active");
});

// Close modal when clicking outside
bpModal.addEventListener("click", (e) => {
  if (e.target === bpModal) {
    bpModal.classList.remove("active");
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && bpModal.classList.contains("active")) {
    bpModal.classList.remove("active");
  }
});

fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  uploadedFile = file;

  const fileType = file.type;
  const fileName = file.name;
  const fileSize = (file.size / 1024).toFixed(2);

  const previewContainer = document.createElement("div");
  previewContainer.className = "file-preview-container annotatable";

  // Helper function to set up the click handler and remove button
  const setupContainer = () => {
    // Add click event listener
    previewContainer.addEventListener("click", (e) => {
      // Don't trigger if clicking the remove button or a marker
      if (e.target.closest(".remove-file-button") || e.target.classList.contains("bp-marker")) {
        return;
      }
      
      if (isPlacementMode && placementInProgress) {
        // Capture coordinates relative to the container
        const rect = previewContainer.getBoundingClientRect();
        const containerRect = workspacePreview.getBoundingClientRect();
        const x = e.clientX - containerRect.left;
        const y = e.clientY - containerRect.top;
        
        lastClickCoordinates = { x, y };
        
        exitPlacementMode();
        openAddBPModal();
      } else {
        enterPlacementMode();
      }
    });

    // Create and add remove button
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-file-button";
    removeButton.setAttribute("aria-label", "Remove file");
    removeButton.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
    removeButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      fileInput.value = "";
      uploadedFile = null;
      uploadedFileData = null;
      workspacePreview.innerHTML = '<p>File Preview / Workspace</p>';
      workspacePreview.classList.remove("interactive");
      exitPlacementMode();
    });

    previewContainer.appendChild(removeButton);

    // Add to workspace
    workspacePreview.innerHTML = "";
    workspacePreview.appendChild(previewContainer);
    workspacePreview.classList.add("interactive");
  };

  if (fileType.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedFileData = e.target.result;
      previewContainer.innerHTML = `
        <img src="${e.target.result}" alt="Preview of ${fileName}" class="file-preview-image" />
        <div class="file-info">
          <p class="file-name">${fileName}</p>
          <p class="file-size">${fileSize} KB</p>
        </div>
      `;
      setupContainer();
    };
    reader.readAsDataURL(file);
  } else if (fileType === "application/pdf") {
    uploadedFileData = null;
    previewContainer.innerHTML = `
      <div class="file-preview-pdf">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <path d="M14 2v6h6"/>
        </svg>
        <span class="file-label">PDF</span>
      </div>
      <div class="file-info">
        <p class="file-name">${fileName}</p>
        <p class="file-size">${fileSize} KB</p>
      </div>
    `;
    setupContainer();
  } else if (
    fileType === "text/plain" ||
    fileType === "application/json" ||
    fileType === "text/html" ||
    fileType === "text/css"
  ) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target.result;
      uploadedFileData = e.target.result;
      const preview = content.substring(0, 200).replace(/\n/g, " ");
      previewContainer.innerHTML = `
        <div class="file-preview-text">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6"/>
          </svg>
          <span class="file-label">TXT</span>
        </div>
        <div class="file-info">
          <p class="file-name">${fileName}</p>
          <p class="file-size">${fileSize} KB</p>
          <p class="file-preview-text-content">${preview}${content.length > 200 ? "..." : ""}</p>
        </div>
      `;
      setupContainer();
    };
    reader.readAsText(file);
  } else {
    uploadedFileData = null;
    previewContainer.innerHTML = `
      <div class="file-preview-generic">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <path d="M14 2v6h6"/>
        </svg>
        <span class="file-label">${fileName.split(".").pop().toUpperCase()}</span>
      </div>
      <div class="file-info">
        <p class="file-name">${fileName}</p>
        <p class="file-size">${fileSize} KB</p>
      </div>
    `;
    setupContainer();
  }
});

// Save item functionality
if (saveButton) {
  saveButton.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Save button clicked");

    const title = itemTitleInput.value.trim();
    console.log("Title value:", title);
    
    if (!title) {
      console.log("Title is empty, showing validation error");
      alert("Please enter an item title");
      itemTitleInput.focus();
      return;
    }

    const itemType = itemTypeSelect.value;
    const note = itemNoteTextarea.value.trim();
    const fileName = uploadedFile ? uploadedFile.name : null;

    console.log("Creating item:", { title, itemType, fileName, bulletPoints });

    const item = {
      id: Date.now().toString(),
      title,
      type: itemType,
      note,
      fileName,
      fileData: uploadedFileData,
      bulletPoints: [...bulletPoints],
      createdAt: new Date().toISOString(),
    };

    try {
      const itemsKey = "gmspub.campaignItems";
      const existingItems = JSON.parse(localStorage.getItem(itemsKey) || "[]");

      console.log("Existing items:", existingItems.length);

      existingItems.push(item);

      localStorage.setItem(itemsKey, JSON.stringify(existingItems));

      console.log("Item saved successfully. Total items:", existingItems.length);
      console.log("Saved items:", JSON.parse(localStorage.getItem(itemsKey)));

      alert(`Item "${title}" has been saved to your campaign!`);

      // Reset form
      itemTitleInput.value = "";
      itemTypeSelect.value = "Map";
      itemNoteTextarea.value = "";
      fileInput.value = "";
      uploadedFile = null;
      uploadedFileData = null;
      bulletPoints = [];
      editingBPIndex = -1;
      workspacePreview.innerHTML = '<p>File Preview / Workspace</p>';
      workspacePreview.classList.remove("interactive");
      renderBulletPoints();

      console.log("Redirecting to campaign view...");
      setTimeout(() => {
        window.location.href = "viewcampaign.html";
      }, 500);
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Failed to save item. Error: " + error.message);
    }
  });
} else {
  console.error("Save button not found!");
}


fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  uploadedFile = file;

  const fileType = file.type;
  const fileName = file.name;
  const fileSize = (file.size / 1024).toFixed(2); // Convert to KB

  // Create a container for the file preview
  const previewContainer = document.createElement("div");
  previewContainer.className = "file-preview-container";

  // Handle different file types
  if (fileType.startsWith("image/")) {
    // Image preview
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedFileData = e.target.result;
      previewContainer.innerHTML = `
        <img src="${e.target.result}" alt="Preview of ${fileName}" class="file-preview-image" />
        <div class="file-info">
          <p class="file-name">${fileName}</p>
          <p class="file-size">${fileSize} KB</p>
        </div>
      `;
    };
    reader.readAsDataURL(file);
  } else if (fileType === "application/pdf") {
    // PDF preview (show first page)
    uploadedFileData = null;
    previewContainer.innerHTML = `
      <div class="file-preview-pdf">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <path d="M14 2v6h6"/>
        </svg>
        <span class="file-label">PDF</span>
      </div>
      <div class="file-info">
        <p class="file-name">${fileName}</p>
        <p class="file-size">${fileSize} KB</p>
      </div>
    `;
  } else if (
    fileType === "text/plain" ||
    fileType === "application/json" ||
    fileType === "text/html" ||
    fileType === "text/css"
  ) {
    // Text file preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target.result;
      uploadedFileData = e.target.result;
      const preview = content.substring(0, 200).replace(/\n/g, " ");
      previewContainer.innerHTML = `
        <div class="file-preview-text">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6"/>
          </svg>
          <span class="file-label">TXT</span>
        </div>
        <div class="file-info">
          <p class="file-name">${fileName}</p>
          <p class="file-size">${fileSize} KB</p>
          <p class="file-preview-text-content">${preview}${content.length > 200 ? "..." : ""}</p>
        </div>
      `;
    };
    reader.readAsText(file);
  } else {
    // Generic file preview
    uploadedFileData = null;
    previewContainer.innerHTML = `
      <div class="file-preview-generic">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <path d="M14 2v6h6"/>
        </svg>
        <span class="file-label">${fileName.split(".").pop().toUpperCase()}</span>
      </div>
      <div class="file-info">
        <p class="file-name">${fileName}</p>
        <p class="file-size">${fileSize} KB</p>
      </div>
    `;
  }

  // Add a remove button
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-file-button";
  removeButton.setAttribute("aria-label", "Remove file");
  removeButton.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
  removeButton.addEventListener("click", (e) => {
    e.preventDefault();
    fileInput.value = "";
    uploadedFile = null;
    uploadedFileData = null;
    workspacePreview.innerHTML = '<p>File Preview / Workspace</p>';
  });

  previewContainer.appendChild(removeButton);
  workspacePreview.innerHTML = "";
  workspacePreview.appendChild(previewContainer);
});

// Save item functionality
if (saveButton) {
  saveButton.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Save button clicked");

    const title = itemTitleInput.value.trim();
    console.log("Title value:", title);
    
    if (!title) {
      console.log("Title is empty, showing validation error");
      alert("Please enter an item title");
      itemTitleInput.focus();
      return;
    }

    const itemType = itemTypeSelect.value;
    const note = itemNoteTextarea.value.trim();
    const fileName = uploadedFile ? uploadedFile.name : null;

    console.log("Creating item:", { title, itemType, fileName, bulletPoints });

    const item = {
      id: Date.now().toString(),
      title,
      type: itemType,
      note,
      fileName,
      fileData: uploadedFileData,
      bulletPoints: [...bulletPoints],
      createdAt: new Date().toISOString(),
    };

    try {
      // Get existing items from localStorage
      const itemsKey = "gmspub.campaignItems";
      const existingItems = JSON.parse(localStorage.getItem(itemsKey) || "[]");

      console.log("Existing items:", existingItems.length);

      // Add new item
      existingItems.push(item);

      // Save back to localStorage
      localStorage.setItem(itemsKey, JSON.stringify(existingItems));

      console.log("Item saved successfully. Total items:", existingItems.length);
      console.log("Saved items:", JSON.parse(localStorage.getItem(itemsKey)));

      alert(`Item "${title}" has been saved to your campaign!`);

      // Reset form
      itemTitleInput.value = "";
      itemTypeSelect.value = "Map";
      itemNoteTextarea.value = "";
      fileInput.value = "";
      bulletInput.value = "";
      uploadedFile = null;
      uploadedFileData = null;
      bulletPoints = [];
      editingIndex = -1;
      workspacePreview.innerHTML = '<p>File Preview / Workspace</p>';
      renderBulletPoints();

      // Redirect to campaign view
      console.log("Redirecting to campaign view...");
      setTimeout(() => {
        window.location.href = "viewcampaign.html";
      }, 500);
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Failed to save item. Error: " + error.message);
    }
  });
} else {
  console.error("Save button not found!");
}


fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  uploadedFile = file;

  const fileType = file.type;
  const fileName = file.name;
  const fileSize = (file.size / 1024).toFixed(2); // Convert to KB

  // Create a container for the file preview
  const previewContainer = document.createElement("div");
  previewContainer.className = "file-preview-container";

  // Handle different file types
  if (fileType.startsWith("image/")) {
    // Image preview
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedFileData = e.target.result;
      previewContainer.innerHTML = `
        <img src="${e.target.result}" alt="Preview of ${fileName}" class="file-preview-image" />
        <div class="file-info">
          <p class="file-name">${fileName}</p>
          <p class="file-size">${fileSize} KB</p>
        </div>
      `;
    };
    reader.readAsDataURL(file);
  } else if (fileType === "application/pdf") {
    // PDF preview (show first page)
    uploadedFileData = null;
    previewContainer.innerHTML = `
      <div class="file-preview-pdf">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <path d="M14 2v6h6"/>
        </svg>
        <span class="file-label">PDF</span>
      </div>
      <div class="file-info">
        <p class="file-name">${fileName}</p>
        <p class="file-size">${fileSize} KB</p>
      </div>
    `;
  } else if (
    fileType === "text/plain" ||
    fileType === "application/json" ||
    fileType === "text/html" ||
    fileType === "text/css"
  ) {
    // Text file preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target.result;
      uploadedFileData = e.target.result;
      const preview = content.substring(0, 200).replace(/\n/g, " ");
      previewContainer.innerHTML = `
        <div class="file-preview-text">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6"/>
          </svg>
          <span class="file-label">TXT</span>
        </div>
        <div class="file-info">
          <p class="file-name">${fileName}</p>
          <p class="file-size">${fileSize} KB</p>
          <p class="file-preview-text-content">${preview}${content.length > 200 ? "..." : ""}</p>
        </div>
      `;
    };
    reader.readAsText(file);
  } else {
    // Generic file preview
    uploadedFileData = null;
    previewContainer.innerHTML = `
      <div class="file-preview-generic">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <path d="M14 2v6h6"/>
        </svg>
        <span class="file-label">${fileName.split(".").pop().toUpperCase()}</span>
      </div>
      <div class="file-info">
        <p class="file-name">${fileName}</p>
        <p class="file-size">${fileSize} KB</p>
      </div>
    `;
  }

  // Add a remove button
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-file-button";
  removeButton.setAttribute("aria-label", "Remove file");
  removeButton.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
  removeButton.addEventListener("click", (e) => {
    e.preventDefault();
    fileInput.value = "";
    uploadedFile = null;
    uploadedFileData = null;
    workspacePreview.innerHTML = '<p>File Preview / Workspace</p>';
  });

  previewContainer.appendChild(removeButton);
  workspacePreview.innerHTML = "";
  workspacePreview.appendChild(previewContainer);
});

// Save item functionality
if (saveButton) {
  saveButton.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Save button clicked");

    const title = itemTitleInput.value.trim();
    console.log("Title value:", title);
    
    if (!title) {
      console.log("Title is empty, showing validation error");
      alert("Please enter an item title");
      itemTitleInput.focus();
      return;
    }

    const itemType = itemTypeSelect.value;
    const note = itemNoteTextarea.value.trim();
    const fileName = uploadedFile ? uploadedFile.name : null;

    console.log("Creating item:", { title, itemType, fileName, bulletPoints });

    const item = {
      id: Date.now().toString(),
      title,
      type: itemType,
      note,
      fileName,
      fileData: uploadedFileData,
      bulletPoints: [...bulletPoints],
      createdAt: new Date().toISOString(),
    };

    try {
      // Get existing items from localStorage
      const itemsKey = "gmspub.campaignItems";
      const existingItems = JSON.parse(localStorage.getItem(itemsKey) || "[]");

      console.log("Existing items:", existingItems.length);

      // Add new item
      existingItems.push(item);

      // Save back to localStorage
      localStorage.setItem(itemsKey, JSON.stringify(existingItems));

      console.log("Item saved successfully. Total items:", existingItems.length);
      console.log("Saved items:", JSON.parse(localStorage.getItem(itemsKey)));

      alert(`Item "${title}" has been saved to your campaign!`);

      // Reset form
      itemTitleInput.value = "";
      itemTypeSelect.value = "Map";
      itemNoteTextarea.value = "";
      fileInput.value = "";
      uploadedFile = null;
      uploadedFileData = null;
      bulletPoints = [];
      editingBPIndex = -1;
      workspacePreview.innerHTML = '<p>File Preview / Workspace</p>';
      renderBulletPoints();

      // Redirect to campaign view
      console.log("Redirecting to campaign view...");
      setTimeout(() => {
        window.location.href = "viewcampaign.html";
      }, 500);
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Failed to save item. Error: " + error.message);
    }
  });
} else {
  console.error("Save button not found!");
}


