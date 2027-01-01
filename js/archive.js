const archiveContainer = document.getElementById("videoGrid");
const yearContainer = document.getElementById("yearFilters");
const searchInput = document.getElementById("archiveSearch");
const monthFilter = document.getElementById("monthFilter");
const categoryFilter = document.getElementById("categoryFilter");
const artistFilter = document.getElementById("artistFilter");

let videos = [];
let socialPosts = [];
let socialReady = false;
let socialLoadFailed = false;
let selectedYear = "all";
const requestedView = new URLSearchParams(window.location.search).get("view");
let selectedView = ["milestones","social"].includes(requestedView) ? requestedView : "videos";
let videoLoadFailed = false;
let videosReady = false;

const videosView = document.getElementById("videosView");
const milestonesView = document.getElementById("milestonesView");
const socialView = document.getElementById("socialView");
const socialContribute = document.getElementById("socialContribute");
const platformOptions = ["Instagram","X","TikTok","YouTube"];
const archiveViewNote = document.getElementById("archiveViewNote");
const collectionHeading = document.getElementById("collectionHeading");
const archiveResults = document.getElementById("archiveResults");
const defaultCategories = [...categoryFilter.options].map(option => ({
    value: option.value, label: option.textContent
}));

// The 27 selected Memory Lane milestones, kept separate from the original video data.
const milestones = [
  {
    "date": "2018-08-30",
    "endDate": null,
    "dateLabel": "30 Aug 2018",
    "dateType": "upload",
    "category": "Upload",
    "artist": "Gemini",
    "artists": [
      "Gemini"
    ],
    "tags": [
      "Gemini"
    ],
    "title": "Before the spotlight: Septave",
    "description": "An early glimpse of Gemini's music journey, from an introduction to the band Septave.",
    "creator": "Grammy Vocal Studio",
    "official": true,
    "url": "https://www.youtube.com/watch?v=jYprLFRmPMw",
    "sourceURL": "",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2019-11-23",
    "endDate": null,
    "dateLabel": "23 Nov 2019",
    "dateType": "event",
    "category": "Event",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "Thailand School Star 2019",
    "description": "Gemini and Fourth both competed in the talent competition. Fourth won the male category; the official final-day video was uploaded on 29 November.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=iTuUr9CksCI",
    "sourceURL": "https://x.com/GMMTV/status/1198232843723214850",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2020-09-25",
    "endDate": null,
    "dateLabel": "25 Sep 2020",
    "dateType": "broadcast",
    "category": "Broadcast",
    "artist": "Fourth",
    "artists": [
      "Fourth"
    ],
    "tags": [
      "Fourth"
    ],
    "title": "STEAM Gen เกมวัดกึ๋น ตอน น้ำใสไร้ขวด",
    "description": "Fourth takes part in an ALTV educational programme about creativity and science.",
    "creator": "ALTV / Thai PBS",
    "official": true,
    "url": "",
    "sourceURL": "https://altv.thaipbs.or.th/programs/knowledge-pool/5f6db91b3ce21eeb89c3a89c?type=episode",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2021-12-01",
    "endDate": null,
    "dateLabel": "1 Dec 2021",
    "dateType": "announcement",
    "category": "Announcement",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "แฟนผมเป็นประธานนักเรียน (My School President) — pilot",
    "description": "The GMMTV 2022 lineup introduces the original pilot for the school romance.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=G1X3sDOY7sQ",
    "sourceURL": "",
    "videoLabel": "Watch official pilot ↗",
    "milestone": true
  },
  {
    "date": "2021-12-01",
    "endDate": null,
    "dateLabel": "1 Dec 2021",
    "dateType": "announcement",
    "category": "Announcement",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "พระจันทร์มันไก่ (Moonlight Chicken) — pilot",
    "description": "The original pilot gives fans an early look at the ensemble drama that would later feature Heart and Li Ming.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=g5eXTke9Cvs",
    "sourceURL": "",
    "videoLabel": "Watch official pilot ↗",
    "milestone": true
  },
  {
    "date": "2022-01-07",
    "endDate": null,
    "dateLabel": "7 Jan 2022",
    "dateType": "upload",
    "category": "Upload",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "แค่เพื่อนครับเพื่อน (Bad Buddy) — cameo",
    "description": "Gemini and Fourth appear as school juniors in Episode 10, Part 3. Their scene runs from 2:56–4:28, verified by Nita.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=KoAxNq7Qz-0&t=176s",
    "sourceURL": "",
    "videoLabel": "Watch cameo ↗",
    "milestone": true
  },
  {
    "date": "2022-09-05",
    "endDate": "2022-09-11",
    "dateLabel": "5–11 Sep 2022",
    "dateType": "broadcast",
    "category": "Broadcast",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "Safe House Season 4",
    "description": "A week of livestream memories with the cast. Fourth wins the competition at the grand finale on 11 September.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=kc5wsg2c4lM",
    "sourceURL": "",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2022-12-02",
    "endDate": null,
    "dateLabel": "2 Dec 2022",
    "dateType": "premiere",
    "category": "Premiere",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "แฟนผมเป็นประธานนักเรียน (My School President)",
    "description": "Tinn and Gun begin their story: friendship, school music, dreams and first love.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=XC50fpgLCqI",
    "sourceURL": "",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2023-02-08",
    "endDate": null,
    "dateLabel": "8 Feb 2023",
    "dateType": "premiere",
    "category": "Premiere",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "พระจันทร์มันไก่ (Moonlight Chicken)",
    "description": "A new chapter as Gemini portrays Heart and Fourth plays Li Ming in the ensemble drama.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=ug1kDpXvzg8",
    "sourceURL": "",
    "videoLabel": "Watch official trailer ↗",
    "milestone": true
  },
  {
    "date": "2023-05-17",
    "endDate": "2023-05-18",
    "dateLabel": "17–18 May 2023",
    "dateType": "broadcast",
    "category": "Broadcast",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "Our Skyy 2: My School President",
    "description": "The two-part special revisits Tinn and Gun in a playful alternate universe.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=8JuGjtIJhWs",
    "sourceURL": "",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2023-08-26",
    "endDate": "2023-08-27",
    "dateLabel": "26–27 Aug 2023",
    "dateType": "event",
    "category": "Event",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "Gemini Fourth My Turn Concert",
    "description": "Two concert dates at IMPACT Arena in Thailand — a major stage milestone for the duo.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=j5Z3HjENnqc",
    "sourceURL": "https://www.thaiticketmajor.com/concert/gemini-fourth-my-turn-concert.html",
    "videoLabel": "Watch concert spot ↗",
    "milestone": true
  },
  {
    "date": "2024-01-02",
    "endDate": null,
    "dateLabel": "2 Jan 2024",
    "dateType": "award",
    "category": "Award",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "Thai Best Artist Awards",
    "description": "Gemini and Fourth receive the Thai Best Artist award at the 33rd Seoul Music Awards in Bangkok.",
    "creator": "The One Enterprise",
    "official": true,
    "url": "",
    "sourceURL": "https://www.theoneenterprise.com/en/thaibestartist/",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2024-03-27",
    "endDate": null,
    "dateLabel": "27 Mar 2024",
    "dateType": "upload",
    "category": "Upload",
    "artist": "Look Khunnoo",
    "artists": [
      "Look Khunnoo"
    ],
    "tags": [
      "Look Khunnoo"
    ],
    "title": "LOOK KHUNNOO | MY IDEAL FAN",
    "description": "GMMTV introduces the Look Khunnoo representative for GeminiFourth fans in an official video for Love Out Loud Fan Fest.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=5vQvOG2eanU",
    "sourceURL": "",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2024-06-07",
    "endDate": null,
    "dateLabel": "7 Jun 2024",
    "dateType": "premiere",
    "category": "Premiere",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "เขียนรักด้วยยางลบ (My Love Mix-Up!)",
    "description": "Gemini and Fourth return to the screen as Kongthap and Atom.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=azwcoAD6l3E",
    "sourceURL": "",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2024-08-30",
    "endDate": null,
    "dateLabel": "30 Aug 2024",
    "dateType": "upload",
    "category": "Upload",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth",
      "Look Khunnoo"
    ],
    "tags": [
      "GeminiFourth",
      "Look Khunnoo"
    ],
    "title": "ลบยัง (Re-move on) — GeminiFourth × Look Khunnoo",
    "description": "An official concert-related video featuring the duo alongside Look Khunnoo.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=cN96jgyPJKU",
    "sourceURL": "",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2024-08-31",
    "endDate": "2024-09-01",
    "dateLabel": "31 Aug–1 Sep 2024",
    "dateType": "event",
    "category": "Event",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "Gemini Fourth Run The World Concert",
    "description": "Two days of performances at IMPACT Arena, with the duo's official concert spot to look back on.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=-Y_eyXWTqUg",
    "sourceURL": "https://www.ryt9.com/s/prg/3544854",
    "videoLabel": "Watch concert spot ↗",
    "milestone": true
  },
  {
    "date": "2025-08-27",
    "endDate": null,
    "dateLabel": "27 Aug 2025",
    "dateType": "upload",
    "category": "Upload",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "Bites of Promise",
    "description": "The first episode of the duo's micro-series arrives. Find the rest in the Series Corner.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=awOWFGDL4Wk",
    "sourceURL": "",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2025-08-30",
    "endDate": "2025-08-31",
    "dateLabel": "30–31 Aug 2025",
    "dateType": "event",
    "category": "Event",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "Gemini Fourth A.W.A.K.E Concert",
    "description": "Two concert dates at IMPACT Arena, celebrating another chapter of their music and stage journey.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=70nS4ZQ4AHs",
    "sourceURL": "https://www.impact.co.th/en/visitors/event-calendar/concert/gemini-fourth-a-w-a-k-e-concert",
    "videoLabel": "Watch concert spot ↗",
    "milestone": true
  },
  {
    "date": "2025-09-10",
    "endDate": null,
    "dateLabel": "10 Sep 2025",
    "dateType": "premiere",
    "category": "Premiere",
    "artist": "Gemini",
    "artists": [
      "Gemini"
    ],
    "tags": [
      "Gemini"
    ],
    "title": "เกมทอยทะลุมิติ (The Dark Dice)",
    "description": "Gemini takes on the role of Samut in the survival-thriller drama.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=CG7AFjr5W8Q",
    "sourceURL": "",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2026-05-14",
    "endDate": null,
    "dateLabel": "14 May 2026",
    "dateType": "upload",
    "category": "Upload",
    "artist": "Fourth",
    "artists": [
      "Fourth"
    ],
    "tags": [
      "Fourth"
    ],
    "title": "กฤษดาพาราไดซ์ (Kijsada Paradise)",
    "description": "The official trailer for Fourth's film is released.",
    "creator": "13 Studio",
    "official": true,
    "url": "https://www.youtube.com/watch?v=pIwWlvF3x3g",
    "sourceURL": "",
    "videoLabel": "Watch official trailer ↗",
    "milestone": true
  },
  {
    "date": "2026-05-30",
    "endDate": null,
    "dateLabel": "30 May 2026",
    "dateType": "premiere",
    "category": "Premiere",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "เด็กชายไม่ไปสวรรค์ (Ticket to Heaven)",
    "description": "Gemini and Fourth embark on new roles in the drama as Barth and Tanrak.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=9rPBmHoxQX4",
    "sourceURL": "https://www.gmm-tv.com/news/4255/",
    "videoLabel": "Watch official trailer ↗",
    "milestone": true
  },
  {
    "date": "2026-08-03",
    "endDate": null,
    "dateLabel": "3 Aug 2026",
    "dateType": "upload",
    "category": "Upload",
    "artist": "Look Khunnoo",
    "artists": [
      "Look Khunnoo"
    ],
    "tags": [
      "Look Khunnoo"
    ],
    "title": "Happy Family",
    "description": "Look Khunnoo joins the GMMTV mascot family for an official music video.",
    "creator": "GMMTV RECORDS",
    "official": true,
    "url": "https://www.youtube.com/watch?v=uZF2bxBXSMM",
    "sourceURL": "https://www.gmm-tv.com/news/4365/",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2026-09-04",
    "endDate": "2026-09-06",
    "dateLabel": "4–6 Sep 2026",
    "dateType": "event",
    "category": "Event",
    "artist": "Gemini",
    "artists": [
      "Gemini"
    ],
    "tags": [
      "Gemini"
    ],
    "title": "Gemini ART-VENTURE Concert",
    "description": "Gemini's first full-scale solo concert at BITEC Live. The official concert video was uploaded on 18 September.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=0OafzByorWQ",
    "sourceURL": "https://www.bitec.co.th/event/gemini-art-venture-concert",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2026-10-16",
    "endDate": "2026-10-18",
    "dateLabel": "16–18 Oct 2026",
    "dateType": "event",
    "category": "Event",
    "artist": "Fourth",
    "artists": [
      "Fourth"
    ],
    "tags": [
      "Fourth"
    ],
    "title": "OH MY FOURTH CONCERT",
    "description": "Fourth's first solo concert takes place across three dates at BITEC Live. Revisit the official behind-the-scenes feature.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=BMzeSAQnl5Y",
    "sourceURL": "https://www.gmm-tv.com/news/4462/",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  },
  {
    "date": "2026-11-03",
    "endDate": null,
    "dateLabel": "3 Nov 2026",
    "dateType": "announcement",
    "category": "Announcement",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth",
      "Gemini",
      "Fourth"
    ],
    "tags": [
      "GeminiFourth",
      "Gemini",
      "Fourth"
    ],
    "title": "GMMTVNEXT — the 2027 lineup",
    "description": "The HALO is announced for GeminiFourth, alongside Shooting Stars for Gemini and Pie and the 7 Witches for Fourth. These are lineup announcements, not premiere dates.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=BxoDDMjgyE0",
    "sourceURL": "https://www.gmm-tv.com/news/4516/",
    "videoLabel": "Watch official pilot ↗",
    "milestone": true
  },
  {
    "date": "2026-11-04",
    "endDate": null,
    "dateLabel": "4 Nov 2026",
    "dateType": "premiere",
    "category": "Premiere",
    "artist": "Fourth",
    "artists": [
      "Fourth"
    ],
    "tags": [
      "Fourth"
    ],
    "title": "ปาฏิหาริย์ข้ามกาลเวลา (Scarlet Heart Ullavee)",
    "description": "Fourth stars as Prince Jom Harn in the ensemble period drama.",
    "creator": "GMMTV OFFICIAL",
    "official": true,
    "url": "https://www.youtube.com/watch?v=q0KVndy_O3E",
    "sourceURL": "https://www.gmm-tv.com/news/4497/",
    "videoLabel": "Watch official trailer ↗",
    "milestone": true
  },
  {
    "date": "2026-12-11",
    "endDate": "2026-12-25",
    "dateLabel": "11–25 Dec 2026",
    "dateType": "event",
    "category": "Event",
    "artist": "GeminiFourth",
    "artists": [
      "GeminiFourth"
    ],
    "tags": [
      "GeminiFourth"
    ],
    "title": "รักแห่งสยาม The Musical (Love of Siam The Musical)",
    "description": "Gemini and Fourth take on the roles of Tong and Mew in the stage musical at Muangthai Rachadalai Theatre.",
    "creator": "GMMTV",
    "official": true,
    "url": "",
    "sourceURL": "https://www.gmm-tv.com/news/4506",
    "videoLabel": "Watch official video ↗",
    "milestone": true
  }
];

