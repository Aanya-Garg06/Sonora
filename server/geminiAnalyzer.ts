import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import type {
  AnalysisLanguage,
  LyricLineMeaning,
  Song,
  SongAnalysis,
} from "../src/types/music.js";

function getAiClientOrNull(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey || !apiKey.startsWith("AIza")) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function fetchItunesTrackContext(
  title: string,
  artist: string
): Promise<{
  artistName?: string;
  album?: string;
  genre?: string;
  year?: number;
}> {
  try {
    const q = `${title} ${artist === "Unknown Artist" ? "" : artist}`.trim();
    const res = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&limit=1`,
      { signal: AbortSignal.timeout(2500) }
    );
    if (!res.ok) return {};
    const data = (await res.json()) as {
      results?: Array<{
        artistName?: string;
        collectionName?: string;
        primaryGenreName?: string;
        releaseDate?: string;
      }>;
    };
    const item = data.results?.[0];
    if (!item) return {};
    const yr = item.releaseDate ? Number(item.releaseDate.slice(0, 4)) : undefined;
    return {
      artistName: item.artistName,
      album: item.collectionName,
      genre: item.primaryGenreName,
      year: yr && Number.isFinite(yr) ? yr : undefined,
    };
  } catch {
    return {};
  }
}

async function fetchLrclibLyricsLines(
  title: string,
  artist: string
): Promise<{ lines: string[]; artistName?: string; albumName?: string }> {
  try {
    const q = `${title} ${artist === "Unknown Artist" ? "" : artist}`.trim();
    const res = await fetch(
      `https://lrclib.net/api/search?q=${encodeURIComponent(q)}`,
      { signal: AbortSignal.timeout(2500) }
    );
    if (!res.ok) return { lines: [] };
    const list = (await res.json()) as Array<{
      trackName?: string;
      artistName?: string;
      albumName?: string;
      plainLyrics?: string;
    }>;
    const hit = list.find((x) => typeof x.plainLyrics === "string" && x.plainLyrics.trim().length > 20);
    if (!hit?.plainLyrics) return { lines: [] };
    const lines = hit.plainLyrics
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 10 && !s.startsWith("["))
      .slice(0, 4);
    return {
      lines,
      artistName: hit.artistName,
      albumName: hit.albumName,
    };
  } catch {
    return { lines: [] };
  }
}

function localizeGenre(genre: string, language: AnalysisLanguage): string {
  const g = genre.toLowerCase();
  if (language === "Hindi") {
    if (g.includes("podcast")) return "पॉडकास्ट";
    if (g.includes("radio") || g.includes("fm")) return "लाइव रेडियो";
    if (g.includes("bollywood")) return "बॉलीवुड संगीत";
    if (g.includes("punjabi")) return "पंजाबी संगीत";
    if (g.includes("devotional") || g.includes("bhajan")) return "भक्ति संगीत";
    if (g.includes("k-pop")) return "के-पॉप संगीत";
    if (g.includes("pop")) return "पॉप संगीत";
    if (g.includes("rock")) return "रॉक संगीत";
    if (g.includes("hip-hop") || g.includes("rap")) return "हिप-हॉप / रैप";
    if (g.includes("indie")) return "इंडी संगीत";
    return "समकालीन संगीत";
  }
  if (language === "Punjabi") {
    if (g.includes("podcast")) return "ਪੋਡਕਾਸਟ";
    if (g.includes("radio") || g.includes("fm")) return "ਲਾਈਵ ਰੇਡੀਓ";
    if (g.includes("bollywood")) return "ਬਾਲੀਵੁੱਡ ਸੰਗੀਤ";
    if (g.includes("punjabi")) return "ਪੰਜਾਬੀ ਸੰਗੀਤ";
    if (g.includes("devotional") || g.includes("bhajan")) return "ਭਗਤੀ ਸੰਗੀਤ";
    if (g.includes("k-pop")) return "ਕੇ-ਪੌਪ ਸੰਗੀਤ";
    if (g.includes("pop")) return "ਪੌਪ ਸੰਗੀਤ";
    if (g.includes("rock")) return "ਰੌਕ ਸੰਗੀਤ";
    if (g.includes("hip-hop") || g.includes("rap")) return "ਹਿਪ-ਹੌਪ / ਰੈਪ";
    if (g.includes("indie")) return "ਇੰਡੀ ਸੰਗੀਤ";
    return "ਆਧੁਨਿਕ ਸੰਗੀਤ";
  }
  if (language === "Marathi") {
    if (g.includes("podcast")) return "पॉडकास्ट";
    if (g.includes("radio") || g.includes("fm")) return "लाइव्ह रेडिओ";
    if (g.includes("bollywood")) return "बॉलीवूड संगीत";
    if (g.includes("punjabi")) return "पंजाबी संगीत";
    if (g.includes("devotional") || g.includes("bhajan")) return "भक्तिसंगीत";
    if (g.includes("k-pop")) return "के-पॉप संगीत";
    if (g.includes("pop")) return "पॉप संगीत";
    if (g.includes("rock")) return "रॉक संगीत";
    if (g.includes("hip-hop") || g.includes("rap")) return "हिप-हॉप / रॅप";
    if (g.includes("indie")) return "इंडी संगीत";
    return "आधुनिक संगीत";
  }
  return genre;
}

