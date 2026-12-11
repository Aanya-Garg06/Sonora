import zlib from "zlib";
import JSZip from "jszip";

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makePngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function generateSolidRoundedIconPng(size: number): Buffer {
  // RGBA PNG with dusty rose rounded badge and cream musical note motif
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const center = size / 2;
  const radius = size * 0.45;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter type None
    for (let x = 0; x < size; x++) {
      const px = rowStart + 1 + x * 4;
      const dx = x + 0.5 - center;
      const dy = y + 0.5 - center;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist <= radius) {
        // Inner soft highlight ring / music note dot
        const noteHeadDist = Math.sqrt(
          Math.pow(x - size * 0.43, 2) + Math.pow(y - size * 0.62, 2)
        );
        const inStem =
          x >= Math.floor(size * 0.52) &&
          x <= Math.ceil(size * 0.58) &&
          y >= Math.floor(size * 0.27) &&
          y <= Math.ceil(size * 0.63);
        const inFlag =
          x >= Math.floor(size * 0.52) &&
          x <= Math.ceil(size * 0.7) &&
          y >= Math.floor(size * 0.27) &&
          y <= Math.ceil(size * 0.36);

        if (noteHeadDist <= size * 0.13 || inStem || inFlag) {
          raw[px] = 250;
          raw[px + 1] = 243;
          raw[px + 2] = 238;
          raw[px + 3] = 255;
        } else {
          raw[px] = 184;
          raw[px + 1] = 107;
          raw[px + 2] = 119;
          raw[px + 3] = 255;
        }
      } else {
        raw[px] = 0;
        raw[px + 1] = 0;
        raw[px + 2] = 0;
        raw[px + 3] = 0;
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  return Buffer.concat([
    signature,
    makePngChunk("IHDR", ihdr),
    makePngChunk("IDAT", compressed),
    makePngChunk("IEND", Buffer.alloc(0)),
  ]);
}

export async function buildSonoraExtensionZip(baseUrl: string): Promise<Buffer> {
  const zip = new JSZip();

  const manifest = {
    manifest_version: 3,
    name: "Sonora — Music Analyzer & Library Companion",
    version: "1.2.0",
    description:
      "Detects songs playing on YouTube channels, YouTube Music, Spotify Web, or any site, shows 3-part analysis, and adds tracks directly to Sonora.",
    permissions: ["activeTab", "tabs", "scripting", "storage"],
    host_permissions: [
      "http://localhost:*/*",
      "http://127.0.0.1:*/*",
      "https://itunes.apple.com/*",
      `${baseUrl}/*`,
      "<all_urls>"
    ],
    action: {
      default_popup: "popup.html",
      default_title: "Sonora Extension",
      default_icon: {
        "16": "icons/icon16.png",
        "48": "icons/icon48.png",
        "128": "icons/icon128.png",
      },
    },
    background: {
      service_worker: "background.js",
    },
    content_scripts: [
      {
        matches: ["<all_urls>"],
        js: ["content.js"],
        run_at: "document_idle",
      },
    ],
    icons: {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png",
    },
  };

  const popupHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sonora Extension</title>
  <link rel="stylesheet" href="popup.css" />
</head>
<body>
  <div class="shell">
    <header class="topbar">
      <div class="brand">sonora</div>
      <div class="top-right">
        <select id="lang-select" aria-label="Language">
          <option value="English">English</option>
          <option value="Hindi">हिन्दी</option>
          <option value="Punjabi">ਪੰਜਾਬੀ</option>
          <option value="Marathi">मराठी</option>
        </select>
        <a class="open-app" href="${baseUrl}" target="_blank" rel="noreferrer">Open Sonora</a>
      </div>
    </header>

    <section class="song-header">
      <div class="song-info">
        <div id="track-title" class="title">Detecting song...</div>
        <div id="track-artist" class="artist">Checking active tab</div>
      </div>
      <button id="edit-toggle" type="button" class="edit-btn">Edit</button>
    </section>

    <section id="edit-box" class="edit-box hidden">
      <input id="manual-title" type="text" placeholder="Song title" />
      <input id="manual-artist" type="text" placeholder="Artist name" />
      <button id="analyze-btn" type="button" class="reanalyze-btn">Analyze Song</button>
    </section>

    <section id="status-box" class="status hidden"></section>
    <section id="result-box" class="results hidden"></section>

    <footer class="bottom-bar">
      <button id="add-btn" type="button" class="add-btn">+ Add to Sonora</button>
    </footer>
  </div>
  <script src="popup.js"></script>
</body>
</html>`;

  const popupCss = `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  width: 390px;
  min-height: 440px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #FAF3EE;
  color: #38282B;
  padding: 14px;
}
.shell { display: flex; flex-direction: column; gap: 12px; min-height: 412px; }
.topbar {
  display: flex; align-items: center; justify-content: space-between;
  padding-bottom: 10px; border-bottom: 1px solid rgba(184,107,119,0.2);
}
.brand { font-family: Georgia, serif; font-size: 21px; font-weight: 700; color: #9F5562; }
.top-right { display: flex; align-items: center; gap: 6px; }
select {
  padding: 5px 8px; border-radius: 8px; border: 1px solid rgba(184,107,119,0.28);
  background: #FFFBF8; font-size: 12px; color: #38282B; outline: none;
}
.open-app {
  font-size: 11.5px; font-weight: 600; color: #9F5562; text-decoration: none;
  padding: 6px 10px; border-radius: 8px; background: rgba(184,107,119,0.12);
}
.song-header {
  background: #FFFBF8; border: 1px solid rgba(184,107,119,0.2);
  border-radius: 12px; padding: 12px 14px;
  display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;
}
.song-info { min-width: 0; flex: 1; }
.title { font-size: 15.5px; font-weight: 700; color: #38282B; line-height: 1.3; word-break: break-word; }
.artist { font-size: 12.5px; color: #75595F; margin-top: 2px; }
.edit-btn {
  border: 1px solid rgba(184,107,119,0.28); background: #FAF3EE; color: #9F5562;
  font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 7px; cursor: pointer;
}
.edit-box {
  background: #FFFBF8; border: 1px solid rgba(184,107,119,0.2);
  border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 6px;
}
.edit-box input {
  width: 100%; padding: 7px 10px; border-radius: 8px;
  border: 1px solid rgba(184,107,119,0.28); background: #fff; font-size: 12.5px; color: #38282B;
}
.reanalyze-btn {
  padding: 8px 10px; border: none; border-radius: 8px;
  background: #B86B77; color: #fff; font-size: 12.5px; font-weight: 600; cursor: pointer;
}
.status { font-size: 12px; padding: 10px 12px; border-radius: 10px; background: #F5E6E1; color: #6E3E47; }
.results { display: flex; flex-direction: column; gap: 9px; flex: 1; max-height: 290px; overflow-y: auto; }
.block {
  background: #FFFBF8; border: 1px solid rgba(184,107,119,0.18);
  border-radius: 12px; padding: 11px 12px; font-size: 12.5px; line-height: 1.5;
}
.block h4 { font-size: 12.5px; color: #9F5562; margin-bottom: 4px; }
.line-item { margin-top: 6px; padding-top: 6px; border-top: 1px dashed rgba(184,107,119,0.2); font-size: 11.5px; }
.bottom-bar { margin-top: auto; padding-top: 4px; }
.add-btn {
  width: 100%; padding: 11px 14px; border: none; border-radius: 11px;
  background: #B86B77; color: #fff; font-size: 13.5px; font-weight: 600; cursor: pointer;
}
.add-btn:hover { background: #A25864; }
.add-btn:disabled { opacity: 0.7; cursor: default; }
.hidden { display: none; }`;

  const contentJs = `// Sonora Content Script: extracts active media metadata on YouTube, YouTube Music, Spotify Web, SoundCloud, etc.
(() => {
  function cleanTitle(raw) {
    return String(raw || "")
      .replace(/^\\(\\d+\\)\\s*/, "")
      .replace(/\\s*-\\s*(YouTube|Spotify|SoundCloud|YouTube Music).*$/i, "")
      .replace(/\\s*\\((Official\\s*(Music\\s*)?Video|Audio|Lyrics?|Full\\s*Song|Lyrical)\\)/gi, "")
      .replace(/\\s*\\[(Official\\s*(Music\\s*)?Video|Audio|Lyrics?|Full\\s*Song)\\]/gi, "")
      .trim();
  }

  function detectNowPlaying() {
    let title = "";
    let artist = "";

    if (navigator.mediaSession && navigator.mediaSession.metadata) {
      title = navigator.mediaSession.metadata.title || "";
      artist = navigator.mediaSession.metadata.artist || "";
    }

    if (!title) {
      const spTitle = document.querySelector('[data-testid="context-item-info-title"] a, [data-testid="context-item-info-title"]');
      const spArtist = document.querySelector('[data-testid="context-item-info-subtitles"] a, [data-testid="context-item-info-subtitles"]');
      if (spTitle && spTitle.textContent) {
        title = spTitle.textContent.trim();
        artist = spArtist && spArtist.textContent ? spArtist.textContent.trim() : "Spotify";
      }
    }

    if (!title) {
      const ytTitle = document.querySelector(
        "h1.ytd-watch-metadata yt-formatted-string, #title h1 yt-formatted-string, ytd-channel-video-player-renderer h2 a, ytd-miniplayer #info-bar .song-title, ytmusic-player-bar .title"
      );
      const ytChannel = document.querySelector(
        "#owner #channel-name a, #upload-info #channel-name a, ytd-channel-name#channel-name yt-formatted-string, #channel-header-container #text.ytd-channel-name, ytmusic-player-bar .byline a"
      );
      if (ytTitle && ytTitle.textContent) {
        title = cleanTitle(ytTitle.textContent);
        artist = ytChannel && ytChannel.textContent ? ytChannel.textContent.replace(/\\s*-\\s*Topic$/i, "").trim() : "YouTube";
      } else if (ytChannel && ytChannel.textContent) {
        artist = ytChannel.textContent.replace(/\\s*-\\s*Topic$/i, "").trim();
      }
    }

    if (!title) {
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const rawTitle = (ogTitle && ogTitle.getAttribute("content")) || document.title || "";
      title = cleanTitle(rawTitle);
      if (!artist) {
        artist = window.location.hostname.replace(/^www\\./, "");
      }
    }

    return { title: cleanTitle(title), artist: String(artist || "").trim(), url: window.location.href };
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg && msg.type === "SONORA_GET_TRACK") {
      sendResponse(detectNowPlaying());
    }
    return true;
  });
})();`;

  const backgroundJs = `chrome.runtime.onInstalled.addListener(() => {
  console.log("Sonora Extension installed.");
});`;

  const popupJs = `const SONORA_API = "${baseUrl}";

const titleEl = document.getElementById("track-title");
const artistEl = document.getElementById("track-artist");
const manualTitle = document.getElementById("manual-title");
const manualArtist = document.getElementById("manual-artist");
const editToggle = document.getElementById("edit-toggle");
const editBox = document.getElementById("edit-box");
const langSelect = document.getElementById("lang-select");
const analyzeBtn = document.getElementById("analyze-btn");
const addBtn = document.getElementById("add-btn");
const statusBox = document.getElementById("status-box");
const resultBox = document.getElementById("result-box");

function showStatus(msg) {
  statusBox.textContent = msg;
  statusBox.classList.remove("hidden");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function postSonoraApi(path, payload) {
  const candidates = Array.from(
    new Set([
      SONORA_API,
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://localhost:3001",
      "http://127.0.0.1:3001"
    ])
  );
  let lastErr = null;
  for (const base of candidates) {
    try {
      const res = await fetch(base + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        throw new Error("Non-JSON response");
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      return data;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("Server unreachable");
}

// Built-in client-side fallback when Sonora server isn't reachable (No API key needed!)
async function buildBuiltInAnalysis(title, artist, language) {
  let resolvedArtist = artist && artist !== "Unknown Artist" ? artist : "";
  let genre = "Contemporary Music";
  let album = "Single Release";
  let year = "";
  try {
    const q = (title + " " + resolvedArtist).trim();
    const res = await fetch("https://itunes.apple.com/search?term=" + encodeURIComponent(q) + "&limit=1");
    if (res.ok) {
      const json = await res.json();
      const item = json.results && json.results[0];
      if (item) {
        if (!resolvedArtist && item.artistName) resolvedArtist = item.artistName;
        if (item.primaryGenreName) genre = item.primaryGenreName;
        if (item.collectionName) album = item.collectionName;
        if (item.releaseDate) year = " (" + item.releaseDate.slice(0, 4) + ")";
      }
    }
  } catch {}
  if (!resolvedArtist) resolvedArtist = "Featured Artist";

  if (language === "Hindi") {
    return {
      creationType: "Human Created",
      creationSummary: '"' + title + '" मानवी कलाकारों द्वारा रचा और गाया गया गीत है (' + resolvedArtist + ')।',
      artistName: resolvedArtist,
      artistBrief: resolvedArtist + " अपनी भावनात्मक गायकी और " + genre + " शैली के लिए जाने जाते हैं। यह गीत " + album + year + " से जुड़ा है।",
      lyricsOverview: '"' + title + '" एक ' + genre + " रचना है जो गहरे जज़्बात, मधुर धुन और दिल छू लेने वाली कहानी को व्यक्त करती है।",
      keyLines: []
    };
  }
  if (language === "Punjabi") {
    return {
      creationType: "Human Created",
      creationSummary: '"' + title + '" ਮਨੁੱਖੀ ਕਲਾਕਾਰਾਂ ਵੱਲੋਂ ਲਿਖਿਆ ਅਤੇ ਗਾਇਆ ਗਿਆ ਗੀਤ ਹੈ (' + resolvedArtist + ')।',
      artistName: resolvedArtist,
      artistBrief: resolvedArtist + " ਆਪਣੀ ਦਿਲਕਸ਼ ਆਵਾਜ਼ ਅਤੇ " + genre + " ਅੰਦਾਜ਼ ਲਈ ਮਸ਼ਹੂਰ ਹਨ। ਇਹ ਗੀਤ " + album + year + " ਦਾ ਹਿੱਸਾ ਹੈ।",
      lyricsOverview: '"' + title + '" ਇੱਕ ' + genre + " ਰਚਨਾ ਹੈ ਜੋ ਸੁਰੀਲੇ ਸੰਗੀਤ ਅਤੇ ਭਾਵੁਕ ਬੋਲਾਂ ਰਾਹੀਂ ਦਿਲ ਦੀ ਗੱਲ ਬਿਆਨ ਕਰਦੀ ਹੈ।",
      keyLines: []
    };
  }
  if (language === "Marathi") {
    return {
      creationType: "Human Created",
      creationSummary: '"' + title + '" हे मानवी कलाकारांनी रचलेले आणि गायलेले गाणे आहे (' + resolvedArtist + ').',
      artistName: resolvedArtist,
      artistBrief: resolvedArtist + " त्यांच्या भावपूर्ण गायकीसाठी आणि " + genre + " शैलीसाठी ओळखले जातात. हे गाणे " + album + year + " मधील आहे.",
      lyricsOverview: '"' + title + '" ही एक ' + genre + " रचना असून ती सुंदर संगीत आणि हृदयस्पर्शी भावनांचा अनुभव देते.",
      keyLines: []
    };
  }
  return {
    creationType: "Human Created",
    creationSummary: '"' + title + '" is created and performed by human artists (' + resolvedArtist + ").",
    artistName: resolvedArtist,
    artistBrief: resolvedArtist + " is known for expressive " + genre + " releases. Featured on " + album + year + ".",
    lyricsOverview: '"' + title + '" blends ' + genre + " melodies with heartfelt storytelling and emotional atmosphere.",
    keyLines: []
  };
}

async function runAnalysis() {
  const title = (manualTitle.value || titleEl.textContent || "").trim();
  const artist = (manualArtist.value || artistEl.textContent || "").trim();
  const language = langSelect ? langSelect.value : "English";

  if (!title || title === "Detecting song..." || title === "No active audio detected") {
    showStatus("Open any song on YouTube, Spotify, or click Edit to enter a song name.");
    return;
  }

  titleEl.textContent = title;
  artistEl.textContent = artist || "Unknown Artist";
  analyzeBtn.disabled = true;
  showStatus("Analyzing song...");
  resultBox.classList.add("hidden");

  try {
    let data;
    try {
      data = await postSonoraApi("/api/analyses/analyze", {
        songId: "ext-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title,
        artist: artist || "Unknown Artist",
        language
      });
    } catch {
      data = await buildBuiltInAnalysis(title, artist, language);
    }

    statusBox.classList.add("hidden");
    const keyLinesHtml = Array.isArray(data.keyLines)
      ? data.keyLines.slice(0, 4).map((k) =>
          \`<div class="line-item"><strong>"\${escapeHtml(k.line)}"</strong><br/>\${escapeHtml(k.meaning)}</div>\`
        ).join("")
      : "";

    resultBox.innerHTML = \`
      <div class="block">
        <h4>01. \${escapeHtml(data.creationType || "Human Created")}</h4>
        <p>\${escapeHtml(data.creationSummary)}</p>
      </div>
      <div class="block">
        <h4>02. Artist (\${escapeHtml(data.artistName || data.artist)})</h4>
        <p>\${escapeHtml(data.artistBrief)}</p>
      </div>
      <div class="block">
        <h4>03. Lyrics &amp; Meaning</h4>
        <p>\${escapeHtml(data.lyricsOverview)}</p>
        \${keyLinesHtml}
      </div>
    \`;
    resultBox.classList.remove("hidden");
  } catch (err) {
    showStatus(err.message || "Could not analyze this song right now.");
  } finally {
    analyzeBtn.disabled = false;
  }
}

function applyDetectedTrack(resp, fallbackTitle) {
  const cleanFallback = String(fallbackTitle || "")
    .replace(/^\\(\\d+\\)\\s*/, "")
    .replace(/\\s*-\\s*(YouTube|Spotify|SoundCloud|YouTube Music).*$/i, "")
    .trim();
  const finalTitle = (resp && resp.title) || cleanFallback || "No active audio detected";
  const finalArtist = (resp && resp.artist) || "Ready";
  titleEl.textContent = finalTitle;
  artistEl.textContent = finalArtist;
  manualTitle.value = finalTitle === "No active audio detected" ? "" : finalTitle;
  manualArtist.value = finalArtist === "Ready" ? "" : finalArtist;
  if (manualTitle.value) {
    void runAnalysis();
  } else {
    editBox.classList.remove("hidden");
  }
}

editToggle.addEventListener("click", () => {
  editBox.classList.toggle("hidden");
});

langSelect.addEventListener("change", () => {
  void runAnalysis();
});

analyzeBtn.addEventListener("click", () => {
  editBox.classList.add("hidden");
  void runAnalysis();
});

addBtn.addEventListener("click", async () => {
  const title = (manualTitle.value || titleEl.textContent || "").trim();
  const artist = (manualArtist.value || artistEl.textContent || "").trim();
  if (!title || title === "Detecting song..." || title === "No active audio detected") {
    showStatus("Enter or open a song first.");
    return;
  }
  addBtn.disabled = true;
  addBtn.textContent = "Adding to Sonora...";
  try {
    const data = await postSonoraApi("/api/songs/import", {
      title,
      artist: artist || "Unknown Artist"
    });
    addBtn.textContent = 'Added "' + (data.title || title) + '" to Sonora!';
  } catch {
    const targetUrl =
      SONORA_API +
      "/?importTitle=" +
      encodeURIComponent(title) +
      "&importArtist=" +
      encodeURIComponent(artist || "Unknown Artist");
    if (chrome.tabs && chrome.tabs.create) {
      chrome.tabs.create({ url: targetUrl });
    } else {
      window.open(targetUrl, "_blank");
    }
    addBtn.textContent = "Opening Sonora to save track...";
  }
});

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs && tabs[0];
  if (!tab || !tab.id) return;
  chrome.tabs.sendMessage(tab.id, { type: "SONORA_GET_TRACK" }, (resp) => {
    if (!chrome.runtime.lastError && resp && resp.title) {
      applyDetectedTrack(resp, tab.title);
      return;
    }
    if (chrome.scripting && chrome.scripting.executeScript) {
      chrome.scripting.executeScript(
        {
          target: { tabId: tab.id },
          func: () => {
            let title = "";
            let artist = "";
            if (navigator.mediaSession && navigator.mediaSession.metadata) {
              title = navigator.mediaSession.metadata.title || "";
              artist = navigator.mediaSession.metadata.artist || "";
            }
            if (!title) {
              const ytTitle = document.querySelector(
                "h1.ytd-watch-metadata yt-formatted-string, #title h1 yt-formatted-string, ytd-channel-video-player-renderer h2 a, ytmusic-player-bar .title"
              );
              const ytChannel = document.querySelector(
                "#owner #channel-name a, #upload-info #channel-name a, ytd-channel-name#channel-name yt-formatted-string, #channel-header-container #text.ytd-channel-name, ytmusic-player-bar .byline a"
              );
              if (ytTitle && ytTitle.textContent) title = ytTitle.textContent.trim();
              if (ytChannel && ytChannel.textContent) artist = ytChannel.textContent.replace(/\\s*-\\s*Topic$/i, "").trim();
            }
            if (!title) {
              title = (document.title || "").replace(/^\\(\\d+\\)\\s*/, "").replace(/\\s*-\\s*(YouTube|Spotify|SoundCloud|YouTube Music).*$/i, "").trim();
            }
            return { title, artist };
          }
        },
        (results) => {
          const picked = results && results[0] && results[0].result;
          applyDetectedTrack(picked, tab.title);
        }
      );
    } else {
      applyDetectedTrack(null, tab.title);
    }
  });
});`;

  const readme = `SONORA BROWSER EXTENSION
========================
1. Unzip this folder (Right-click -> Extract All).
2. Open Chrome / Edge / Brave and go to: chrome://extensions
3. Turn ON "Developer mode" (top right).
4. Click "Load unpacked" and choose the extracted folder.
5. Pin "Sonora" next to your address bar. Open any song on YouTube, Spotify, or anywhere — click the Sonora icon to see the Song Title, 3-Part Analysis, and "+ Add to Sonora"!
`;

  zip.file("manifest.json", JSON.stringify(manifest, null, 2));
  zip.file("popup.html", popupHtml);
  zip.file("popup.css", popupCss);
  zip.file("popup.js", popupJs);
  zip.file("content.js", contentJs);
  zip.file("background.js", backgroundJs);
  zip.file("README.txt", readme);
  zip.file("icons/icon16.png", generateSolidRoundedIconPng(16));
  zip.file("icons/icon48.png", generateSolidRoundedIconPng(48));
  zip.file("icons/icon128.png", generateSolidRoundedIconPng(128));

  return zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
}

export function buildPostmanCollection(baseUrl: string) {
  const bearerHeader = { key: "Authorization", value: "Bearer {{authToken}}" };
  return {
    info: {
      name: "Sonora Music Studio & MongoDB API",
      description:
        "Complete REST API collection for Sonora (Songs, Playlists, Queue, Theme Preferences, Auth, Forgot Password, Users, and AI Music Analysis). Runs on Port 3000.",
      schema:
        "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
    },
    variable: [
      { key: "baseUrl", value: baseUrl, type: "string" },
      { key: "authToken", value: "", type: "string" },
      { key: "sampleSongId", value: "song-espresso", type: "string" },
      { key: "samplePlaylistId", value: "paste-your-created-playlist-id", type: "string" },
    ],
    item: [
      {
        name: "01. Health & MongoDB Status",
        item: [
          {
            name: "GET Health Check",
            request: {
              method: "GET",
              url: "{{baseUrl}}/api/health",
            },
          },
          {
            name: "GET Database & Connection Info",
            request: {
              method: "GET",
              url: "{{baseUrl}}/api/db/status",
            },
          },
          {
            name: "GET Admin Statistics (Admin)",
            request: {
              method: "GET",
              header: [bearerHeader],
              url: "{{baseUrl}}/api/admin/stats",
            },
          },
        ],
      },
      {
        name: "02. Auth & Forgot Password",
        item: [
          {
            name: "POST Sign Up",
            request: {
              method: "POST",
              header: [{ key: "Content-Type", value: "application/json" }],
              body: {
                mode: "raw",
                raw: JSON.stringify(
                  {
                    name: "Hiya Sharma",
                    email: "hiya@example.com",
                    password: "StrongPassword123!",
                  },
                  null,
                  2
                ),
              },
              url: "{{baseUrl}}/api/auth/signup",
            },
          },
          {
            name: "POST Login",
            event: [
              {
                listen: "test",
                script: {
                  exec: [
                    "const res = pm.response.json();",
                    "if (res.token) pm.collectionVariables.set('authToken', res.token);",
                  ],
                  type: "text/javascript",
                },
              },
            ],
            request: {
              method: "POST",
              header: [{ key: "Content-Type", value: "application/json" }],
              body: {
                mode: "raw",
                raw: JSON.stringify(
                  {
                    email: "hiya@example.com",
                    password: "StrongPassword123!",
                  },
                  null,
                  2
                ),
              },
              url: "{{baseUrl}}/api/auth/login",
            },
          },
          {
            name: "GET Current User (Bearer Token)",
            request: {
              method: "GET",
              header: [
                { key: "Authorization", value: "Bearer {{authToken}}" },
              ],
              url: "{{baseUrl}}/api/auth/me",
            },
          },
          {
            name: "GET Personalized Recommendations (Gateway)",
            request: {
              method: "GET",
              header: [bearerHeader],
              url: "{{baseUrl}}/api/recommendations?genre=pop",
            },
          },
          {
            name: "POST Forgot Password (Send Reset Link)",
            request: {
              method: "POST",
              header: [{ key: "Content-Type", value: "application/json" }],
              body: {
                mode: "raw",
                raw: JSON.stringify({ email: "hiya@example.com" }, null, 2),
              },
              url: "{{baseUrl}}/api/auth/forgot-password",
            },
          },
        ],
      },
      {
        name: "03. Songs (GET, POST, PUT, PATCH, DELETE)",
        item: [
          {
            name: "GET All Songs",
            request: { method: "GET", url: "{{baseUrl}}/api/songs" },
          },
          {
            name: "GET Single Song",
            request: {
              method: "GET",
              url: "{{baseUrl}}/api/songs/{{sampleSongId}}",
            },
          },
          {
            name: "POST Create New Song",
            request: {
              method: "POST",
              header: [{ key: "Content-Type", value: "application/json" }, bearerHeader],
              body: {
                mode: "raw",
                raw: JSON.stringify(
                  {
                    title: "Midnight Cassette",
                    artist: "Sonora Collective",
                    album: "Velvet Nights",
                    durationSec: 224,
                    genre: "Indie Pop · Lo-Fi",
                    mood: "Warm · Dreamy",
                    year: 2026,
                    bpm: 102,
                    musicalKey: "D Major",
                  },
                  null,
                  2
                ),
              },
              url: "{{baseUrl}}/api/songs",
            },
          },
          {
            name: "PUT Update Song (Full/Partial)",
            request: {
              method: "PUT",
              header: [{ key: "Content-Type", value: "application/json" }, bearerHeader],
              body: {
                mode: "raw",
                raw: JSON.stringify(
                  {
                    isLiked: true,
                    mood: "Playful · Retro · Sunny",
                  },
                  null,
                  2
                ),
              },
              url: "{{baseUrl}}/api/songs/{{sampleSongId}}",
            },
          },
          {
            name: "DELETE Song by ID (Admin)",
            request: {
              method: "DELETE",
              header: [bearerHeader],
              url: "{{baseUrl}}/api/songs/song-custom-id",
            },
          },
        ],
      },
      {
        name: "04. Playlists (GET, POST, PUT, DELETE)",
        item: [
          {
            name: "GET My Playlists (Bearer Token)",
            request: { method: "GET", header: [bearerHeader], url: "{{baseUrl}}/api/playlists" },
          },
          {
            name: "POST Create Playlist",
            request: {
              method: "POST",
              header: [{ key: "Content-Type", value: "application/json" }, bearerHeader],
              body: {
                mode: "raw",
                raw: JSON.stringify(
                  {
                    name: "late night coding",
                    subtitle: "Ambient synth & acoustic warmth",
                    tags: ["Lo-fi", "Focus"],
                    songIds: ["song-espresso", "song-cardigan"],
                  },
                  null,
                  2
                ),
              },
              url: "{{baseUrl}}/api/playlists",
            },
          },
          {
            name: "PUT Update Playlist",
            request: {
              method: "PUT",
              header: [{ key: "Content-Type", value: "application/json" }, bearerHeader],
              body: {
                mode: "raw",
                raw: JSON.stringify(
                  {
                    name: "Road Trip Classics",
                    isLiked: true,
                  },
                  null,
                  2
                ),
              },
              url: "{{baseUrl}}/api/playlists/{{samplePlaylistId}}",
            },
          },
          {
            name: "POST Add Song to Playlist",
            request: {
              method: "POST",
              header: [{ key: "Content-Type", value: "application/json" }, bearerHeader],
              body: {
                mode: "raw",
                raw: JSON.stringify({ songId: "song-apna-bana-le" }, null, 2),
              },
              url: "{{baseUrl}}/api/playlists/{{samplePlaylistId}}/songs",
            },
          },
          {
            name: "DELETE My Playlist",
            request: {
              method: "DELETE",
              header: [bearerHeader],
              url: "{{baseUrl}}/api/playlists/{{samplePlaylistId}}",
            },
          },
        ],
      },
      {
        name: "05. Queue, Theme & AI Music Analysis",
        item: [
          {
            name: "GET Theme Preferences",
            request: { method: "GET", url: "{{baseUrl}}/api/preferences" },
          },
          {
            name: "PUT Update Theme / Color Picker",
            request: {
              method: "PUT",
              header: [{ key: "Content-Type", value: "application/json" }, bearerHeader],
              body: {
                mode: "raw",
                raw: JSON.stringify(
                  {
                    themeMode: "dark",
                    presetId: "midnight-velvet",
                    accentColor: "#E08D9D",
                    surfaceTint: "#1C1417",
                  },
                  null,
                  2
                ),
              },
              url: "{{baseUrl}}/api/preferences",
            },
          },
          {
            name: "POST Run Gemini AI Music Analysis",
            request: {
              method: "POST",
              header: [{ key: "Content-Type", value: "application/json" }, bearerHeader],
              body: {
                mode: "raw",
                raw: JSON.stringify(
                  {
                    songId: "song-apna-bana-le",
                    title: "Apna Bana Le",
                    artist: "Arijit Singh & Sachin-Jigar",
                  },
                  null,
                  2
                ),
              },
              url: "{{baseUrl}}/api/analyses/analyze",
            },
          },
        ],
      },
    ],
  };
}
