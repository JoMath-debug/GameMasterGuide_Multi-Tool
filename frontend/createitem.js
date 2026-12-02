const fileInput = document.querySelector("#item-file");
const workspacePreview = document.querySelector(".workspace-preview");
const uploadToolLabel = document.querySelector(".upload-tool");
const saveButton = document.querySelector("nav.site-nav .action-button-primary");
const itemTitleInput = document.querySelector("#item-title");
const itemTypeSelect = document.querySelector("select[name='item-type']");
const itemNoteTextarea = document.querySelector("#item-note");

// Bullet Points Elements
const bulletInput = document.querySelector("#bullet-input");
const addBulletBtn = document.querySelector("#add-bullet-btn");
const bulletPointsList = document.querySelector("#bullet-points-list");

let uploadedFile = null;
let uploadedFileData = null;
let bulletPoints = [];
let editingIndex = -1;

console.log("createitem.js loaded");
console.log("Save button found:", saveButton);
console.log("Bullet input found:", bulletInput);
console.log("Add bullet button found:", addBulletBtn);

// Clear form for new item creation
function clearForm() {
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
  console.log("Form cleared for new item creation");
}

// Check if editing an existing item or creating new
function initializeForm() {
  const selectedItem = localStorage.getItem("gmspub.selectedItem");
  
  if (!selectedItem) {
    // Creating new item - clear the form
    clearForm();
  } else {
    // Editing existing item - populate form with data
    console.log("Loading existing item data");
  }
}

// Initialize form on page load
initializeForm();

// Add a bullet point
function addBulletPoint() {
  const text = bulletInput.value.trim();
  
  if (!text) {
    bulletInput.focus();
    return;
  }
  
  bulletPoints.push(text);
  bulletInput.value = "";
  bulletInput.focus();
  renderBulletPoints();
}

// Render bullet points list
function renderBulletPoints() {
  bulletPointsList.innerHTML = "";
  
  if (bulletPoints.length === 0) {
    bulletPointsList.innerHTML = '<div class="bullet-points-empty">No bullet points yet. Add one above!</div>';
    return;
  }

  bulletPoints.forEach((bp, index) => {
    if (editingIndex === index) {
      // Editing mode
      const item = document.createElement("div");
      item.className = "bullet-point-item editing";
      
      const input = document.createElement("input");
      input.type = "text";
      input.className = "bullet-point-edit-input";
      input.value = bp;
      input.setAttribute("aria-label", "Edit bullet point");
      
      const buttonsDiv = document.createElement("div");
      buttonsDiv.className = "bullet-point-buttons";
      
      const saveBtn = document.createElement("button");
      saveBtn.className = "bullet-point-btn save";
      saveBtn.type = "button";
      saveBtn.textContent = "Save";
      saveBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const newText = input.value.trim();
        if (newText) {
          bulletPoints[index] = newText;
          editingIndex = -1;
          renderBulletPoints();
          bulletInput.focus();
        }
      });
      
      const cancelBtn = document.createElement("button");
      cancelBtn.className = "bullet-point-btn";
      cancelBtn.type = "button";
      cancelBtn.textContent = "Cancel";
      cancelBtn.addEventListener("click", (e) => {
        e.preventDefault();
        editingIndex = -1;
        renderBulletPoints();
        bulletInput.focus();
      });
      
      buttonsDiv.appendChild(saveBtn);
      buttonsDiv.appendChild(cancelBtn);
      
      item.appendChild(input);
      item.appendChild(buttonsDiv);
      bulletPointsList.appendChild(item);
      
      input.focus();
      input.select();
    } else {
      // Display mode
      const item = document.createElement("div");
      item.className = "bullet-point-item";
      
      const text = document.createElement("span");
      text.className = "bullet-point-text";
      text.textContent = bp;
      text.setAttribute("title", "Click to edit");
      text.addEventListener("click", () => {
        editingIndex = index;
        renderBulletPoints();
      });
      
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "bullet-point-delete";
      deleteBtn.type = "button";
      deleteBtn.setAttribute("aria-label", "Delete bullet point");
      deleteBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6L6 18M6 6l12 12"/></svg>';
      deleteBtn.addEventListener("click", (e) => {
        e.preventDefault();
        bulletPoints.splice(index, 1);
        editingIndex = -1;
        renderBulletPoints();
      });
      
      item.appendChild(text);
      item.appendChild(deleteBtn);
      bulletPointsList.appendChild(item);
    }
  });
}

// Add button click handler
addBulletBtn.addEventListener("click", (e) => {
  e.preventDefault();
  addBulletPoint();
});

// Enter key in bullet input
bulletInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addBulletPoint();
  }
});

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