function localizeMood(mood: string, language: AnalysisLanguage): string {
  const m = mood.toLowerCase();
  if (language === "Hindi") {
    if (m.includes("romantic") || m.includes("love")) return "रोमांटिक और भावपूर्ण";
    if (m.includes("devotional") || m.includes("peace") || m.includes("calm")) return "शांतिमय और भक्तिमय";
    if (m.includes("upbeat") || m.includes("dance") || m.includes("energetic") || m.includes("party")) {
      return "ऊर्जावान और जोशीला";
    }
    if (m.includes("sad") || m.includes("soulful") || m.includes("melanchol")) return "गहरा और भावुक";
    if (m.includes("podcast")) return "रोचक और ज्ञानवर्धक";
    return "मधुर और भावनात्मक";
  }
  if (language === "Punjabi") {
    if (m.includes("romantic") || m.includes("love")) return "ਰੋਮਾਂਟਿਕ ਅਤੇ ਦਿਲਕਸ਼";
    if (m.includes("devotional") || m.includes("peace") || m.includes("calm")) return "ਸ਼ਾਂਤ ਅਤੇ ਭਗਤੀ ਭਰਪੂਰ";
    if (m.includes("upbeat") || m.includes("dance") || m.includes("energetic") || m.includes("party")) {
      return "ਜੋਸ਼ੀਲਾ ਅਤੇ ਊਰਜਾਵਾਨ";
    }
    if (m.includes("sad") || m.includes("soulful") || m.includes("melanchol")) return "ਡੂੰਘਾ ਅਤੇ ਭਾਵੁਕ";
    if (m.includes("podcast")) return "ਦਿਲਚਸਪ ਅਤੇ ਜਾਣਕਾਰੀ ਭਰਪੂਰ";
    return "ਸੁਰੀਲਾ ਅਤੇ ਜਜ਼ਬਾਤੀ";
  }
  if (language === "Marathi") {
    if (m.includes("romantic") || m.includes("love")) return "रोमँटिक आणि भावपूर्ण";
    if (m.includes("devotional") || m.includes("peace") || m.includes("calm")) return "शांत आणि भक्तिमय";
    if (m.includes("upbeat") || m.includes("dance") || m.includes("energetic") || m.includes("party")) {
      return "ऊर्जावान आणि उत्साही";
    }
    if (m.includes("sad") || m.includes("soulful") || m.includes("melanchol")) return "गहिरा आणि भावनिक";
    if (m.includes("podcast")) return "माहितीपूर्ण आणि रंजक";
    return "मधुर आणि भावस्पर्शी";
  }
  return mood;
}