function currentCollection() {
    return selectedView === "social" ? socialPosts : selectedView === "milestones" ? milestones : videos;
}

function updateViewUI() {
    const isMilestones = selectedView === "milestones";
    const isSocial = selectedView === "social";
    for (const [button, view] of [[videosView,"videos"],[milestonesView,"milestones"],[socialView,"social"]]) {
        button.classList.toggle("active", selectedView === view);
        button.setAttribute("aria-pressed", String(selectedView === view));
    }
    socialContribute.hidden = !isSocial;
    categoryFilter.setAttribute("aria-label", isSocial ? "Social media platform" : "Category");
    archiveViewNote.textContent = isSocial
        ? "Public posts and clips from artists, official accounts and credited fans. Browse by posted date when confirmed, or the documented date when the original date is unavailable."
        : isMilestones
        ? "Memory Lane ♡ Selected milestones from their journey, with documented dates and original public sources."
        : "Browse the full collection of videos and public appearances, year by year.";
    collectionHeading.textContent = isSocial ? "Social Memories ♡" : isMilestones ? "Major Milestones" : "Archived Videos";
    searchInput.placeholder = isSocial
        ? "Search posts, clips, accounts..."
        : isMilestones ? "Search milestones, series, concerts..." : "Search videos, interviews, events...";
}

