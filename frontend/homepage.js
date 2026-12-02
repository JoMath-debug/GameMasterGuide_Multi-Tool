const campaignList = document.querySelector(".campaign-list");
const emptyState = document.querySelector(".empty-state");
const newCampaignButtons = document.querySelectorAll('a[href="viewcampaign.html"]');

console.log("homepage.js loaded");

// Add click handlers to "New Campaign" buttons to clear selected campaign
newCampaignButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    // For the "Create Campaign +" and "New Campaign" buttons (not campaign cards)
    if (!btn.classList.contains("campaign-card")) {
      e.preventDefault();
      // Clear the selected campaign so we start fresh
      localStorage.removeItem("gmspub.selectedCampaign");
      localStorage.removeItem("gmspub.campaignName");
      window.location.href = "viewcampaign.html";
    }
  });
});

function loadCampaigns() {
  try {
    // Get all campaigns from localStorage
    const campaigns = JSON.parse(localStorage.getItem("gmspub.campaigns") || "[]");

    console.log("Loaded campaigns:", campaigns.length);

    if (campaigns.length === 0) {
      // Show empty state
      campaignList.style.display = "none";
      emptyState.style.display = "block";
      return;
    }

    // Show campaign list, hide empty state
    campaignList.style.display = "grid";
    emptyState.style.display = "none";
    campaignList.innerHTML = "";

    campaigns.forEach((campaign) => {
      const li = document.createElement("li");
      li.style.position = "relative";
      
      // Create link to campaign
      const link = document.createElement("a");
      link.href = "viewcampaign.html";
      link.className = "campaign-card";

      // Campaign icon
      const icon = document.createElement("div");
      icon.className = "campaign-card-icon";
      icon.textContent = "🎲"; // Default dice icon

      // Campaign info
      const infoDiv = document.createElement("div");

      const title = document.createElement("h2");
      title.textContent = campaign.name;

      const itemCount = document.createElement("p");
      const items = JSON.parse(localStorage.getItem("gmspub.campaignItems") || "[]");
      itemCount.textContent = `${items.length} item${items.length !== 1 ? "s" : ""}`;

      infoDiv.appendChild(title);
      infoDiv.appendChild(itemCount);

      link.appendChild(icon);
      link.appendChild(infoDiv);

      // Add click handler to load this campaign
      link.addEventListener("click", (e) => {
        e.preventDefault();
        loadCampaign(campaign);
      });

      li.appendChild(link);

      // Create delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "campaign-delete-btn";
      deleteBtn.title = `Delete ${campaign.name}`;
      deleteBtn.textContent = "✕";
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteCampaign(campaign.id);
      });

      li.appendChild(deleteBtn);
      campaignList.appendChild(li);
    });
  } catch (error) {
    console.error("Error loading campaigns:", error);
    emptyState.style.display = "block";
  }
}

function loadCampaign(campaign) {
  // Save selected campaign to localStorage
  localStorage.setItem("gmspub.selectedCampaign", JSON.stringify(campaign));
  // Set campaign name
  localStorage.setItem("gmspub.campaignName", campaign.name);
  // Navigate to campaign
  window.location.href = "viewcampaign.html";
}

function deleteCampaign(campaignId) {
  if (confirm("Are you sure you want to delete this campaign? This action cannot be undone.")) {
    try {
      let campaigns = JSON.parse(localStorage.getItem("gmspub.campaigns") || "[]");
      campaigns = campaigns.filter((c) => c.id !== campaignId);
      localStorage.setItem("gmspub.campaigns", JSON.stringify(campaigns));
      console.log("Campaign deleted:", campaignId);
      loadCampaigns();
    } catch (error) {
      console.error("Error deleting campaign:", error);
    }
  }
}

// Load campaigns on page load
loadCampaigns();