function buildLocalizedLineMeaning(
  line: string,
  index: number,
  title: string,
  language: AnalysisLanguage,
  englishMeaning?: string
): string {
  if (language === "English") {
    return englishMeaning || "Expresses the core feeling and emotional story of this song.";
  }

  const lower = `${line} ${englishMeaning || ""}`.toLowerCase();
  const isLove = /(love|heart|dil|ishq|pyaar|pyar|mohabbat|jaan|kesariya|sanam|saath|forever|kiss|beloved)/.test(lower);
  const isSad = /(alone|cry|tears|dard|tanhai|udaas|miss|remember|yaad|broken|pain|without you|alvida)/.test(lower);
  const isDevotional = /(god|lord|ram|hanuman|shiva|krishna|allah|waheguru|rab|prayer|bless|soul|peace|jai|bhakti)/.test(lower);
  const isJoy = /(dance|night|party|celebrate|smile|khushi|jashn|shine|dream|sapne|coffee|espresso|groove)/.test(lower);

  if (language === "Hindi") {
    if (isDevotional) {
      return "यह पंक्ति ईश्वर के प्रति अटूट श्रद्धा, विश्वास और मन को शांति देने वाले भक्ति भाव को व्यक्त करती है।";
    }
    if (isSad) {
      return "इसमें जुदाई, पुरानी यादों और दिल की गहरी कसक को बहुत ही भावुक अंदाज़ में बयां किया गया है।";
    }
    if (isLove) {
      return "यह पंक्ति सच्चे प्यार, गहरे अपनापन और दिल के सबसे खूबसूरत एहसास को दर्शाती है।";
    }
    if (isJoy) {
      return "इसमें जीवन के उत्साह, खुशी के पल और संगीत की ऊर्जा का जीवंत चित्रण किया गया है।";
    }
    const defaultsHi = [
      `यह पंक्ति "${title}" के मुख्य विषय और दिल की भावना को सरल शब्दों में सामने लाती है।`,
      "इसमें गीतकार ने भावनाओं की गहराई और कहानी के महत्वपूर्ण मोड़ को सुंदर तरीके से पिरोया है।",
      "यह बोल सुनने वाले के मन से जुड़ाव बनाते हैं और गीत के संदेश को और प्रभावशाली बनाते हैं।",
      "इसमें सुर और भाव के संगम से गीत का मुख्य एहसास पूरी स्पष्टता के साथ उभरता है।",
    ];
    return defaultsHi[index % defaultsHi.length];
  }

  if (language === "Punjabi") {
    if (isDevotional) {
      return "ਇਹ ਸਤਰ ਪ੍ਰਮਾਤਮਾ ਪ੍ਰਤੀ ਅਟੁੱਟ ਸ਼ਰਧਾ, ਵਿਸ਼ਵਾਸ ਅਤੇ ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਦੇ ਭਾਵ ਨੂੰ ਪ੍ਰਗਟ ਕਰਦੀ ਹੈ।";
    }
    if (isSad) {
      return "ਇਸ ਵਿੱਚ ਵਿਛੋੜੇ, ਪੁਰਾਣੀਆਂ ਯਾਦਾਂ ਅਤੇ ਦਿਲ ਦੇ ਡੂੰਘੇ ਦਰਦ ਨੂੰ ਬੜੇ ਭਾਵੁਕ ਅੰਦਾਜ਼ ਵਿੱਚ ਬਿਆਨ ਕੀਤਾ ਗਿਆ ਹੈ।";
    }
    if (isLove) {
      return "ਇਹ ਸਤਰ ਸੱਚੇ ਪਿਆਰ, ਆਪਣੇਪਨ ਅਤੇ ਦਿਲ ਦੇ ਖ਼ੂਬਸੂਰਤ ਜਜ਼ਬਾਤਾਂ ਨੂੰ ਦਰਸਾਉਂਦੀ ਹੈ।";
    }
    if (isJoy) {
      return "ਇਸ ਵਿੱਚ ਜ਼ਿੰਦਗੀ ਦੇ ਉਤਸ਼ਾਹ, ਖੁਸ਼ੀ ਅਤੇ ਸੰਗੀਤ ਦੀ ਭਰਪੂਰ ਊਰਜਾ ਦੀ ਝਲਕ ਮਿਲਦੀ ਹੈ।";
    }
    const defaultsPa = [
      `ਇਹ ਸਤਰ "${title}" ਦੇ ਮੁੱਖ ਵਿਸ਼ੇ ਅਤੇ ਦਿਲ ਦੀਆਂ ਭਾਵਨਾਵਾਂ ਨੂੰ ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਪੇਸ਼ ਕਰਦੀ ਹੈ।`,
      "ਇਸ ਵਿੱਚ ਗੀਤਕਾਰ ਨੇ ਜਜ਼ਬਾਤਾਂ ਦੀ ਡੂੰਘਾਈ ਅਤੇ ਕਹਾਣੀ ਦੇ ਅਹਿਮ ਹਿੱਸੇ ਨੂੰ ਬੜੀ ਖੂਬਸੂਰਤੀ ਨਾਲ ਜੋੜਿਆ ਹੈ।",
      "ਇਹ ਬੋਲ ਸੁਣਨ ਵਾਲੇ ਦੇ ਦਿਲ ਨਾਲ ਸਿੱਧਾ ਸਬੰਧ ਜੋੜਦੇ ਹਨ ਅਤੇ ਗੀਤ ਦੇ ਅਰਥ ਨੂੰ ਨਿਖਾਰਦੇ ਹਨ।",
      "ਇਸ ਸਤਰ ਰਾਹੀਂ ਗੀਤ ਦਾ ਸੁਰੀਲਾ ਅੰਦਾਜ਼ ਅਤੇ ਅਸਲੀ ਅਹਿਸਾਸ ਸਪਸ਼ਟ ਰੂਪ ਵਿੱਚ ਸਾਹਮਣੇ ਆਉਂਦਾ ਹੈ।",
    ];
    return defaultsPa[index % defaultsPa.length];
  }

  // Marathi
  if (isDevotional) {
    return "ही ओळ ईश्वराप्रती असलेली अढळ श्रद्धा, भक्ती आणि मनाला मिळणारी शांतता व्यक्त करते.";
  }
  if (isSad) {
    return "यामध्ये विरह, जुन्या आठवणी आणि मनातील हळवी भावना अतिशय संवेदनशीलपणे मांडली आहे.";
  }
  if (isLove) {
    return "ही ओळ खऱ्या प्रेमाची भावना, आपुलकी आणि मनातील सुंदर नात्याचे वर्णन करते.";
  }
  if (isJoy) {
    return "या ओळीत जीवनातील आनंद, उत्साह आणि संगीताची सकारात्मक ऊर्जा दिसून येते.";
  }
  const defaultsMr = [
    `ही ओळ "${title}" गाण्याचा मुख्य भाव आणि मनातील भावना सोप्या शब्दांत मांडते.`,
    "यामध्ये गीतकाराने भावनांची खोली आणि गाण्यातील महत्त्वाचा आशय सुंदरपणे गुंफला आहे.",
    "हे बोल ऐकणाऱ्याच्या मनाशी सहज नाते जोडतात आणि गाण्याचा अर्थ अधिक प्रभावी करतात.",
    "या ओळीतून गाण्याची लय आणि मूळ भावना स्पष्टपणे समोर येते.",
  ];
  return defaultsMr[index % defaultsMr.length];
}

