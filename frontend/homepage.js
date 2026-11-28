const campaignList = document.querySelector(".campaign-list");
const emptyState = document.querySelector(".empty-state");
const newCampaignButton = document.querySelector("a[href='viewcampaign.html']");

console.log("homepage.js loaded");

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

function createNewCampaign() {
  const campaignName = prompt("Enter campaign name:", "New Campaign");
  
  if (!campaignName || campaignName.trim() === "") {
    return;
  }

  const name = campaignName.trim();

  const campaign = {
    id: Date.now().toString(),
    name: name,
    createdAt: new Date().toISOString(),
  };

  try {
    // Get existing campaigns
    const campaigns = JSON.parse(localStorage.getItem("gmspub.campaigns") || "[]");

    // Add new campaign
    campaigns.push(campaign);

    // Save campaigns
    localStorage.setItem("gmspub.campaigns", JSON.stringify(campaigns));

    console.log("Campaign created:", campaign.name);

    // Load the new campaign
    loadCampaign(campaign);
  } catch (error) {
    console.error("Error creating campaign:", error);
    alert("Failed to create campaign. Error: " + error.message);
  }
}

// Add click handlers to "New Campaign" buttons
document.querySelectorAll("a[href='viewcampaign.html']").forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    createNewCampaign();
  });
});

// Load campaigns on page load
loadCampaigns();
