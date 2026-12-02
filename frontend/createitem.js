const fileInput = document.querySelector("#item-file");
const workspacePreview = document.querySelector(".workspace-preview");
const uploadToolLabel = document.querySelector(".upload-tool");
const saveButton = document.querySelector("nav.site-nav .action-button-primary");
const itemTitleInput = document.querySelector("#item-title");
const itemTypeSelect = document.querySelector("select[name='item-type']");
const itemNoteTextarea = document.querySelector("#item-note");

let uploadedFile = null;
let uploadedFileData = null;

console.log("createitem.js loaded");
console.log("Save button found:", saveButton);
console.log("Title input found:", itemTitleInput);
console.log("Type select found:", itemTypeSelect);
console.log("Note textarea found:", itemNoteTextarea);

// Clear form for new item creation
function clearForm() {
  itemTitleInput.value = "";
  itemTypeSelect.value = "Map";
  itemNoteTextarea.value = "";
  fileInput.value = "";
  uploadedFile = null;
  uploadedFileData = null;
  workspacePreview.innerHTML = '<p>File Preview / Workspace</p>';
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
    // Note: Full edit functionality can be added here if needed
  }
}

// Initialize form on page load
initializeForm();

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

    console.log("Creating item:", { title, itemType, fileName });

    const item = {
      id: Date.now().toString(),
      title,
      type: itemType,
      note,
      fileName,
      fileData: uploadedFileData,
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
      workspacePreview.innerHTML = '<p>File Preview / Workspace</p>';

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