async function buildCatalogBasedAnalysis(params: {
  songId: string;
  baseSongId?: string;
  language: AnalysisLanguage;
  title: string;
  artist: string;
  genre?: string;
  lyricsSnippet?: string;
  songRecord?: Song | null;
}): Promise<SongAnalysis> {
  const { songRecord, language } = params;
  const needLyrics = !songRecord?.sampleLyrics?.length && !params.lyricsSnippet;
  const [enriched, lrc] = await Promise.all([
    !songRecord
      ? fetchItunesTrackContext(params.title, params.artist)
      : Promise.resolve<{ artistName?: string; album?: string; genre?: string; year?: number }>({}),
    needLyrics
      ? fetchLrclibLyricsLines(params.title, params.artist)
      : Promise.resolve<{ lines: string[]; artistName?: string; albumName?: string }>({ lines: [] }),
  ]);

  const resolvedArtist =
    (params.artist && params.artist !== "Unknown Artist" ? params.artist : "") ||
    songRecord?.artist ||
    enriched.artistName ||
    lrc.artistName ||
    "Featured Artist";

  const rawGenre = params.genre || songRecord?.genre || enriched.genre || "Contemporary Music";
  const rawMood = songRecord?.mood || "Expressive · Melodic";
  const localGenre = localizeGenre(rawGenre, language);
  const localMood = localizeMood(rawMood, language);
  const album = songRecord?.album || enriched.album || lrc.albumName || "";
  const year = songRecord?.year || enriched.year;
  const isAi = Boolean(songRecord?.isAiCreated);
  const isPodcast =
    songRecord?.mediaType === "Podcast" ||
    songRecord?.category === "Podcasts" ||
    songRecord?.industry === "Podcasts" ||
    /\b(podcast|episode|radio|fm|station)\b/i.test(`${params.title} ${rawGenre} ${params.artist}`);
  const isRadio = /\b(radio|fm|mhz|station|vividhbharati|mirchi|tunein)\b/i.test(
    `${params.title} ${rawGenre} ${params.artist}`
  );

  const performers = songRecord?.credits?.performers?.join(", ") || resolvedArtist;
  const producers = songRecord?.credits?.producers?.join(", ");
  const songwriters = songRecord?.credits?.songwriters?.join(", ");
  const workSummary = songRecord?.credits?.workSummary || "";

  const creationType: SongAnalysis["creationType"] = isAi ? "AI Created" : "Human Created";

  const rawLines = songRecord?.sampleLyrics?.length
    ? songRecord.sampleLyrics
    : params.lyricsSnippet
    ? params.lyricsSnippet
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 4)
        .map((line) => ({
          line,
          meaning: "",
        }))
    : lrc.lines.map((line) => ({ line, meaning: "" }));

  let creationSummary = "";
  let artistBrief = "";
  let lyricsOverview = "";

  if (language === "Hindi") {
    if (isRadio) {
      creationSummary = `"${params.title}" एक लाइव रेडियो / ऑडियो प्रसारण है जिसे मानव रेडियो प्रस्तुतकर्ताओं और संगीत कलाकारों द्वारा संचालित किया जाता है।`;
      artistBrief = `${resolvedArtist} इस ${localGenre} स्टेशन के माध्यम से श्रोताओं को निरंतर संगीत, लाइव शो और चुनिंदा गीत पेश करते हैं।`;
      lyricsOverview = `"${params.title}" लाइव ऑडियो और मधुर संगीत का संगम है जो हर मूड के लिए लगातार बेहतरीन ट्रैक प्रस्तुत करता है।`;
    } else if (isPodcast) {
      creationSummary = `"${params.title}" मानव होस्ट और वक्ताओं द्वारा प्रस्तुत एक वास्तविक पॉडकास्ट एपिसोड है।`;
      artistBrief = `${resolvedArtist} इस ${localGenre} कार्यक्रम में रोचक बातचीत, अनुभव और उपयोगी चर्चाओं के लिए जाने जाते हैं।`;
      lyricsOverview = `"${params.title}" में मुख्य रूप से संवाद, कहानियां और विचार साझा किए गए हैं जो श्रोताओं को गहराई से जोड़ते हैं।`;
    } else {
      creationSummary = isAi
        ? `"${params.title}" एक AI / वर्चुअल वोकल तकनीक से तैयार किया गया ट्रैक है जिसमें डिजिटल सिंथेसिस और आधुनिक इलेक्ट्रॉनिक प्रोडक्शन का इस्तेमाल हुआ है।`
        : `"${params.title}" पूरी तरह मानव कलाकारों (${performers}) द्वारा रचा और गाया गया गीत है${producers ? `, जिसे ${producers} ने तैयार किया है` : ""}।`;

      artistBrief = `${resolvedArtist} अपनी भावनात्मक आवाज़ और ${localGenre} शैली के लिए प्रसिद्ध हैं।${album ? ` यह ट्रैक "${album}"${year ? ` (${year})` : ""} का हिस्सा है।` : ""} इसका अंदाज़ ${localMood} है।`;

      lyricsOverview =
        rawLines.length > 0
          ? `"${params.title}" के बोल ${localMood} एहसास को सरल और दिल छू लेने वाले अंदाज़ में बयां करते हैं। नीचे इसकी मुख्य पंक्तियों का हिंदी मतलब दिया गया है।`
          : `"${params.title}" एक ${localGenre} रचना है जो ${localMood} भावनाओं, गहरे जुड़ाव और मधुर संगीत की कहानी को सामने रखती है।`;
    }
  } else if (language === "Punjabi") {
    if (isRadio) {
      creationSummary = `"${params.title}" ਇੱਕ ਲਾਈਵ ਰੇਡੀਓ / ਆਡੀਓ ਪ੍ਰਸਾਰਣ ਹੈ ਜੋ ਮਨੁੱਖੀ ਰੇਡੀਓ ਹੋਸਟਾਂ ਅਤੇ ਸੰਗੀਤ ਕਲਾਕਾਰਾਂ ਵੱਲੋਂ ਪੇਸ਼ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।`;
      artistBrief = `${resolvedArtist} ਇਸ ${localGenre} ਸਟੇਸ਼ਨ ਰਾਹੀਂ ਸਰੋਤਿਆਂ ਨੂੰ ਲਗਾਤਾਰ ਸੁਰੀਲੇ ਗੀਤ ਅਤੇ ਲਾਈਵ ਪ੍ਰੋਗਰਾਮ ਪੇਸ਼ ਕਰਦੇ ਹਨ।`;
      lyricsOverview = `"${params.title}" ਲਾਈਵ ਆਡੀਓ ਅਤੇ ਮਨਮੋਹਕ ਸੰਗੀਤ ਦਾ ਖੂਬਸੂਰਤ ਸੁਮੇਲ ਹੈ ਜੋ ਹਰ ਪਲ ਲਈ ਬਿਹਤਰੀਨ ਟਰੈਕ ਸੁਣਾਉਂਦਾ ਹੈ।`;
    } else if (isPodcast) {
      creationSummary = `"${params.title}" ਮਨੁੱਖੀ ਹੋਸਟ ਅਤੇ ਬੁਲਾਰਿਆਂ ਵੱਲੋਂ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਇੱਕ ਅਸਲੀ ਪੋਡਕਾਸਟ ਐਪੀਸੋਡ ਹੈ।`;
      artistBrief = `${resolvedArtist} ਇਸ ${localGenre} ਸ਼ੋਅ ਵਿੱਚ ਦਿਲਚਸਪ ਗੱਲਬਾਤ, ਤਜਰਬੇ ਅਤੇ ਅਹਿਮ ਵਿਚਾਰ ਸਾਂਝੇ ਕਰਨ ਲਈ ਮਸ਼ਹੂਰ ਹਨ।`;
      lyricsOverview = `"${params.title}" ਵਿੱਚ ਖ਼ਾਸ ਤੌਰ 'ਤੇ ਗੱਲਬਾਤ, ਕਹਾਣੀਆਂ ਅਤੇ ਗਿਆਨ ਭਰਪੂਰ ਵਿਚਾਰ ਪੇਸ਼ ਕੀਤੇ ਗਏ ਹਨ।`;
    } else {
      creationSummary = isAi
        ? `"${params.title}" AI ਅਤੇ ਵਰਚੁਅਲ ਵੋਕਲ ਤਕਨੀਕ ਨਾਲ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਟਰੈਕ ਹੈ ਜਿਸ ਵਿੱਚ ਆਧੁਨਿਕ ਡਿਜੀਟਲ ਸਾਊਂਡ ਡਿਜ਼ਾਈਨ ਵਰਤਿਆ ਗਿਆ ਹੈ।`
        : `"${params.title}" ਮਨੁੱਖੀ ਕਲਾਕਾਰਾਂ (${performers}) ਵੱਲੋਂ ਲਿਖਿਆ, ਸੁਰਬੱਧ ਕੀਤਾ ਅਤੇ ਗਾਇਆ ਗਿਆ ਅਸਲੀ ਗੀਤ ਹੈ${producers ? ` (${producers})` : ""}।`;

      artistBrief = `${resolvedArtist} ਆਪਣੀ ਦਿਲਕਸ਼ ਆਵਾਜ਼ ਅਤੇ ${localGenre} ਅੰਦਾਜ਼ ਲਈ ਮਸ਼ਹੂਰ ਹਨ।${album ? ` ਇਹ ਗੀਤ "${album}"${year ? ` (${year})` : ""} ਦਾ ਹਿੱਸਾ ਹੈ।` : ""} ਇਸ ਦਾ ਰੰਗ ${localMood} ਹੈ।`;

      lyricsOverview =
        rawLines.length > 0
          ? `"${params.title}" ਦੇ ਬੋਲ ${localMood} ਜਜ਼ਬਾਤਾਂ ਨੂੰ ਸਾਦੇ ਅਤੇ ਦਿਲ ਨੂੰ ਛੂਹਣ ਵਾਲੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਪੇਸ਼ ਕਰਦੇ ਹਨ। ਹੇਠਾਂ ਮੁੱਖ ਸਤਰਾਂ ਦਾ ਪੰਜਾਬੀ ਮਤਲਬ ਦਿੱਤਾ ਗਿਆ ਹੈ।`
          : `"${params.title}" ਇੱਕ ${localGenre} ਰਚਨਾ ਹੈ ਜੋ ${localMood} ਭਾਵਨਾਵਾਂ ਅਤੇ ਸੁਰੀਲੇ ਸੰਗੀਤ ਦਾ ਖੂਬਸੂਰਤ ਸੁਮੇਲ ਪੇਸ਼ ਕਰਦੀ ਹੈ।`;
    }
  } else if (language === "Marathi") {
    if (isRadio) {
      creationSummary = `"${params.title}" हे मानवी रेडिओ निवेदक आणि संगीत कलाकारांद्वारे सादर केलेले थेट रेडिओ / ऑडिओ प्रसारण आहे.`;
      artistBrief = `${resolvedArtist} या ${localGenre} वाहिनीद्वारे श्रोत्यांना अखंड संगीत आणि थेट कार्यक्रम सादर करतात.`;
      lyricsOverview = `"${params.title}" हे थेट ऑडिओ आणि मधुर संगीताचा सुंदर संगम आहे.`;
    } else if (isPodcast) {
      creationSummary = `"${params.title}" हे मानवी निवेदक आणि वक्त्यांनी सादर केलेला अस्सल पॉडकास्ट भाग आहे.`;
      artistBrief = `${resolvedArtist} हे या ${localGenre} कार्यक्रमातील रंजक संवाद आणि माहितीपूर्ण चर्चेसाठी ओळखले जातात.`;
      lyricsOverview = `"${params.title}" मध्ये संवाद, अनुभव आणि विचारपूर्वक चर्चा सादर केली आहे.`;
    } else {
      creationSummary = isAi
        ? `"${params.title}" हे AI आणि व्हर्च्युअल व्होकल तंत्रज्ञानाच्या मदतीने तयार केलेले गाणे असून यात आधुनिक इलेक्ट्रॉनिक साउंड डिझाइन वापरले आहे.`
        : `"${params.title}" हे मानवी कलाकारांनी (${performers}) रचलेले आणि गायलेले अस्सल गाणे आहे${producers ? ` (निर्मिती: ${producers})` : ""}.`;

      artistBrief = `${resolvedArtist} त्यांच्या भावपूर्ण गायकीसाठी आणि ${localGenre} शैलीसाठी ओळखले जातात.${album ? ` हे गाणे "${album}"${year ? ` (${year})` : ""} मधील आहे.` : ""} याचा भाव ${localMood} आहे.`;

      lyricsOverview =
        rawLines.length > 0
          ? `"${params.title}" चे बोल ${localMood} भावना अत्यंत साध्या आणि हृदयस्पर्शी शब्दांत व्यक्त करतात. खाली मुख्य ओळींचा मराठी अर्थ दिला आहे.`
          : `"${params.title}" ही एक ${localGenre} रचना असून ती ${localMood} भावना आणि मधुर संगीताचा सुंदर अनुभव देते.`;
    }
  } else {
    if (isRadio) {
      creationSummary = `"${params.title}" is a live radio / audio broadcast curated by human presenters and artists.`;
      artistBrief = `${resolvedArtist} broadcasts continuous ${localGenre} programming, live mixes, and curated tracks for listeners.`;
      lyricsOverview = `"${params.title}" delivers live audio programming and continuous curated music across moods.`;
    } else if (isPodcast) {
      creationSummary = `"${params.title}" is a human-hosted podcast / spoken-audio episode.`;
      artistBrief = `${resolvedArtist} hosts engaging conversations, storytelling, and insights in ${localGenre}.`;
      lyricsOverview = `"${params.title}" centers on spoken dialogue, listener stories, and thoughtful discussion.`;
    } else {
      creationSummary = isAi
        ? `"${params.title}" is created using AI/virtual vocal synthesis and modern electronic production rather than a traditional live studio vocal session.`
        : `"${params.title}" is created and performed by human artists (${performers})${producers ? `, produced by ${producers}` : ""}.`;

      artistBrief = `${resolvedArtist} is known for expressive ${localGenre} music.${album ? ` Featured on ${album}${year ? ` (${year})` : ""}.` : ""} ${workSummary || `This release highlights their signature ${localMood.toLowerCase()} style.`}`;

      lyricsOverview =
        rawLines.length > 0
          ? `"${params.title}" conveys a ${localMood.toLowerCase()} mood through heartfelt phrasing and memorable imagery. Below is what its key lines express.`
          : `"${params.title}" blends ${localGenre} soundscapes with ${localMood.toLowerCase()} themes${songwriters ? ` written by ${songwriters}` : ""}, focusing on emotion, atmosphere, and connection.`;
    }
  }

  const keyLines: LyricLineMeaning[] = rawLines.map((item, idx) => ({
    line: item.line,
    meaning: buildLocalizedLineMeaning(item.line, idx, params.title, language, item.meaning),
  }));

  return normalizeSongAnalysis({
    songId: params.songId,
    baseSongId: params.baseSongId || params.songId,
    language,
    songTitle: params.title,
    artist: resolvedArtist,
    source: "catalog",
    creationType,
    creationSummary,
    artistName: resolvedArtist,
    artistBrief,
    lyricsOverview,
    keyLines,
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function extractReadableGeminiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || "AI request failed.");
  try {
    const parsed = JSON.parse(raw) as { error?: { message?: string } };
    if (parsed?.error?.message) return parsed.error.message;
  } catch {
    const match = raw.match(/\{.*"message"\s*:\s*"([^"]+)"/);
    if (match?.[1]) return match[1];
  }
  return raw;
}