function switchView(view) {
    if (selectedView === view) return;
    selectedView = view;
    updateViewUI();
    updateCategories();
    const url = new URL(window.location.href);
    if (view !== "videos") url.searchParams.set("view", view);
    else url.searchParams.delete("view");
    history.replaceState(null, "", url);
    displayVideos();
}

videosView.addEventListener("click", () => switchView("videos"));
milestonesView.addEventListener("click", () => switchView("milestones"));
socialView.addEventListener("click", () => switchView("social"));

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
    if ((video.milestone || video.social) && Array.isArray(video.artists)) {
        return video.artists.includes(selectedArtist);
    }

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
            "www.altv.tv",
            "www.thaiticketmajor.com",
            "www.theoneenterprise.com",
            "www.ryt9.com",
            "www.impact.co.th",
            "www.bitec.co.th",
            "www.gmm-tv.com",
            "instagram.com", "www.instagram.com",
            "tiktok.com", "www.tiktok.com", "vm.tiktok.com", "vt.tiktok.com",
            "cha-pop.com", "www.bandwagon.asia", "the-bl-xpress.com", "www.bl-n.com"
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
        videosReady = true;
    } catch (error) {
        videosReady = true;
        videoLoadFailed = true;
    }
    createYearButtons();
    updateCategories(false);
    displayVideos();
}

