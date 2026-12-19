const API_URL = "https://url-shortner-mday.onrender.com";

// HTML elements
const shortenForm = document.getElementById("shortenForm");
const originalUrlInput = document.getElementById("originalUrl");
const resultCard = document.getElementById("resultCard");
const shortUrlElement = document.getElementById("shortUrl");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");
const linksList = document.getElementById("linksList");

// Load dashboard data
document.addEventListener("DOMContentLoaded", () => {
    loadLinks();
});

// Create a short URL
shortenForm.addEventListener("submit", async(event) => {
    event.preventDefault();

    const url = originalUrlInput.value.trim();

    try {
        const response = await fetch(`${API_URL}/shorten`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ url })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        resultCard.classList.remove("hidden");

        shortUrlElement.textContent = data.shortUrl;
        shortUrlElement.href = data.shortUrl;

        message.textContent = "Short URL created successfully!";
        message.style.color = "green";

        originalUrlInput.value = "";

        loadLinks();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});

// Copy short URL
copyBtn.addEventListener("click", async() => {
    try {
        await navigator.clipboard.writeText(shortUrlElement.textContent);
        copyBtn.textContent = "Copied!";

        setTimeout(() => {
            copyBtn.textContent = "Copy";
        }, 1500);

    } catch (error) {
        message.textContent = "Unable to copy URL.";
    }
});

// Load all links
async function loadLinks() {
    try {
        const response = await fetch(`${API_URL}/urls`);
        const urls = await response.json();

        if (!response.ok) {
            throw new Error(urls.error || "Unable to load links");
        }

        linksList.innerHTML = "";

        // Update statistics
        document.getElementById("totalLinks").textContent = urls.length;

        const totalClicks = urls.reduce(
            (total, url) => total + url.accessCount,
            0
        );

        document.getElementById("totalClicks").textContent = totalClicks;

        document.getElementById("recentLinks").textContent =
            urls.filter(url => {
                const created = new Date(url.createdAt);
                const lastSevenDays = new Date();
                lastSevenDays.setDate(lastSevenDays.getDate() - 7);
                return created >= lastSevenDays;
            }).length;

        document.getElementById("activeLinks").textContent = urls.length;

        document.getElementById("linkCount").textContent = urls.length;

        // Show empty state
        if (urls.length === 0) {
            linksList.innerHTML = `
                <div class="empty-state">
                    <span>🔗</span>
                    <h3>No links created yet</h3>
                    <p>Your shortened URLs will appear here.</p>
                </div>
            `;
            return;
        }

        // Display each link
        urls.forEach(url => {
            const shortUrl = `${API_URL}/${url.shortCode}`;

            const linkCard = document.createElement("div");
            linkCard.className = "link-card";

            linkCard.innerHTML = `
                <h4>${url.shortCode}</h4>
                <p class="original-link"></p>
                <a href="${shortUrl}" target="_blank">
                    ${shortUrl}
                </a>
                <p>Clicks: ${url.accessCount}</p>
                <button class="delete-btn" data-code="${url.shortCode}">
                    Delete
                </button>
            `;

            linkCard.querySelector(".original-link").textContent = url.url;

            linksList.appendChild(linkCard);
        });

    } catch (error) {
        console.error("Dashboard Error:", error);
        linksList.textContent = "Unable to load links. Please try again.";
    }
}

// Delete a link
linksList.addEventListener("click", async(event) => {
    if (!event.target.classList.contains("delete-btn")) return;

    const shortCode = event.target.dataset.code;

    if (!confirm("Are you sure you want to delete this link?")) return;

    try {
        const response = await fetch(`${API_URL}/shorten/${shortCode}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to delete link");
        }

        loadLinks();

    } catch (error) {
        alert(error.message);
    }
});