const archiveContainer = document.getElementById("videoGrid");
const yearContainer = document.getElementById("yearFilters");
const searchInput = document.getElementById("archiveSearch");
const monthFilter = document.getElementById("monthFilter");
const categoryFilter = document.getElementById("categoryFilter");
const artistFilter = document.getElementById("artistFilter");

let videos = [];
let selectedYear = "all";

const allowedArtists = ["all", "Gemini", "Fourth", "GeminiFourth", "Look Khunnoo"];

function normalizeArtist(value) {
    return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function initializeArtistFilter() {
    if (![...artistFilter.options].some(option => option.value === "Look Khunnoo")) {
        const option = document.createElement("option");
        option.value = "Look Khunnoo";
        option.textContent = "Look Khunnoo";
        artistFilter.appendChild(option);
    }

    const requested = new URLSearchParams(window.location.search).get("artist");
    if (requested && allowedArtists.includes(requested)) {
        artistFilter.value = requested;
    }
}

function matchesArtistFilter(video, selectedArtist) {
    if (selectedArtist === "all") return true;

    if (selectedArtist === "Look Khunnoo") {
        const tags = Array.isArray(video.tags) ? video.tags : [];
        return [video.artist, ...tags].some(
            value => normalizeArtist(value) === "lookkhunnoo"
        );
    }

    return video.artist === selectedArtist;
}

function updateArtistURL() {
    const url = new URL(window.location.href);
    if (artistFilter.value === "all") {
        url.searchParams.delete("artist");
    } else {
        url.searchParams.set("artist", artistFilter.value);
    }
    history.replaceState(null, "", url);
}

function safeURL(value) {
    try {
        const url = new URL(value);
        const allowed = [
            "youtube.com",
            "www.youtube.com",
            "m.youtube.com",
            "youtu.be",
            "www.youtube-nocookie.com",
            "x.com",
            "www.x.com",
            "twitter.com",
            "www.twitter.com",
            "altv.thaipbs.or.th",
            "www.altv.tv"
        ];
        return url.protocol === "https:" &&
            allowed.includes(url.hostname)
            ? url.href : "";
    } catch {
        return "";
    }
}

function getYouTubeID(value) {
    try {
        const url = new URL(value);
        let id = "";
        if (url.hostname === "youtu.be") {
            id = url.pathname.split("/")[1];
        } else if ([
            "youtube.com",
            "www.youtube.com",
            "m.youtube.com",
            "www.youtube-nocookie.com"
        ].includes(url.hostname)) {
            id = url.searchParams.get("v") ||
                url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
        }
        return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : "";
    } catch {
        return "";
    }
}

function formatDate(value) {
    if (!value) return "";
    const date = new Date(value + "T00:00:00Z");
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC"
    });
}

function element(tag, className, content) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (content) item.textContent = content;
    return item;
}

async function loadVideos() {
    try {
        const response = await fetch("../data/videos.json", { cache: "no-store" });
        if (!response.ok) throw new Error("Archive unavailable");
        const data = await response.json();
        videos = Array.isArray(data.videos) ? data.videos : [];
        createYearButtons();
        updateCategories();
        displayVideos();
    } catch (error) {
        archiveContainer.replaceChildren(
            element("div", "empty-state",
                "We couldn't load our memories. Please try again later ♡")
        );
    }
}

function createYearButtons() {
    yearContainer.replaceChildren();
    const years = videos
        .map(video => Number(video.date?.slice(0, 4)))
        .filter(year => Number.isInteger(year) && year >= 1900 && year <= 2100);

    const firstYear = Math.min(2018, ...years);
    const lastYear = Math.max(new Date().getFullYear(), ...years);
    const availableYears = ["all"];

    for (let year = firstYear; year <= lastYear; year++) {
        availableYears.push(String(year));
    }

    availableYears.forEach(year => {
        const button = element("button", "year-button",
            year === "all" ? "All Years" : year);
        button.type = "button";
        if (year === selectedYear) button.classList.add("active");

        button.addEventListener("click", () => {
            selectedYear = year;
            yearContainer.querySelectorAll("button")
                .forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            displayVideos();
        });
        yearContainer.appendChild(button);
    });
}