// Social memories are curated independently so new posts never overwrite video data.
function validSocialURL(post) {
    try {
        const href = safeURL(post.url);
        if (!href) return false;
        const u = new URL(href);
        const hostname = u.hostname.replace(/^www\./, "");
        if (post.platform === "Instagram") return hostname === "instagram.com" && /^\/(p|reel)\/[A-Za-z0-9_-]+\/?$/.test(u.pathname);
        if (post.platform === "X") return ["x.com","twitter.com"].includes(hostname) && /^\/[^/]+\/status\/\d+\/?$/.test(u.pathname);
        if (post.platform === "TikTok") return hostname === "tiktok.com" && /^\/@[^/]+\/video\/\d+\/?$/.test(u.pathname);
        if (post.platform === "YouTube") return Boolean(getYouTubeID(href));
    } catch {}
    return false;
}
async function loadSocialPosts() {
    try {
        const response = await fetch("../data/social.json", {cache:"no-store"});
        if (!response.ok) throw new Error("Social memories unavailable");
        const data = await response.json();
        const seen = new Set();
        socialPosts = (Array.isArray(data.posts) ? data.posts : []).filter(post => {
            if (!post || !platformOptions.includes(post.platform) || typeof post.title !== "string" ||
                typeof post.creator !== "string" || !post.creator.trim() ||
                !/^\d{4}-\d{2}-\d{2}$/.test(post.date) || !formatDate(post.date) || !validSocialURL(post)) return false;
            const u = new URL(post.url);
            const key = post.platform === "YouTube" ? "youtube:"+getYouTubeID(post.url) : u.hostname.replace(/^www\./,"").replace(/^twitter\.com$/,"x.com")+u.pathname.replace(/\/$/,"");
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        }).map(post => ({...post, social:true, category:post.platform}));
        socialReady = true;
    } catch {
        socialReady = true;
        socialLoadFailed = true;
    }
    createYearButtons();
    if (selectedView === "social") {
        updateCategories(false);
        displayVideos();
    }
}