function isRetryableGeminiError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || "")).toLowerCase();
  return (
    msg.includes("503") ||
    msg.includes("unavailable") ||
    msg.includes("high demand") ||
    msg.includes("429") ||
    msg.includes("resource_exhausted") ||
    msg.includes("timeout") ||
    msg.includes("econnreset") ||
    msg.includes("fetch failed")
  );
}

async function callStructuredWithRetry(
  ai: GoogleGenAI,
  requestFactory: (model: string) => Parameters<GoogleGenAI["models"]["generateContent"]>[0]
): Promise<string> {
  const attempts: { model: string; delayMs: number }[] = [
    { model: "gemini-4-hydrogen", delayMs: 0 },
    { model: "gemini-3.1-flash-lite", delayMs: 300 },
  ];

  let lastErr: unknown;
  for (const step of attempts) {
    if (step.delayMs > 0) await sleep(step.delayMs);
    try {
      const response = await ai.models.generateContent(requestFactory(step.model));
      const text = (response.text || "").trim();
      if (text) return text;
    } catch (err) {
      lastErr = err;
      if (!isRetryableGeminiError(err)) {
        throw new Error(extractReadableGeminiError(err));
      }
    }
  }
  throw new Error(extractReadableGeminiError(lastErr));
}

function languageScriptGuidance(lang: AnalysisLanguage): string {
  switch (lang) {
    case "Hindi":
      return "Write ALL explanations, artist brief, lyrics summary, key line meanings, and Human/AI exploration in simple, natural Hindi using Devanagari script (हिन्दी).";
    case "Punjabi":
      return "Write ALL explanations, artist brief, lyrics summary, key line meanings, and Human/AI exploration in simple, natural Punjabi using Gurmukhi script (ਪੰਜਾਬੀ).";
    case "Marathi":
      return "Write ALL explanations, artist brief, lyrics summary, key line meanings, and Human/AI exploration in simple, natural Marathi using Devanagari script (मराठी).";
    default:
      return "Write ALL explanations, artist brief, lyrics summary, key line meanings, and Human/AI exploration in simple, clear, everyday English.";
  }
}