function updateCategories() {
    const existing = new Set(
        Array.from(categoryFilter.options).map(option => option.value)
    );

    const categories = new Set(
        videos.map(video => video.category).filter(Boolean)
    );

    categories.forEach(category => {
        if (!existing.has(category)) {
            const option = element("option", "", category);
            option.value = category;
            categoryFilter.appendChild(option);
        }
    });
}

function displayVideos() {
    const search = searchInput.value.toLowerCase().trim();
    const month = monthFilter.value;
    const category = categoryFilter.value;
    const artist = artistFilter.value;

    const filteredVideos = videos.filter(video => {
        const date = new Date(video.date + "T00:00:00Z");
        const matchesYear =
            selectedYear === "all" || date.getUTCFullYear() === Number(selectedYear);
        const matchesMonth =
            month === "all" || date.getUTCMonth() === Number(month);
        const matchesCategory =
            category === "all" || video.category === category;
        const matchesArtist = matchesArtistFilter(video, artist);

        const matchesSearch = [
            video.title,
            video.originalTitle,
            video.description,
            video.category,
            video.artist,
            video.creator,
            ...(Array.isArray(video.tags) ? video.tags : [])
        ].join(" ").toLowerCase().includes(search);

        return matchesYear && matchesMonth && matchesCategory &&
            matchesArtist && matchesSearch;
    });

    filteredVideos.sort((a, b) =>
        String(a.date).localeCompare(String(b.date))
    );

    archiveContainer.replaceChildren();

    if (!filteredVideos.length) {
        const emptyLookCollection = artist === "Look Khunnoo" &&
            !videos.some(video => matchesArtistFilter(video, "Look Khunnoo"));
        archiveContainer.appendChild(
            element("div", "empty-state",
                emptyLookCollection
                    ? "Look Khunnoo's memories are coming soon ♡"
                    : "No memories found ♡ Check back soon!")
        );
        return;
    }

    filteredVideos.forEach(video => {
        const card = element("article", "video-card");
        const thumbnail = element("div", "video-thumbnail");

        const youtubeID = getYouTubeID(video.url);
        let imageURL = youtubeID
            ? "https://img.youtube.com/vi/" + youtubeID + "/hqdefault.jpg"
            : "";

        if (video.thumbnail) {
            try {
                const image = new URL(video.thumbnail);
                if (image.protocol === "https:") imageURL = image.href;
            } catch {}
        }

        if (imageURL) {
            const img = element("img");
            img.src = imageURL;
            img.alt = video.title;
            img.loading = "lazy";
            img.addEventListener("error", () => {
                thumbnail.replaceChildren(element("span", "", "♡ BOKBII WORLD"));
            });
            thumbnail.appendChild(img);
        } else {
            thumbnail.appendChild(element("span", "", "♡ BOKBII WORLD"));
        }

        const info = element("div", "video-info");

        info.appendChild(element("small", "", (video.category || "Other") + " · " + (video.artist || "")));
        info.appendChild(element("h3", "", video.title));
        info.appendChild(element("p", "", video.description || ""));

        if (video.creator) {
            info.appendChild(element("p", "", (video.official ? "Official source: " : "Source: ") + video.creator));
        }

        if (video.date) {
            info.appendChild(element("p", "",
                "📅 " + (video.dateType === "broadcast" ? "Aired" : "Uploaded") + ": " + formatDate(video.date)));
        }

        if (video.eventDate && video.eventDate !== video.date) {
            info.appendChild(element("p", "", "Event date: " + formatDate(video.eventDate)));
        }

        const url = safeURL(video.url);
        if (url) {
            const link = element("a", "video-link", "Watch original video ↗");
            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            info.appendChild(link);
        }

        card.append(thumbnail, info);
        archiveContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", displayVideos);
monthFilter.addEventListener("change", displayVideos);
categoryFilter.addEventListener("change", displayVideos);
artistFilter.addEventListener("change", () => {
    updateArtistURL();
    displayVideos();
});

initializeArtistFilter();
loadVideos();