function createYearButtons() {
    yearContainer.replaceChildren();
    const years = [...videos, ...milestones, ...socialPosts]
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
        button.setAttribute("aria-pressed", String(year === selectedYear));

        button.addEventListener("click", () => {
            selectedYear = year;
            yearContainer.querySelectorAll("button")
                .forEach(btn => {
                    btn.classList.remove("active");
                    btn.setAttribute("aria-pressed", "false");
                });
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");
            displayVideos();
        });
        yearContainer.appendChild(button);
    });
}

function updateCategories(reset = true) {
    const previous = reset ? "all" : categoryFilter.value;
    categoryFilter.replaceChildren();
    const list = selectedView === "social"
        ? [{value:"all", label:"All Platforms"}, ...platformOptions.map(value => ({value, label:value === "X" ? "X / Twitter" : value}))]
        : selectedView === "milestones" ? [{value:"all", label:"All Categories"}] : defaultCategories;
    const existing = new Set();
    list.forEach(({value, label}) => {
        const option = element("option", "", label);
        option.value = value;
        categoryFilter.appendChild(option);
        existing.add(value);
    });
    currentCollection().map(video => video.category).filter(Boolean).forEach(category => {
        if (!existing.has(category)) {
            const option = element("option", "", category);
            option.value = category;
            categoryFilter.appendChild(option);
            existing.add(category);
        }
    });
    categoryFilter.value = existing.has(previous) ? previous : "all";
}