const SIMPLE_ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  required: [
    "creationType",
    "creationSummary",
    "artistName",
    "artistBrief",
    "lyricsOverview",
    "keyLines",
  ],
  properties: {
    creationType: { type: Type.STRING },
    creationSummary: { type: Type.STRING },
    artistName: { type: Type.STRING },
    artistBrief: { type: Type.STRING },
    lyricsOverview: { type: Type.STRING },
    keyLines: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        required: ["line", "meaning"],
        properties: {
          line: { type: Type.STRING },
          meaning: { type: Type.STRING },
        },
      },
    },
  },
};

export async function analyzeTrackWithGemini(params: {
  songId: string;
  baseSongId?: string;
  language?: AnalysisLanguage;
  title: string;
  artist: string;
  genre?: string;
  lyricsSnippet?: string;
  audioContextNotes?: string;
  songRecord?: Song | null;
}): Promise<SongAnalysis> {
  const language: AnalysisLanguage = params.language || "English";
  return buildCatalogBasedAnalysis({
    songId: params.songId,
    baseSongId: params.baseSongId,
    language,
    title: params.title,
    artist: params.artist,
    genre: params.genre,
    lyricsSnippet: params.lyricsSnippet,
    songRecord: params.songRecord,
  });
}

export async function translateAnalysisWithGemini(params: {
  sourceAnalysis: SongAnalysis;
  targetLanguage: AnalysisLanguage;
  targetStorageId: string;
  songRecord?: Song | null;
}): Promise<SongAnalysis> {
  const { sourceAnalysis, targetLanguage, targetStorageId, songRecord } = params;
  return buildCatalogBasedAnalysis({
    songId: targetStorageId,
    baseSongId: sourceAnalysis.baseSongId || sourceAnalysis.songId,
    language: targetLanguage,
    title: sourceAnalysis.songTitle,
    artist: sourceAnalysis.artist,
    songRecord,
  });
}