function matchesMonthFilter(video, month) {
    if (month === "all") return true;
    const start = new Date(video.date + "T00:00:00Z");
    if (start.getUTCMonth() === Number(month)) return true;
    if (!video.endDate) return false;
    const end = new Date(video.endDate + "T00:00:00Z");
    const cursor = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1));
    while (cursor <= end) {
        if (cursor.getUTCMonth() === Number(month)) return true;
        cursor.setUTCMonth(cursor.getUTCMonth() + 1);
    }
    return false;
}

function displayVideos() {
    const search = searchInput.value.toLowerCase().trim();
    const month = monthFilter.value;
    const category = categoryFilter.value;
    const artist = artistFilter.value;

    if (selectedView === "videos" && !videosReady) {
        archiveResults.textContent = "";
        archiveContainer.replaceChildren(element("div", "empty-state", "Loading memories... ♡"));
        return;
    }
    if (selectedView === "videos" && videoLoadFailed) {
        archiveResults.textContent = "";
        archiveContainer.replaceChildren(element("div", "empty-state",
            "We couldn't load our videos. Please try again later ♡"));
        return;
    }

    if (selectedView === "social" && (!socialReady || socialLoadFailed)) {
        archiveResults.textContent = "";
        archiveContainer.replaceChildren(element("div", "empty-state", socialReady
            ? "We couldn't load our social memories. Please try again later ♡"
            : "Loading social memories... ♡"));
        return;
    }
    const collection = currentCollection();
    const filteredVideos = collection.filter(video => {
        const date = new Date(video.date + "T00:00:00Z");
        const matchesYear =
            selectedYear === "all" || date.getUTCFullYear() === Number(selectedYear);
        const matchesMonth = matchesMonthFilter(video, month);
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
            video.platform,
            video.date,
            video.dateLabel,
            ...(Array.isArray(video.tags) ? video.tags : [])
        ].join(" ").toLowerCase().includes(search);

        return matchesYear && matchesMonth && matchesCategory &&
            matchesArtist && matchesSearch;
    });

    filteredVideos.sort((a, b) =>
        String(a.date).localeCompare(String(b.date))
    );

    archiveContainer.replaceChildren();
    const noun = selectedView === "social" ? "post" : selectedView === "milestones" ? "milestone" : "video";
    archiveResults.textContent = filteredVideos.length + " " + noun +
        (filteredVideos.length === 1 ? " found" : "s found");

    if (!filteredVideos.length) {
        const emptyLookCollection = artist === "Look Khunnoo" &&
            !collection.some(video => matchesArtistFilter(video, "Look Khunnoo"));
        archiveContainer.appendChild(
            element("div", "empty-state",
                selectedView === "social"
                    ? "No social memories found ♡ Try another filter or contribute a public post below."
                    : emptyLookCollection
                    ? "Look Khunnoo's memories are coming soon ♡"
                    : "No memories found ♡ Check back soon!")
        );
        return;
    }

    filteredVideos.forEach(video => {
        if (video.social) {
            archiveContainer.appendChild(makeSocialCard(video));
            return;
        }
        const card = element("article", "video-card");
        const thumbnail = element("div", "video-thumbnail");

        const youtubeID = getYouTubeID(video.url);
        let imageURL = youtubeID
            ? "https://i.ytimg.com/vi/" + youtubeID + (video.milestone ? "/maxresdefault.jpg" : "/hqdefault.jpg")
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
            let triedFallback = !video.milestone || !youtubeID;
            const fallback = () => {
                if (!triedFallback) {
                    triedFallback = true;
                    img.src = "https://i.ytimg.com/vi/" + youtubeID + "/hqdefault.jpg";
                } else {
                    thumbnail.replaceChildren(element("span", "", "♡ BOKBII WORLD"));
                }
            };
            img.addEventListener("error", fallback);
            img.addEventListener("load", () => {
                if (!triedFallback && img.naturalWidth < 200) fallback();
            });
            thumbnail.appendChild(img);
        } else {
            thumbnail.appendChild(element("span", "", "♡ BOKBII WORLD"));
        }

        const info = element("div", "video-info");

        const artistLabel = video.milestone && Array.isArray(video.artists)
            ? video.artists.join(" · ") : (video.artist || "");
        info.appendChild(element("small", "", (video.category || "Other") + " · " + artistLabel));
        if (video.milestone) {
            info.appendChild(element("span", "milestone-label", "☆ Major milestone"));
        }
        info.appendChild(element("h3", "", video.title));
        info.appendChild(element("p", "", video.description || ""));

        if (video.creator) {
            info.appendChild(element("p", "", (video.official ? "Official source: " : "Source: ") + video.creator));
        }

        if (video.date) {
            const dateText = video.milestone
                ? video.category + ": " + video.dateLabel
                : (video.dateType === "broadcast" ? "Aired" : "Uploaded") + ": " + formatDate(video.date);
            info.appendChild(element("p", "", "📅 " + dateText));
        }

        if (video.eventDate && video.eventDate !== video.date) {
            info.appendChild(element("p", "", "Event date: " + formatDate(video.eventDate)));
        }

        const url = safeURL(video.url);
        if (url) {
            const link = element("a", "video-link", video.videoLabel || "Watch original video ↗");
            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            info.appendChild(link);
        }

        const documentURL = safeURL(video.sourceURL);
        if (documentURL) {
            const link = element("a", "video-link source-link",
                url ? "Date / event source ↗" : "Official source ↗");
            link.href = documentURL;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            info.appendChild(link);
        }
        card.append(thumbnail, info);
        archiveContainer.appendChild(card);
    });
}