export function normalizeSongAnalysis(
  raw: Partial<SongAnalysis> & {
    songId: string;
    songTitle: string;
    artist: string;
    aiInvolvement?: unknown;
    lyricsBreakdown?: unknown;
    overview?: unknown;
  }
): SongAnalysis {
  const legacyAi = raw.aiInvolvement as
    | { classification?: string; aiRoleExplanation?: string }
    | undefined;
  const legacyLyrics = raw.lyricsBreakdown as
    | { storytellingSummary?: string; lineByLine?: LyricLineMeaning[] }
    | undefined;

  let creationType: SongAnalysis["creationType"] = "Human Created";
  const rawType = raw.creationType || legacyAi?.classification || "";
  if (rawType.includes("AI Created") || rawType.includes("AI-Generated")) {
    creationType = "AI Created";
  } else if (rawType.includes("Hybrid") || rawType.includes("AI-Assisted")) {
    creationType = "Human + AI Hybrid";
  }

  const keyLines = Array.isArray(raw.keyLines)
    ? raw.keyLines.filter(
        (x): x is LyricLineMeaning =>
          Boolean(x && typeof x.line === "string" && typeof x.meaning === "string")
      )
    : Array.isArray(legacyLyrics?.lineByLine)
    ? legacyLyrics.lineByLine.filter(
        (x): x is LyricLineMeaning =>
          Boolean(x && typeof x.line === "string" && typeof x.meaning === "string")
      )
    : [];

  return {
    songId: raw.songId,
    baseSongId: raw.baseSongId || raw.songId,
    language: raw.language || "English",
    songTitle: raw.songTitle,
    artist: raw.artist,
    source: raw.source === "catalog" ? "catalog" : "gemini",
    creationType,
    creationSummary:
      raw.creationSummary ||
      legacyAi?.aiRoleExplanation ||
      (creationType === "AI Created"
        ? "Created using AI/virtual vocal synthesis and electronic production."
        : "Created and performed by human artists."),
    artistName: raw.artistName || raw.artist,
    artistBrief:
      raw.artistBrief ||
      `${raw.artist} is known for expressive performances and memorable storytelling in ${raw.songTitle}.`,
    lyricsOverview:
      raw.lyricsOverview ||
      (typeof raw.overview === "string" ? raw.overview : "") ||
      legacyLyrics?.storytellingSummary ||
      `${raw.songTitle} expresses heartfelt emotion and vivid imagery.`,
    keyLines,
    createdAt: raw.createdAt || new Date().toISOString(),
  };
}