function makeSocialCard(post) {
    const card = element("article", "video-card social-card");
    const thumbnail = element("div", "video-thumbnail social-thumbnail");
    const symbols = {Instagram:"📷", X:"𝕏", TikTok:"♪", YouTube:"▶"};
    const label = post.platform === "X" ? "X / Twitter" : post.platform;
    const mark = element("span", "platform-symbol", symbols[post.platform]);
    mark.setAttribute("aria-hidden","true");
    thumbnail.append(mark, element("span","platform-name",label));
    const id = post.platform === "YouTube" ? getYouTubeID(post.url) : "";
    if (id) {
        const image = element("img");
        image.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
        image.alt = post.title;
        image.loading = "lazy";
        image.addEventListener("load", () => {
            if (image.naturalWidth >= 120) thumbnail.replaceChildren(image);
        });
    }
    const info = element("div", "video-info");
    info.appendChild(element("small", "", label + " · " + (post.artist || "")));
    info.appendChild(element("h3", "", post.title));
    if (post.description) info.appendChild(element("p", "", post.description));
    info.appendChild(element("p", "", (post.official ? "Official account: " : "Creator: ") + post.creator));
    const dateLabel = post.dateType === "posted" ? "Posted" : post.dateType === "event" ? "Event date" : "Documented";
    info.appendChild(element("p", "", "📅 " + dateLabel + ": " + formatDate(post.date)));
    if (post.dateType !== "posted") info.appendChild(element("p", "source-note", "Original post date not yet confirmed."));
    if (post.verification === "reference") info.appendChild(element("p","source-note","Original link identified from a published reference; live post not independently checked."));
    const link = element("a", "video-link", "Open original " + label + " post ↗");
    link.href = safeURL(post.url);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    info.appendChild(link);
    const source = safeURL(post.sourceURL);
    if (source) {
        const sourceLink = element("a","video-link source-link","View reference ↗");
        sourceLink.href = source;
        sourceLink.target = "_blank";
        sourceLink.rel = "noopener noreferrer";
        info.appendChild(sourceLink);
    }
    card.append(thumbnail, info);
    return card;
}

searchInput.addEventListener("input", displayVideos);
monthFilter.addEventListener("change", displayVideos);
categoryFilter.addEventListener("change", displayVideos);
artistFilter.addEventListener("change", () => {
    updateArtistURL();
    displayVideos();
});

initializeArtistFilter();
updateViewUI();
createYearButtons();
updateCategories();
displayVideos();
loadVideos();
loadSocialPosts();

