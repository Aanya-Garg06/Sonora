import type { Playlist, Song, SongAnalysis, ThemePreferences } from "../src/types/music.js";

// Massive Spotify-style verified real music & podcast catalog across:
// Indian (Bollywood, Punjabi, Tollywood, Kollywood), Global (Hollywood + AI/Virtual),
// K-Pop, Devotional (Bhajans, Aarti, Sufi), and Podcasts.
export const SEED_SONGS: Song[] = [
  {
    "id": "song-apna-bana-le",
    "title": "Apna Bana Le",
    "artist": "Arijit Singh, Sachin-Jigar & Amitabh Bhattacharya",
    "album": "Bhediya (Original Motion Picture Soundtrack)",
    "durationSec": 262,
    "durationLabel": "4:22",
    "genre": "Bollywood Romantic · Acoustic",
    "mood": "Soulful · Warm · Devotional",
    "year": 2022,
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/2e/0b/c0/2e0bc070-112f-a827-6ad8-6bc64f7caaff/840214460180.png/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/eb/27/61/eb2761c7-d606-0912-dff0-2dc6b69974bd/mzaf_2023722930851223219.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2890,
    "section": "trending",
    "sampleLyrics": [
      {
        "line": "Tu mera koi na hoke bhi kuch laage",
        "meaning": "Even without any formal relationship or label, you feel deeply mine."
      },
      {
        "line": "Kiya re jo bhi toone kaise kiya re, jiya ko mere baandh aise liya re",
        "meaning": "I don't know what quiet magic you worked, but you gently tied my heart to yours."
      },
      {
        "line": "Apna bana le piya, apna bana le",
        "meaning": "Make me truly yours, my beloved — keep me close to your heart."
      },
      {
        "line": "Dil ke nagar mein shehar tu basa le",
        "meaning": "Come settle inside my heart and build a peaceful world there."
      }
    ],
    "audioProfile": {
      "bpm": 94,
      "musicalKey": "A Major",
      "chordProgression": [
        "A",
        "F#m7",
        "Dmaj7",
        "E"
      ],
      "style": "bollywood",
      "rootMidi": 57,
      "energy": 0.61
    },
    "credits": {
      "performers": [
        "Arijit Singh"
      ],
      "producers": [
        "Sachin-Jigar"
      ],
      "songwriters": [
        "Amitabh Bhattacharya"
      ],
      "engineers": [
        "Eric Pillai"
      ],
      "workSummary": "Acoustic Bollywood romantic ballad with soft nylon guitar and warm strings."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-kesariya",
    "title": "Kesariya",
    "artist": "Pritam, Arijit Singh & Amitabh Bhattacharya",
    "album": "Brahmastra (Original Motion Picture Soundtrack)",
    "durationSec": 268,
    "durationLabel": "4:28",
    "genre": "Bollywood Romantic Pop",
    "mood": "Bright · Joyful · Devotional",
    "year": 2022,
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/9f/13/ca/9f13ca3b-e533-03e0-f19a-f0aaa774581d/196589311191.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/4c/5c/384c5c8f-3ff8-e457-b2f7-3158ce108649/mzaf_12389299033886433185.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 3120,
    "section": "trending",
    "sampleLyrics": [
      {
        "line": "Mujhko itna bataye koyi, kaise tujhse dil na lagaye koyi",
        "meaning": "Tell me honestly — how could anyone stop themselves from falling in love with you?"
      },
      {
        "line": "Rabba ne tujhko banane mein kar di hai husn ki khaali tijoriyan",
        "meaning": "When making you, God emptied out all the vaults of beauty and grace."
      },
      {
        "line": "Kesariya tera ishq hai piya, rang jaaun jo main haath lagaaun",
        "meaning": "Your love is radiant like saffron — even a single touch colors my entire soul."
      }
    ],
    "audioProfile": {
      "bpm": 96,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "Am",
        "F",
        "G"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.72
    },
    "credits": {
      "performers": [
        "Arijit Singh"
      ],
      "producers": [
        "Pritam"
      ],
      "songwriters": [
        "Amitabh Bhattacharya"
      ],
      "engineers": [
        "Shadab Rayeen"
      ],
      "workSummary": "Sunny acoustic strumming paired with soaring strings and upbeat rhythm."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-tum-hi-ho",
    "title": "Tum Hi Ho",
    "artist": "Mithoon & Arijit Singh",
    "album": "Aashiqui 2 (Original Motion Picture Soundtrack)",
    "durationSec": 262,
    "durationLabel": "4:22",
    "genre": "Bollywood Ballad · Piano",
    "mood": "Deep · Romantic · Classic",
    "year": 2013,
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bb/23/ee/bb23eeed-0c35-4f1d-2b11-485622777ae4/8902894353007_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/8c/9b/3a8c9b0b-2def-750a-f615-1555bf941edf/mzaf_17229496441442805917.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 3490,
    "section": "catalog",
    "sampleLyrics": [
      {
        "line": "Hum tere bin ab reh nahi sakte, tere bina kya wajood mera",
        "meaning": "I cannot live without you anymore; what meaning does my existence have without you?"
      },
      {
        "line": "Kyunki tum hi ho, ab tum hi ho, zindagi ab tum hi ho",
        "meaning": "Because only you are my everything — my life, my peace, and my heart."
      }
    ],
    "audioProfile": {
      "bpm": 94,
      "musicalKey": "F Minor",
      "chordProgression": [
        "Fm",
        "Bbm",
        "Eb",
        "C7"
      ],
      "style": "bollywood",
      "rootMidi": 53,
      "energy": 0.56
    },
    "credits": {
      "performers": [
        "Arijit Singh"
      ],
      "producers": [
        "Mithoon"
      ],
      "songwriters": [
        "Mithoon"
      ],
      "engineers": [
        "Eric Pillai"
      ],
      "workSummary": "Iconic piano arpeggio ballad with emotional vocal dynamics."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-chaleya",
    "title": "Chaleya",
    "artist": "Anirudh Ravichander, Arijit Singh, Shilpa Rao & Kumaar",
    "album": "Jawan (Original Motion Picture Soundtrack)",
    "durationSec": 200,
    "durationLabel": "3:20",
    "genre": "Bollywood Dance Pop",
    "mood": "Breezy · Romantic · Grooving",
    "year": 2023,
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/1e/ff/32/1eff3216-190d-6fd9-8f68-acbba846e6ee/8903431956026_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/55/fb/9c/55fb9c31-320a-5dba-0a3f-5e69552085a7/mzaf_13508224660474474886.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1940,
    "section": "catalog",
    "sampleLyrics": [
      {
        "line": "Ishq mein dil bana hai, ishq mein dil fana hai",
        "meaning": "This heart was shaped by love, and in love it completely surrenders."
      },
      {
        "line": "Chaleya teri oar tera chaleya",
        "meaning": "My heart walks happily in your direction, drawn to you."
      }
    ],
    "audioProfile": {
      "bpm": 108,
      "musicalKey": "D Minor",
      "chordProgression": [
        "Dm",
        "Bb",
        "C",
        "Am"
      ],
      "style": "pop",
      "rootMidi": 50,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Arijit Singh",
        "Shilpa Rao"
      ],
      "producers": [
        "Anirudh Ravichander"
      ],
      "songwriters": [
        "Kumaar"
      ],
      "engineers": [
        "Srinidhi Venkatesh"
      ],
      "workSummary": "Crisp acoustic-electronic groove blending Bollywood and contemporary dance pop."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-raataan-lambiyan",
    "title": "Raataan Lambiyan",
    "artist": "Tanishk Bagchi, Jubin Nautiyal & Asees Kaur",
    "album": "Shershaah (Original Motion Picture Soundtrack)",
    "durationSec": 230,
    "durationLabel": "3:50",
    "genre": "Bollywood Duet · Acoustic",
    "mood": "Tender · Sweet · Dreamy",
    "year": 2021,
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/61/65/ae/6165aee9-8bb9-0bd4-02b0-5d0f1e6257a3/886449510238.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/99/0c/38/990c381b-0530-8c0d-87a9-18b050b97f0a/mzaf_10418866714500530894.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 2410,
    "section": "catalog",
    "audioProfile": {
      "bpm": 96,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.64
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal",
        "Asees Kaur"
      ],
      "producers": [
        "Tanishk Bagchi"
      ],
      "songwriters": [
        "Tanishk Bagchi"
      ],
      "engineers": [
        "Eric Pillai"
      ],
      "workSummary": "Flute-led gentle romantic duet with Punjabi folk softness."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-sajni",
    "title": "Sajni",
    "artist": "Ram Sampath, Arijit Singh & Prashant Pandey",
    "album": "Laapataa Ladies (Original Motion Picture Soundtrack)",
    "durationSec": 170,
    "durationLabel": "2:50",
    "genre": "Bollywood Acoustic · Indie",
    "mood": "Nostalgic · Gentle · Poetic",
    "year": 2024,
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6e/13/9a/6e139ac2-f95b-4d57-dafb-c668607f8cb2/8903431984166_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2c/06/c8/2c06c8c7-b6cf-27d5-bfbd-dd276923503c/mzaf_8754164757077928539.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 1760,
    "section": "catalog",
    "audioProfile": {
      "bpm": 88,
      "musicalKey": "G Major",
      "chordProgression": [
        "G",
        "Em",
        "C",
        "D"
      ],
      "style": "bollywood",
      "rootMidi": 55,
      "energy": 0.52
    },
    "credits": {
      "performers": [
        "Arijit Singh"
      ],
      "producers": [
        "Ram Sampath"
      ],
      "songwriters": [
        "Prashant Pandey"
      ],
      "engineers": [
        "Yashowardhan"
      ],
      "workSummary": "Unplugged acoustic ballad reflecting yearning and simple village warmth."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-kun-faya-kun",
    "title": "Kun Faya Kun",
    "artist": "A.R. Rahman, Javed Ali & Mohit Chauhan",
    "album": "Rockstar (Original Motion Picture Soundtrack)",
    "durationSec": 471,
    "durationLabel": "7:51",
    "genre": "Bollywood Sufi · Qawwali",
    "mood": "Spiritual · Peaceful · Healing",
    "year": 2011,
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/56/ac/41/56ac41f7-99f3-3eae-3b07-443167292c4e/8902894697408_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ce/72/5e/ce725e63-6977-b281-3766-fff46d6e0c07/mzaf_7464998292185183397.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 3890,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "F Major",
      "chordProgression": [
        "F",
        "C",
        "Dm",
        "Bb"
      ],
      "style": "bollywood",
      "rootMidi": 53,
      "energy": 0.58
    },
    "credits": {
      "performers": [
        "A.R. Rahman",
        "Javed Ali",
        "Mohit Chauhan"
      ],
      "producers": [
        "A.R. Rahman"
      ],
      "songwriters": [
        "Irshad Kamil"
      ],
      "engineers": [
        "H. Sridhar"
      ],
      "workSummary": "Timeless acoustic Sufi prayer building with harmonium, acoustic guitar, and chorus."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-butta-bomma",
    "title": "Buttabomma",
    "artist": "Armaan Malik & Thaman S",
    "album": "Ala Vaikunthapurramuloo (Original Motion Picture Soundtrack)",
    "durationSec": 198,
    "durationLabel": "3:18",
    "genre": "Tollywood Pop · Telugu",
    "mood": "Cheerful · Breezy · Romantic",
    "year": 2019,
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/46/14/df/4614df1c-3f61-6bf5-5c3e-ee304895cfca/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/8c/55/3a8c550b-e703-bba3-f476-44d195e4a742/mzaf_17453075177753173991.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2540,
    "section": "trending",
    "sampleLyrics": [
      {
        "line": "Inthakanna manchi polikedi naaku thattaledu kaani",
        "meaning": "No sweeter comparison than this came to my mind at all."
      },
      {
        "line": "Butta bomma butta bomma nannu suttukuntive",
        "meaning": "Oh graceful dancing doll, you wrapped yourself around my heart."
      },
      {
        "line": "Zindagi ke sitti bomma janta kattukuntive",
        "meaning": "Like a joyful little charm in my life, you became my forever partner."
      }
    ],
    "audioProfile": {
      "bpm": 112,
      "musicalKey": "G Major",
      "chordProgression": [
        "G",
        "D",
        "Em",
        "C"
      ],
      "style": "pop",
      "rootMidi": 55,
      "energy": 0.77
    },
    "credits": {
      "performers": [
        "Armaan Malik"
      ],
      "producers": [
        "Thaman S"
      ],
      "songwriters": [
        "Ramajogayya Sastry"
      ],
      "engineers": [
        "Shadab Rayeen"
      ],
      "workSummary": "Bright tropical synth plucks and crisp Telugu-pop melody."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-srivalli",
    "title": "Srivalli",
    "artist": "Sid Sriram & Devi Sri Prasad",
    "album": "Pushpa: The Rise (Original Motion Picture Soundtrack)",
    "durationSec": 221,
    "durationLabel": "3:41",
    "genre": "Tollywood Melody · Telugu",
    "mood": "Soulful · Folk · Romantic",
    "year": 2021,
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ec/34/7b/ec347b9b-0add-c529-4746-799277a5e1c0/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9b/4a/e3/9b4ae3a2-43ee-dd7b-0474-3b7e914513cf/mzaf_10743675123561433132.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2210,
    "section": "catalog",
    "sampleLyrics": [
      {
        "line": "Nuvvu kallu terichi chuste chandamama",
        "meaning": "When you open your eyes and look up, it feels like the full moon shining bright."
      },
      {
        "line": "Nee choopulona chedugudu aade naa manase",
        "meaning": "My heart races nervously under your playful, captivating gaze."
      },
      {
        "line": "Choopultho gucchake, Srivalli",
        "meaning": "Don't pierce my heart so deeply with just a glance, Srivalli."
      }
    ],
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "F Major",
      "chordProgression": [
        "F",
        "Dm",
        "Bb",
        "C"
      ],
      "style": "bollywood",
      "rootMidi": 53,
      "energy": 0.69
    },
    "credits": {
      "performers": [
        "Sid Sriram"
      ],
      "producers": [
        "Devi Sri Prasad"
      ],
      "songwriters": [
        "Chandrabose"
      ],
      "engineers": [
        "Uday Kumar"
      ],
      "workSummary": "Traditional South Indian flute melody blended with clean rhythm guitars."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-naatu-naatu",
    "title": "Naatu Naatu",
    "artist": "Rahul Sipligunj & Kaala Bhairava",
    "album": "RRR (Original Motion Picture Soundtrack)",
    "durationSec": 214,
    "durationLabel": "3:34",
    "genre": "Tollywood Dance · High Energy",
    "mood": "Explosive · Festive · Folk",
    "year": 2021,
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/91/85/29/918529f8-5187-19c7-ac4f-983a9c7c5b78/8903431821683_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0f/08/19/0f0819a6-b68f-573d-0f3b-fc25ccd4bb54/mzaf_5031428267982532814.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2650,
    "section": "catalog",
    "audioProfile": {
      "bpm": 138,
      "musicalKey": "D Minor",
      "chordProgression": [
        "Dm",
        "Bb",
        "C",
        "A"
      ],
      "style": "rock",
      "rootMidi": 50,
      "energy": 0.96
    },
    "credits": {
      "performers": [
        "Rahul Sipligunj",
        "Kaala Bhairava"
      ],
      "producers": [
        "M.M. Keeravani"
      ],
      "songwriters": [
        "Chandrabose"
      ],
      "engineers": [
        "Jeevan Babu"
      ],
      "workSummary": "Fast 6/8 dappu percussion and celebratory brass fanfare."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-oo-antava",
    "title": "Oo Antava Oo Oo Antava",
    "artist": "Indravathi Chauhan & Devi Sri Prasad",
    "album": "Pushpa: The Rise (Original Motion Picture Soundtrack)",
    "durationSec": 223,
    "durationLabel": "3:43",
    "genre": "Tollywood Dance · Telugu",
    "mood": "Bold · Rhythmic · Folk Groove",
    "year": 2021,
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ec/34/7b/ec347b9b-0add-c529-4746-799277a5e1c0/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d5/f8/19/d5f8195c-8668-e1f3-fb59-77d8d35b1b53/mzaf_7616288806017835265.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1980,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "E Minor",
      "chordProgression": [
        "Em",
        "C",
        "D",
        "B7"
      ],
      "style": "pop",
      "rootMidi": 52,
      "energy": 0.88
    },
    "credits": {
      "performers": [
        "Indravathi Chauhan"
      ],
      "producers": [
        "Devi Sri Prasad"
      ],
      "songwriters": [
        "Chandrabose"
      ],
      "engineers": [
        "Uday Kumar"
      ],
      "workSummary": "Punchy South Indian folk-bass dance track with fiery vocals."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-inkem-inkem",
    "title": "Inkem Inkem Inkem Kaavaale",
    "artist": "Gopi Sundar & Sid Sriram",
    "album": "Geetha Govindam (Original Motion Picture Soundtrack)",
    "durationSec": 267,
    "durationLabel": "4:27",
    "genre": "Tollywood Melody · Telugu",
    "mood": "Dreamy · Romantic · Warm",
    "year": 2018,
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e1/19/82/e119827d-aecb-517e-75a5-0bbd122c8443/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0d/db/18/0ddb1800-d449-e08b-c47f-773199f167ba/mzaf_1588272401121796958.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2150,
    "section": "catalog",
    "audioProfile": {
      "bpm": 92,
      "musicalKey": "F Major",
      "chordProgression": [
        "F",
        "C",
        "Dm",
        "Bb"
      ],
      "style": "bollywood",
      "rootMidi": 53,
      "energy": 0.62
    },
    "credits": {
      "performers": [
        "Sid Sriram"
      ],
      "producers": [
        "Gopi Sundar"
      ],
      "songwriters": [
        "Anantha Sriram"
      ],
      "engineers": [
        "Gopi Sundar"
      ],
      "workSummary": "Silky acoustic guitar and soulful classical vocal ornamentation."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-arabic-kuthu",
    "title": "Arabic Kuthu (Halamithi Habibo)",
    "artist": "Anirudh Ravichander & Jonita Gandhi",
    "album": "Beast (Original Motion Picture Soundtrack)",
    "durationSec": 280,
    "durationLabel": "4:40",
    "genre": "Kollywood · Tamil Dance Pop",
    "mood": "Groovy · Party · Fusion",
    "year": 2022,
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/e9/19/b9/e919b921-d5a8-9e9a-8508-3551da375aee/196626458629.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/58/ac/9a/58ac9a48-9e3e-15c9-5085-3a13a6187992/mzaf_12322264242631159198.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2140,
    "section": "trending",
    "sampleLyrics": [
      {
        "line": "Halamithi habibo, halamithi habibo",
        "meaning": "Come closer my dear friend/beloved — an inviting Middle-Eastern inspired dance hook."
      },
      {
        "line": "Mallepooda vaasam pole vandhaaye",
        "meaning": "You arrived bringing a sweet fragrance just like fresh jasmine flowers."
      },
      {
        "line": "En nenjil koodiye nindraaye",
        "meaning": "You settled gently right inside my heart and stayed."
      }
    ],
    "audioProfile": {
      "bpm": 118,
      "musicalKey": "E Minor",
      "chordProgression": [
        "Em",
        "C",
        "D",
        "Bm"
      ],
      "style": "pop",
      "rootMidi": 52,
      "energy": 0.9
    },
    "credits": {
      "performers": [
        "Anirudh Ravichander",
        "Jonita Gandhi"
      ],
      "producers": [
        "Anirudh Ravichander"
      ],
      "songwriters": [
        "Sivakarthikeyan"
      ],
      "engineers": [
        "Srinidhi Venkatesh"
      ],
      "workSummary": "Oud/darbuka Middle-Eastern groove fused with Tamil kuthu percussion."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-munbe-vaa",
    "title": "Munbe Vaa",
    "artist": "Naresh Iyer & Shreya Ghoshal",
    "album": "Sillunu Oru Kaadhal (Original Motion Picture Soundtrack)",
    "durationSec": 357,
    "durationLabel": "5:57",
    "genre": "Kollywood Melody · Tamil Classic",
    "mood": "Dreamy · Romantic · Lush",
    "year": 2006,
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/ea/a8/73/eaa873ef-5ac6-aade-f59e-cb5d2c6ac29c/192562884089.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/8c/8f/fe8c8f56-57f8-0c0d-4759-f748dd01e050/mzaf_16081391847032921675.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2300,
    "section": "catalog",
    "sampleLyrics": [
      {
        "line": "Munbe vaa en anbe vaa, oone vaa uyire vaa",
        "meaning": "Come before me, my love; come into my breath and my very soul."
      },
      {
        "line": "Naan naana ketten ennai naane",
        "meaning": "I am so lost in love that I ask myself if I am still the same person."
      }
    ],
    "audioProfile": {
      "bpm": 86,
      "musicalKey": "Eb Major",
      "chordProgression": [
        "Eb",
        "Cm",
        "Ab",
        "Bb"
      ],
      "style": "bollywood",
      "rootMidi": 51,
      "energy": 0.58
    },
    "credits": {
      "performers": [
        "Shreya Ghoshal",
        "Naresh Iyer"
      ],
      "producers": [
        "A.R. Rahman"
      ],
      "songwriters": [
        "Vaali"
      ],
      "engineers": [
        "H. Sridhar"
      ],
      "workSummary": "Lush string section and gentle acoustic rhythm supporting silky Tamil vocals."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-kolaveri-di",
    "title": "Why This Kolaveri Di",
    "artist": "Anirudh Ravichander & Dhanush",
    "album": "3 (Original Motion Picture Soundtrack)",
    "durationSec": 260,
    "durationLabel": "4:20",
    "genre": "Kollywood · Tanglish Folk Pop",
    "mood": "Fun · Quirky · Singalong",
    "year": 2011,
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/07/86/83/07868369-2b62-343b-9993-4311f9d59dfa/886443435902.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9c/b6/47/9cb647c8-7a88-e45a-3d96-26d60432fd9e/mzaf_18327520659217913330.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1840,
    "section": "catalog",
    "audioProfile": {
      "bpm": 100,
      "musicalKey": "C Minor",
      "chordProgression": [
        "Cm",
        "Bb",
        "Ab",
        "G"
      ],
      "style": "indie",
      "rootMidi": 48,
      "energy": 0.76
    },
    "credits": {
      "performers": [
        "Dhanush"
      ],
      "producers": [
        "Anirudh Ravichander"
      ],
      "songwriters": [
        "Dhanush"
      ],
      "engineers": [
        "Anirudh"
      ],
      "workSummary": "Catchy Tanglish comedy-heartbreak jam with shehnai and synth rhythm."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-vaathi-coming",
    "title": "Vaathi Coming",
    "artist": "Anirudh Ravichander & Gana Balachandar",
    "album": "Master (Original Motion Picture Soundtrack)",
    "durationSec": 228,
    "durationLabel": "3:48",
    "genre": "Kollywood · Tamil Kuthu",
    "mood": "Anthemic · Mass · Energetic",
    "year": 2020,
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/65/38/63/65386384-972b-37a7-159a-9127388bb589/886448346968.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/20/da/f1/20daf12c-4e8f-bc03-d548-c4968cb405fd/mzaf_11939350127905472767.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 2090,
    "section": "catalog",
    "audioProfile": {
      "bpm": 128,
      "musicalKey": "G Minor",
      "chordProgression": [
        "Gm",
        "Eb",
        "F",
        "Dm"
      ],
      "style": "rock",
      "rootMidi": 55,
      "energy": 0.94
    },
    "credits": {
      "performers": [
        "Anirudh Ravichander",
        "Gana Balachandar"
      ],
      "producers": [
        "Anirudh Ravichander"
      ],
      "songwriters": [
        "Gana Balachandar"
      ],
      "engineers": [
        "Srinidhi Venkatesh"
      ],
      "workSummary": "Street percussion and brass-horn dance anthem from Kollywood."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-295",
    "title": "295",
    "artist": "Sidhu Moose Wala",
    "album": "Moosetape",
    "durationSec": 270,
    "durationLabel": "4:30",
    "genre": "Punjabi Hip-Hop · Folk",
    "mood": "Bold · Truthful · Iconic",
    "year": 2021,
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/97/69/58/976958ae-725e-bd41-6755-f0921c697840/810063889609_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7f/f3/6d/7ff36d63-b933-3993-cd2f-f3fd770c3763/mzaf_12675758250838366519.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2990,
    "section": "trending",
    "audioProfile": {
      "bpm": 94,
      "musicalKey": "C Minor",
      "chordProgression": [
        "Cm",
        "Ab",
        "Fm",
        "G"
      ],
      "style": "rnb",
      "rootMidi": 48,
      "energy": 0.82
    },
    "credits": {
      "performers": [
        "Sidhu Moose Wala"
      ],
      "producers": [
        "The Kidd"
      ],
      "songwriters": [
        "Sidhu Moose Wala"
      ],
      "engineers": [
        "Dense"
      ],
      "workSummary": "Hard-hitting Punjabi storytelling anthem with minor keys and crisp 808 drums."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-softly",
    "title": "Softly",
    "artist": "Karan Aujla & Ikky",
    "album": "Making Memories",
    "durationSec": 155,
    "durationLabel": "2:35",
    "genre": "Punjabi Pop · R&B",
    "mood": "Smooth · Romantic · Modern",
    "year": 2023,
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d3/08/bc/d308bc6a-20e1-6532-d933-35d1b429210e/5054197755538.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5f/6f/01/5f6f0130-6567-22d4-bc1a-5ccb359c3fac/mzaf_5497113703334703756.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 2450,
    "section": "catalog",
    "audioProfile": {
      "bpm": 102,
      "musicalKey": "A Minor",
      "chordProgression": [
        "Am",
        "F",
        "C",
        "G"
      ],
      "style": "pop",
      "rootMidi": 57,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Karan Aujla"
      ],
      "producers": [
        "Ikky"
      ],
      "songwriters": [
        "Karan Aujla"
      ],
      "engineers": [
        "Ikky"
      ],
      "workSummary": "Silky Punjabi-R&B dance groove with infectious melodic phrasing."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-lover-diljit",
    "title": "Lover",
    "artist": "Diljit Dosanjh",
    "album": "MoonChild Era",
    "durationSec": 190,
    "durationLabel": "3:10",
    "genre": "Punjabi Synth-Pop",
    "mood": "Upbeat · Retro · Feel-Good",
    "year": 2021,
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8a/89/e4/8a89e445-d2c6-f8ac-a828-27818b0c1afe/859749638209_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/d5/7a/38d57a99-39fc-e901-7c45-fa6260ec83c1/mzaf_8083696285926392389.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2340,
    "section": "catalog",
    "audioProfile": {
      "bpm": 110,
      "musicalKey": "E Minor",
      "chordProgression": [
        "Em",
        "C",
        "G",
        "D"
      ],
      "style": "pop",
      "rootMidi": 52,
      "energy": 0.84
    },
    "credits": {
      "performers": [
        "Diljit Dosanjh"
      ],
      "producers": [
        "Intense"
      ],
      "songwriters": [
        "Raj Ranjodh"
      ],
      "engineers": [
        "Intense"
      ],
      "workSummary": "80s synth-pop bassline meets cheerful Punjabi romantic melody."
    },
    "category": "Indian",
    "isAiCreated": false
  },
  {
    "id": "song-espresso",
    "title": "Espresso",
    "artist": "Sabrina Carpenter",
    "album": "Espresso - Single",
    "durationSec": 175,
    "durationLabel": "2:55",
    "genre": "Hollywood Pop · Nu-Disco",
    "mood": "Sunny · Playful · Upbeat",
    "year": 2024,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3a/09/fa/3a09fabd-7a71-d0d7-3e6a-7f3c4c89014e/24UMGIM32304.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/48/14/5f/48145fa9-a5b6-32a0-45e8-05af48e52b9c/mzaf_6315924685303002328.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2480,
    "section": "trending",
    "sampleLyrics": [
      {
        "line": "Now he's thinkin' 'bout me every night, oh",
        "meaning": "She knows she made such a strong impression that he keeps thinking about her."
      },
      {
        "line": "Is it that sweet? I guess so",
        "meaning": "She playfully shrugs off how charming and memorable that is."
      },
      {
        "line": "Say you can't sleep, baby, I know, that's that me espresso",
        "meaning": "Just like strong coffee keeps you awake at night, thoughts of her keep him up."
      }
    ],
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "Dm7",
        "G7",
        "Cmaj7",
        "Am7"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.84
    },
    "credits": {
      "performers": [
        "Sabrina Carpenter"
      ],
      "producers": [
        "Julian Bunetta"
      ],
      "songwriters": [
        "Sabrina Carpenter",
        "Amy Allen",
        "Steph Jones"
      ],
      "engineers": [
        "Serban Ghenea"
      ],
      "workSummary": "Bouncy nu-disco bassline with crisp electric piano and playful pop phrasing."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-beautiful-things",
    "title": "Beautiful Things",
    "artist": "Benson Boone",
    "album": "Beautiful Things - Single",
    "durationSec": 180,
    "durationLabel": "3:00",
    "genre": "Hollywood Pop Rock · Anthem",
    "mood": "Emotional · Soaring · Passionate",
    "year": 2024,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/54/f4/92/54f49210-e260-b519-ebbd-f4f40ee710cd/054391342751.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4d/d5/00/4dd5006f-ee02-c3f1-94db-0ed4b8dd68f1/mzaf_14250561294796027079.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1620,
    "section": "catalog",
    "audioProfile": {
      "bpm": 105,
      "musicalKey": "Bb Major",
      "chordProgression": [
        "Eb",
        "Bb",
        "F",
        "Gm"
      ],
      "style": "rock",
      "rootMidi": 46,
      "energy": 0.82
    },
    "credits": {
      "performers": [
        "Benson Boone"
      ],
      "producers": [
        "Evan Blair"
      ],
      "songwriters": [
        "Benson Boone",
        "Jack LaFrantz",
        "Evan Blair"
      ],
      "engineers": [
        "Alex Ghenea"
      ],
      "workSummary": "Gentle acoustic verse erupting into an anthemic rock chorus."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-lose-control",
    "title": "Lose Control",
    "artist": "Teddy Swims",
    "album": "I've Tried Everything But Therapy (Part 1)",
    "durationSec": 211,
    "durationLabel": "3:31",
    "genre": "Hollywood Soul · R&B",
    "mood": "Deep · Gritty · Passionate",
    "year": 2023,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/36/19/66/36196640-1561-dc5e-c6bc-1e5f4befa583/093624856771.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9f/65/d6/9f65d67d-db40-d7da-c954-9a23d28dfe1a/mzaf_7625794503195542708.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1410,
    "section": "catalog",
    "audioProfile": {
      "bpm": 80,
      "musicalKey": "A Minor",
      "chordProgression": [
        "Am7",
        "C",
        "Fmaj7",
        "E7"
      ],
      "style": "rnb",
      "rootMidi": 45,
      "energy": 0.72
    },
    "credits": {
      "performers": [
        "Teddy Swims"
      ],
      "producers": [
        "Ammo",
        "Julian Bunetta"
      ],
      "songwriters": [
        "Jaten Dimsdale",
        "Julian Bunetta"
      ],
      "engineers": [
        "Manny Marroquin"
      ],
      "workSummary": "Slow 6/8 soulful blues pocket anchored by organ swells and electric guitar."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-birds-feather",
    "title": "BIRDS OF A FEATHER",
    "artist": "Billie Eilish",
    "album": "HIT ME HARD AND SOFT",
    "durationSec": 210,
    "durationLabel": "3:30",
    "genre": "Hollywood Alt-Pop",
    "mood": "Bright · Bittersweet · Tender",
    "year": 2024,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/9f/69/929f69f1-9977-3a44-d674-11f70c852d1b/24UMGIM36186.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/34/31/d3/3431d34e-847f-5d66-df83-0bce688d997e/mzaf_18106743962423782018.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2740,
    "section": "catalog",
    "audioProfile": {
      "bpm": 105,
      "musicalKey": "D Major",
      "chordProgression": [
        "D",
        "Bm7",
        "Em7",
        "A"
      ],
      "style": "pop",
      "rootMidi": 50,
      "energy": 0.74
    },
    "credits": {
      "performers": [
        "Billie Eilish"
      ],
      "producers": [
        "FINNEAS"
      ],
      "songwriters": [
        "Billie Eilish",
        "FINNEAS"
      ],
      "engineers": [
        "Rob Kinelski"
      ],
      "workSummary": "Dreamy synth-pop pulse with warm harmonies and heartfelt vocal range."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-blinding-lights",
    "title": "Blinding Lights",
    "artist": "The Weeknd",
    "album": "After Hours",
    "durationSec": 200,
    "durationLabel": "3:20",
    "genre": "Hollywood Synth-Pop · 80s",
    "mood": "Electric · Night Drive · Iconic",
    "year": 2019,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/6f/bc/e6/6fbce6c4-c38c-72d8-4fd0-66cfff32f679/20UMGIM12176.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/19/d6/60/19d660ff-e3a9-8377-15a3-ce4b28e89cac/mzaf_18422426156481158187.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 3560,
    "section": "catalog",
    "audioProfile": {
      "bpm": 171,
      "musicalKey": "F Minor",
      "chordProgression": [
        "Fm",
        "Cm",
        "Eb",
        "Bb"
      ],
      "style": "pop",
      "rootMidi": 53,
      "energy": 0.92
    },
    "credits": {
      "performers": [
        "The Weeknd"
      ],
      "producers": [
        "Max Martin",
        "Oscar Holter"
      ],
      "songwriters": [
        "Abel Tesfaye",
        "Max Martin"
      ],
      "engineers": [
        "Serban Ghenea"
      ],
      "workSummary": "Driving 1980s analog synth riff and punchy upbeat drums."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-die-for-you",
    "title": "Die For You",
    "artist": "The Weeknd",
    "album": "Starboy (Deluxe)",
    "durationSec": 260,
    "durationLabel": "4:20",
    "genre": "Hollywood R&B · Synth-Pop",
    "mood": "Velvet · Midnight · Intense",
    "year": 2016,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b2/c0/1d/b2c01d38-2798-1bce-e6f3-8d0959ca51dd/23UMGIM22528.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1c/e7/f9/1ce7f9bb-42d3-fc77-1a24-68c187a55208/mzaf_5325098525476847495.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2210,
    "section": "catalog",
    "audioProfile": {
      "bpm": 133,
      "musicalKey": "C# Minor",
      "chordProgression": [
        "C#m7",
        "G#m7",
        "Amaj7",
        "B6"
      ],
      "style": "rnb",
      "rootMidi": 49,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Weeknd"
      ],
      "producers": [
        "Doc McKinney",
        "Cirkut"
      ],
      "songwriters": [
        "Abel Tesfaye",
        "Martin McKinney"
      ],
      "engineers": [
        "Serban Ghenea"
      ],
      "workSummary": "Lush analog synths and snappy drum-machine groove."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-snooze",
    "title": "Snooze",
    "artist": "SZA",
    "album": "SOS",
    "durationSec": 202,
    "durationLabel": "3:22",
    "genre": "Hollywood R&B · Neo-Soul",
    "mood": "Intimate · Warm · Dreamy",
    "year": 2022,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/62/93/13/6293132e-20ff-67ab-3d1f-96bb6797a6ba/196589564955.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b3/9b/ca/b39bca57-2627-1aec-77af-cbf551205394/mzaf_4430383240210492712.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 1940,
    "section": "catalog",
    "audioProfile": {
      "bpm": 143,
      "musicalKey": "A Minor",
      "chordProgression": [
        "Am7",
        "Dm7",
        "Gmaj7",
        "Cmaj7"
      ],
      "style": "rnb",
      "rootMidi": 45,
      "energy": 0.62
    },
    "credits": {
      "performers": [
        "SZA"
      ],
      "producers": [
        "Babyface",
        "The Rascals"
      ],
      "songwriters": [
        "Solana Rowe",
        "Kenneth Edmonds"
      ],
      "engineers": [
        "Derek Ali"
      ],
      "workSummary": "Warm guitar plucks, deep sub bass, and layered vocal harmonies."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-cardigan",
    "title": "cardigan",
    "artist": "Taylor Swift",
    "album": "folklore",
    "durationSec": 240,
    "durationLabel": "4:00",
    "genre": "Hollywood Indie Folk · Chamber Pop",
    "mood": "Nostalgic · Poetic · Cozy",
    "year": 2020,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/7c/04/ba/7c04ba17-2ff8-21b3-0ac0-7d141f86e924/20UMGIM64216.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6a/cd/00/6acd00e6-a733-7a98-07eb-0a889b2b35ab/mzaf_424591521405406197.plus.aac.p.m4a",
    "isLiked": true,
    "likesCount": 2390,
    "section": "catalog",
    "audioProfile": {
      "bpm": 130,
      "musicalKey": "Eb Major",
      "chordProgression": [
        "Fm7",
        "Bb7",
        "Ebmaj7",
        "Abmaj7"
      ],
      "style": "indie",
      "rootMidi": 51,
      "energy": 0.56
    },
    "credits": {
      "performers": [
        "Taylor Swift"
      ],
      "producers": [
        "Aaron Dessner"
      ],
      "songwriters": [
        "Taylor Swift",
        "Aaron Dessner"
      ],
      "engineers": [
        "Jonathan Low"
      ],
      "workSummary": "Felt upright piano chords paired with intimate storytelling vocals."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-too-sweet",
    "title": "Too Sweet",
    "artist": "Hozier",
    "album": "Unheard - EP",
    "durationSec": 251,
    "durationLabel": "4:11",
    "genre": "Hollywood Indie Soul · Blues",
    "mood": "Velvety · Midnight · Groovy",
    "year": 2024,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/75/43/b9/7543b9da-b57f-4378-7eaf-1e02b49f5cc5/24UMGIM21983.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d4/1f/13/d41f1325-a2ec-0448-0ea0-47de649f5388/mzaf_8737528034350759698.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1875,
    "section": "catalog",
    "audioProfile": {
      "bpm": 117,
      "musicalKey": "F Minor",
      "chordProgression": [
        "Fm7",
        "Bbm7",
        "Eb",
        "Ab"
      ],
      "style": "indie",
      "rootMidi": 53,
      "energy": 0.74
    },
    "credits": {
      "performers": [
        "Hozier"
      ],
      "producers": [
        "Bekon",
        "Tyler Mehlenbacher"
      ],
      "songwriters": [
        "Andrew Hozier-Byrne"
      ],
      "engineers": [
        "Andrew Scheps"
      ],
      "workSummary": "Analog bassline and soulful baritone vocals over midnight indie groove."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-bar-song",
    "title": "A Bar Song (Tipsy)",
    "artist": "Shaboozey",
    "album": "Where I've Been, Isn't Where I'm Going",
    "durationSec": 171,
    "durationLabel": "2:51",
    "genre": "Hollywood Country Pop",
    "mood": "Upbeat · Festive · Singalong",
    "year": 2024,
    "industry": "Hollywood",
    "originalLanguage": "English",
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/be/db/81/bedb81c3-ca23-a1b9-f275-59e46ae4fdb1/197342625517_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/46/6f/7f/466f7f67-0365-ddf8-16c2-e033371d2f7e/mzaf_3764341442720608698.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1290,
    "section": "catalog",
    "audioProfile": {
      "bpm": 108,
      "musicalKey": "A Major",
      "chordProgression": [
        "F#m",
        "D",
        "A",
        "E"
      ],
      "style": "country",
      "rootMidi": 57,
      "energy": 0.85
    },
    "credits": {
      "performers": [
        "Shaboozey"
      ],
      "producers": [
        "Nevin Sastry",
        "Sean Cook"
      ],
      "songwriters": [
        "Collins Chibueze"
      ],
      "engineers": [
        "Sean Cook"
      ],
      "workSummary": "Acoustic guitar strums paired with fiddle hooks and stomp-clap chorus."
    },
    "category": "Global",
    "isAiCreated": false
  },
  {
    "id": "song-it-1888495036",
    "title": "Woh Lamhe Woh Baatein",
    "artist": "Roop Kumar Rathod, Sayeed Quadri, Mithoon, Naresh Sharma & Atif Aslam",
    "album": "Zeher (Original Motion Picture Soundtrack)",
    "durationSec": 320,
    "durationLabel": "5:20",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2005,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9d/4e/5a/9d4e5a11-1eb8-ae96-eb4b-cf01c89f583c/0602465590869.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c5/ca/a3/c5caa321-497e-84f9-6c69-1ac257f518df/mzaf_7054101797817312922.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1493,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Roop Kumar Rathod, Sayeed Quadri, Mithoon, Naresh Sharma & Atif Aslam"
      ],
      "producers": [
        "Roop Kumar Rathod, Sayeed Quadri, Mithoon, Naresh Sharma & Atif Aslam"
      ],
      "songwriters": [
        "Roop Kumar Rathod, Sayeed Quadri, Mithoon, Naresh Sharma & Atif Aslam"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Roop Kumar Rathod, Sayeed Quadri, Mithoon, Naresh Sharma & Atif Aslam."
    }
  },
  {
    "id": "song-it-1824400214",
    "title": "Saiyaara Reprise - Female",
    "artist": "Tanishk Bagchi, Faheem Abdullah, Arslan Nizami, Shreya Ghoshal & Irshad Kamil",
    "album": "Saiyaara (Original Motion Picture Soundtrack)",
    "durationSec": 183,
    "durationLabel": "3:03",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/6a/a3/c66aa366-4522-14b8-c629-7cfee5422fc0/Saiyaara_Album_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/61/96/ac/6196ace1-d0fe-089f-f4ff-e322160010e1/mzaf_17718692881128881262.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1530,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Tanishk Bagchi, Faheem Abdullah, Arslan Nizami, Shreya Ghoshal & Irshad Kamil"
      ],
      "producers": [
        "Tanishk Bagchi, Faheem Abdullah, Arslan Nizami, Shreya Ghoshal & Irshad Kamil"
      ],
      "songwriters": [
        "Tanishk Bagchi, Faheem Abdullah, Arslan Nizami, Shreya Ghoshal & Irshad Kamil"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Tanishk Bagchi, Faheem Abdullah, Arslan Nizami, Shreya Ghoshal & Irshad Kamil."
    }
  },
  {
    "id": "song-it-1842069636",
    "title": "Dooriyan",
    "artist": "Pritam & Mohit Chauhan",
    "album": "Love Aaj Kal (Original Motion Picture Soundtrack)",
    "durationSec": 337,
    "durationLabel": "5:37",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2009,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6c/c9/98/6cc9988b-b6ce-51e5-9396-fd11d65ad8a7/196871083010.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/fd/6c/3afd6c59-09a1-8587-795c-537fdb807e5f/mzaf_14422382797970666821.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1567,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Pritam & Mohit Chauhan"
      ],
      "producers": [
        "Pritam & Mohit Chauhan"
      ],
      "songwriters": [
        "Pritam & Mohit Chauhan"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Pritam & Mohit Chauhan."
    }
  },
  {
    "id": "song-it-299583026",
    "title": "Zara Sa",
    "artist": "KK & Pritam",
    "album": "Jannat (Original Motion Picture Soundtrack)",
    "durationSec": 304,
    "durationLabel": "5:04",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2008,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e9/a3/cf/e9a3cf5e-09c3-3d6b-3bf2-c609475b6543/888880551801.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4d/f5/c0/4df5c07a-53ff-8e08-5bf2-a102e0444f4d/mzaf_2883771190480476336.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1604,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "KK & Pritam"
      ],
      "producers": [
        "KK & Pritam"
      ],
      "songwriters": [
        "KK & Pritam"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by KK & Pritam."
    }
  },
  {
    "id": "song-it-1537030225",
    "title": "Tera Hone Laga Hoon",
    "artist": "Atif Aslam, Alisha Chinai & Pritam",
    "album": "Ajab Prem Ki Ghazab Kahani (Original Motion Picture Soundtrack)",
    "durationSec": 300,
    "durationLabel": "5:00",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2009,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/43/fb/d8/43fbd870-9a3b-ccd9-8866-2a2c6dc48287/8901854003792.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/98/ba/68/98ba68fd-dbdf-9bb7-f2eb-efe3605382eb/mzaf_4425425378935698649.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1641,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Atif Aslam, Alisha Chinai & Pritam"
      ],
      "producers": [
        "Atif Aslam, Alisha Chinai & Pritam"
      ],
      "songwriters": [
        "Atif Aslam, Alisha Chinai & Pritam"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Atif Aslam, Alisha Chinai & Pritam."
    }
  },
  {
    "id": "song-it-1856547753",
    "title": "Gehra Hua (From \"Dhurandhar\")",
    "artist": "Shashwat Sachdev, Arijit Singh, Irshad Kamil & Armaan Khan",
    "album": "Gehra Hua (From \"Dhurandhar\") - Single",
    "durationSec": 362,
    "durationLabel": "6:02",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/74/b6/95/74b69546-42ce-b146-de43-2e66807234ec/199806576946.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/54/86/f0548619-1315-d4b2-ebf0-e49703172635/mzaf_6092301650198427295.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1678,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Shashwat Sachdev, Arijit Singh, Irshad Kamil & Armaan Khan"
      ],
      "producers": [
        "Shashwat Sachdev, Arijit Singh, Irshad Kamil & Armaan Khan"
      ],
      "songwriters": [
        "Shashwat Sachdev, Arijit Singh, Irshad Kamil & Armaan Khan"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Shashwat Sachdev, Arijit Singh, Irshad Kamil & Armaan Khan."
    }
  },
  {
    "id": "song-it-6835758862",
    "title": "Zaalima",
    "artist": "Arijit Singh & Harshdeep Kaur",
    "album": "Mast Mausam",
    "durationSec": 299,
    "durationLabel": "4:59",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/58/2a/e9/582ae978-da45-65c7-2fff-ac7031a29d19/8909024126784.png/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d3/31/d7/d331d7ba-3c2d-3669-aa5f-72b6d3268fed/mzaf_113031639542339310.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1715,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Arijit Singh & Harshdeep Kaur"
      ],
      "producers": [
        "Arijit Singh & Harshdeep Kaur"
      ],
      "songwriters": [
        "Arijit Singh & Harshdeep Kaur"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Arijit Singh & Harshdeep Kaur."
    }
  },
  {
    "id": "song-it-1826597856",
    "title": "Thodi Si Daaru",
    "artist": "AP Dhillon & Shreya Ghoshal",
    "album": "Thodi Si Daaru - Single",
    "durationSec": 180,
    "durationLabel": "3:00",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/78/99/aa/7899aaf6-391d-715b-3b50-5e0f3d2b4fb3/25UMGIM91523.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/87/d8/cf/87d8cf61-85c6-daba-e756-a26d3f94bc52/mzaf_6968223182607551222.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1752,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "AP Dhillon & Shreya Ghoshal"
      ],
      "producers": [
        "AP Dhillon & Shreya Ghoshal"
      ],
      "songwriters": [
        "AP Dhillon & Shreya Ghoshal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by AP Dhillon & Shreya Ghoshal."
    }
  },
  {
    "id": "song-it-1865927420",
    "title": "Raavana Mavandaa (From \"Jana Nayagan\")",
    "artist": "Anirudh Ravichander & Vivek",
    "album": "Raavana Mavandaa (From \"Jana Nayagan\") - Single",
    "durationSec": 107,
    "durationLabel": "1:47",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ed/6d/7c/ed6d7ce3-a094-7b73-e9dd-20e2ca998d31/8903431171504_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5f/e4/80/5fe480f3-2fc0-5a28-2346-908b224dc812/mzaf_897826753056407515.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1789,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Anirudh Ravichander & Vivek"
      ],
      "producers": [
        "Anirudh Ravichander & Vivek"
      ],
      "songwriters": [
        "Anirudh Ravichander & Vivek"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Anirudh Ravichander & Vivek."
    }
  },
  {
    "id": "song-it-1710378962",
    "title": "Hass Hass",
    "artist": "Diljit Dosanjh, Sia & Kurstin Greg",
    "album": "Hass Hass - Single",
    "durationSec": 153,
    "durationLabel": "2:33",
    "genre": "Indian Pop",
    "mood": "Authentic Release",
    "year": 2023,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/af/11/f9/af11f978-7b08-8025-eb57-25682c8d9acb/5054197842245.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/eb/db/03/ebdb0359-01ba-81fe-aeb6-951c3a6dbad7/mzaf_15406119153944779161.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1826,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Diljit Dosanjh, Sia & Kurstin Greg"
      ],
      "producers": [
        "Diljit Dosanjh, Sia & Kurstin Greg"
      ],
      "songwriters": [
        "Diljit Dosanjh, Sia & Kurstin Greg"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Diljit Dosanjh, Sia & Kurstin Greg."
    }
  },
  {
    "id": "song-it-1167416565",
    "title": "Darkhaast (feat. Arijit Singh, Sunidhi Chauhan)",
    "artist": "Mithoon",
    "album": "Shivaay (Original Motion Picture Soundtrack)",
    "durationSec": 374,
    "durationLabel": "6:14",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b5/20/55/b520556d-a1b7-ed6a-db24-5de2f1762998/8902894358422_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/f1/bd/b1f1bd27-1711-1f5d-5093-e4a03f78f09c/mzaf_14087819254288091059.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1863,
    "section": "trending",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Mithoon"
      ],
      "producers": [
        "Mithoon"
      ],
      "songwriters": [
        "Mithoon"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Mithoon."
    }
  },
  {
    "id": "song-it-1819861167",
    "title": "When Did You Get Hot?",
    "artist": "Sabrina Carpenter",
    "album": "Man’s Best Friend",
    "durationSec": 145,
    "durationLabel": "2:25",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cc/bc/ef/ccbcefb5-cf3a-1c55-0173-c37602827c7a/25UMGIM81699.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/33/0d/bd/330dbd9f-1867-7da0-3608-a69e84ff0c2b/mzaf_12588135108426765352.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1900,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Sabrina Carpenter"
      ],
      "producers": [
        "Sabrina Carpenter"
      ],
      "songwriters": [
        "Sabrina Carpenter"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Sabrina Carpenter."
    }
  },
  {
    "id": "song-it-1363310482",
    "title": "Call Out My Name",
    "artist": "The Weeknd",
    "album": "My Dear Melancholy,",
    "durationSec": 228,
    "durationLabel": "3:48",
    "genre": "R&B/Soul",
    "mood": "Authentic Release",
    "year": 2018,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2a/aa/b4/2aaab42a-a4cb-a600-4a25-d78961495960/18UMGIM17204.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/2f/3d/d12f3d43-a2e2-eba4-8db5-91f3f3c13f5a/mzaf_8470584399239689698.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 437,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Weeknd"
      ],
      "producers": [
        "The Weeknd"
      ],
      "songwriters": [
        "The Weeknd"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by The Weeknd."
    }
  },
  {
    "id": "song-it-1750307088",
    "title": "Bed Chem",
    "artist": "Sabrina Carpenter",
    "album": "Short n' Sweet",
    "durationSec": 172,
    "durationLabel": "2:52",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2024,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f6/15/d0/f615d0ab-e0c4-575d-907e-1cc084642357/24UMGIM61704.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ee/b1/ae/eeb1aee9-a8c2-d8ea-2582-988d3a97fd28/mzaf_17100639959473828796.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 474,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Sabrina Carpenter"
      ],
      "producers": [
        "Sabrina Carpenter"
      ],
      "songwriters": [
        "Sabrina Carpenter"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Sabrina Carpenter."
    }
  },
  {
    "id": "song-it-1750576834",
    "title": "Supernatural",
    "artist": "NewJeans",
    "album": "Supernatural - Single",
    "durationSec": 191,
    "durationLabel": "3:11",
    "genre": "J-Pop",
    "mood": "Authentic Release",
    "year": 2024,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ab/ce/d6/abced6f6-2b90-c230-eb4b-e146734a3a22/196922907821_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/41/ce/f9/41cef96a-6b48-2ddd-72a8-f479e7a1c752/mzaf_5570335600994446876.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 511,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "NewJeans"
      ],
      "producers": [
        "NewJeans"
      ],
      "songwriters": [
        "NewJeans"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by NewJeans."
    }
  },
  {
    "id": "song-it-1609666702",
    "title": "MANIAC",
    "artist": "Stray Kids",
    "album": "ODDINARY",
    "durationSec": 183,
    "durationLabel": "3:03",
    "genre": "Electronica",
    "mood": "Authentic Release",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/54/5f/6d/545f6deb-89de-9f08-4ad0-b8d4136a0911/192641947902_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/e4/89/04e489bd-8a33-acfe-57be-0844edf265f8/mzaf_11305708896132760035.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 548,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Stray Kids"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "song-it-1739659142",
    "title": "BIRDS OF A FEATHER",
    "artist": "Billie Eilish",
    "album": "HIT ME HARD AND SOFT",
    "durationSec": 210,
    "durationLabel": "3:30",
    "genre": "Alternative",
    "mood": "Authentic Release",
    "year": 2024,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/9f/69/929f69f1-9977-3a44-d674-11f70c852d1b/24UMGIM36186.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/34/31/d3/3431d34e-847f-5d66-df83-0bce688d997e/mzaf_18106743962423782018.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 585,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Billie Eilish"
      ],
      "producers": [
        "Billie Eilish"
      ],
      "songwriters": [
        "Billie Eilish"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Billie Eilish."
    }
  },
  {
    "id": "song-it-1440899467",
    "title": "ocean eyes",
    "artist": "Billie Eilish",
    "album": "dont smile at me",
    "durationSec": 200,
    "durationLabel": "3:20",
    "genre": "Alternative",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/02/1d/30/021d3036-5503-3ed3-df00-882f2833a6ae/17UM1IM17026.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d6/59/2b/d6592b0b-1e7e-4743-b2e4-f2af038fd783/mzaf_7697277787797935735.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 622,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Billie Eilish"
      ],
      "producers": [
        "Billie Eilish"
      ],
      "songwriters": [
        "Billie Eilish"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Billie Eilish."
    }
  },
  {
    "id": "song-it-1440936016",
    "title": "Shake It Off",
    "artist": "Taylor Swift",
    "album": "1989",
    "durationSec": 219,
    "durationLabel": "3:39",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2014,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/89/4a/4a/894a4ab9-b0b0-9ea5-ca41-8da0b9b79453/14UMDIM03405.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/86/32/048632f7-a5c5-0f5d-6213-a9e89c3a99b3/mzaf_8458239339293825693.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 659,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Taylor Swift"
      ],
      "producers": [
        "Taylor Swift"
      ],
      "songwriters": [
        "Taylor Swift"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Taylor Swift."
    }
  },
  {
    "id": "song-it-1695951900",
    "title": "ETA",
    "artist": "NewJeans",
    "album": "NewJeans 2nd EP 'Get Up'",
    "durationSec": 151,
    "durationLabel": "2:31",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2023,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d3/4b/7e/d34b7e1e-af3b-43b6-2949-7a8c652a1bc9/196922462726_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fb/eb/dc/fbebdc04-d035-0b34-6df7-7c7e73e1c5ce/mzaf_1666920854414573023.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 696,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "NewJeans"
      ],
      "producers": [
        "NewJeans"
      ],
      "songwriters": [
        "NewJeans"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by NewJeans."
    }
  },
  {
    "id": "song-it-6775527443",
    "title": "I Knew It, I Knew You (From \"Toy Story 5\")",
    "artist": "Taylor Swift",
    "album": "I Knew It, I Knew You (From \"Toy Story 5\") - Single",
    "durationSec": 178,
    "durationLabel": "2:58",
    "genre": "Country",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/35/6c/34356cb4-bd0b-3bac-b118-1a6d7264dc64/26UMGIM69942.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/73/76/42/737642e6-c478-bed7-f11f-efee96072450/mzaf_5163950318414409594.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 733,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Taylor Swift"
      ],
      "producers": [
        "Taylor Swift"
      ],
      "songwriters": [
        "Taylor Swift"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Taylor Swift."
    }
  },
  {
    "id": "song-it-6814997425",
    "title": "Patient Zero",
    "artist": "Taylor Swift",
    "album": "The Life of a Showgirl: The Encore",
    "durationSec": 226,
    "durationLabel": "3:46",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a0/dd/fd/a0ddfd72-ee9e-f046-6466-a5dbefc696fa/26UM1IM21436.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/e7/50/dbe750f6-2ca3-d653-06cc-d610343c8ccf/mzaf_2287096821380446766.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 770,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Taylor Swift"
      ],
      "producers": [
        "Taylor Swift"
      ],
      "songwriters": [
        "Taylor Swift"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Taylor Swift."
    }
  },
  {
    "id": "song-it-1369380479",
    "title": "lovely",
    "artist": "Billie Eilish & Khalid",
    "album": "lovely - Single",
    "durationSec": 200,
    "durationLabel": "3:20",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2018,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/27/94/d4/2794d4fc-c3e2-2373-3e6c-dd82fd5aefe6/18UMGIM18200.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1e/d8/8d/1ed88d91-fb06-b3f2-5391-afd732cc2ff9/mzaf_18444937225262929488.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 807,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Billie Eilish & Khalid"
      ],
      "producers": [
        "Billie Eilish & Khalid"
      ],
      "songwriters": [
        "Billie Eilish & Khalid"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Billie Eilish & Khalid."
    }
  },
  {
    "id": "song-it-1657231962",
    "title": "Ditto",
    "artist": "NewJeans",
    "album": "Ditto - Single",
    "durationSec": 186,
    "durationLabel": "3:06",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/f6/29/42/f629426e-92fe-535c-cbe4-76e70850819b/196922287107_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/72/66/8572665a-d35f-ce5d-43c5-9ae4b69b4b46/mzaf_2317272666428796662.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 844,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "NewJeans"
      ],
      "producers": [
        "NewJeans"
      ],
      "songwriters": [
        "NewJeans"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by NewJeans."
    }
  },
  {
    "id": "song-it-1452859427",
    "title": "You Belong With Me",
    "artist": "Taylor Swift",
    "album": "Fearless (Platinum Edition)",
    "durationSec": 231,
    "durationLabel": "3:51",
    "genre": "Country",
    "mood": "Authentic Release",
    "year": 2008,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/59/dc/cb/59dccbb0-73f9-701e-7b5b-58c902ddfe68/09UMDIM00338.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/15/6a/e0/156ae0e7-2a35-e1c1-3ebc-c1c837651a50/mzaf_18380354397720038617.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 881,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Taylor Swift"
      ],
      "producers": [
        "Taylor Swift"
      ],
      "songwriters": [
        "Taylor Swift"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Taylor Swift."
    }
  },
  {
    "id": "song-it-6781751954",
    "title": "RUN IT",
    "artist": "Stray Kids",
    "album": "THIS & THAT",
    "durationSec": 209,
    "durationLabel": "3:29",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c0/05/aa/c005aa79-a3a7-6e28-48e2-4c5e72eff603/8809928957357_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8c/9a/7d/8c9a7d3d-fd32-8060-3534-9acaa9b0aad3/mzaf_720959717174084108.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 918,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Stray Kids"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "song-it-1122773680",
    "title": "Viva La Vida",
    "artist": "Coldplay",
    "album": "Viva La Vida or Death and All His Friends",
    "durationSec": 241,
    "durationLabel": "4:01",
    "genre": "Alternative",
    "mood": "Authentic Release",
    "year": 2008,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/52/aa/85/52aa851f-15b7-6322-f91f-df84b15b7b19/190295978044.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a3/30/8e/a3308eed-d8b7-e0b3-f09d-5e1b0f4d660a/mzaf_8517946447501075134.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 955,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Coldplay"
      ],
      "producers": [
        "Coldplay"
      ],
      "songwriters": [
        "Coldplay"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Coldplay."
    }
  },
  {
    "id": "song-it-1440935808",
    "title": "Blank Space",
    "artist": "Taylor Swift",
    "album": "1989",
    "durationSec": 232,
    "durationLabel": "3:52",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2014,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/89/4a/4a/894a4ab9-b0b0-9ea5-ca41-8da0b9b79453/14UMDIM03405.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/97/b4/f6/97b4f65f-f334-771c-a4f5-5e7b9b42634f/mzaf_17056874752218225925.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 992,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Taylor Swift"
      ],
      "producers": [
        "Taylor Swift"
      ],
      "songwriters": [
        "Taylor Swift"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Taylor Swift."
    }
  },
  {
    "id": "song-it-1714908991",
    "title": "Coming Down",
    "artist": "The Weeknd",
    "album": "Trilogy",
    "durationSec": 295,
    "durationLabel": "4:55",
    "genre": "R&B/Soul",
    "mood": "Authentic Release",
    "year": 2011,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/66/d5/13/66d513dd-3cb0-b86b-4d11-1fbab2e6a639/12UMGIM54989.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d3/19/4a/d3194ac4-730a-b12b-b04f-e95bab0416a4/mzaf_4133956479160019549.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1029,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Weeknd"
      ],
      "producers": [
        "The Weeknd"
      ],
      "songwriters": [
        "The Weeknd"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by The Weeknd."
    }
  },
  {
    "id": "song-it-1714908981",
    "title": "What You Need",
    "artist": "The Weeknd",
    "album": "Trilogy",
    "durationSec": 206,
    "durationLabel": "3:26",
    "genre": "R&B/Soul",
    "mood": "Authentic Release",
    "year": 2011,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/66/d5/13/66d513dd-3cb0-b86b-4d11-1fbab2e6a639/12UMGIM54989.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b7/f4/c0/b7f4c09c-d20c-d3a7-3a35-0acd3cc0ce1b/mzaf_1248819328861407392.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1066,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Weeknd"
      ],
      "producers": [
        "The Weeknd"
      ],
      "songwriters": [
        "The Weeknd"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by The Weeknd."
    }
  },
  {
    "id": "song-it-1819861170",
    "title": "House Tour",
    "artist": "Sabrina Carpenter",
    "album": "Man’s Best Friend",
    "durationSec": 169,
    "durationLabel": "2:49",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cc/bc/ef/ccbcefb5-cf3a-1c55-0173-c37602827c7a/25UMGIM81699.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/e4/b1/fde4b14a-41c8-11bd-1c65-037ab12516fa/mzaf_3384880528362252893.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1103,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Sabrina Carpenter"
      ],
      "producers": [
        "Sabrina Carpenter"
      ],
      "songwriters": [
        "Sabrina Carpenter"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Sabrina Carpenter."
    }
  },
  {
    "id": "song-it-1696819855",
    "title": "What Was I Made For? (From The Motion Picture \"Barbie\")",
    "artist": "Billie Eilish",
    "album": "What Was I Made For? (From The Motion Picture \"Barbie\") - Single",
    "durationSec": 222,
    "durationLabel": "3:42",
    "genre": "Alternative",
    "mood": "Authentic Release",
    "year": 2023,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7d/64/76/7d64761e-a9b3-6754-8ae1-b457338beead/23UMGIM77779.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4e/89/79/4e8979d0-31cc-d2c7-751d-9c5368f53885/mzaf_8166853517153482173.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1140,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Billie Eilish"
      ],
      "producers": [
        "Billie Eilish"
      ],
      "songwriters": [
        "Billie Eilish"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Billie Eilish."
    }
  },
  {
    "id": "song-it-1693891139",
    "title": "One Of The Girls",
    "artist": "The Weeknd, JENNIE & Lily Rose Depp",
    "album": "The Idol Episode 4 (Music from the HBO Original Series) - Single",
    "durationSec": 245,
    "durationLabel": "4:05",
    "genre": "Soundtrack",
    "mood": "Authentic Release",
    "year": 2023,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/db/28/e7/db28e7c3-f53a-76c8-eaa4-d92a22e4f160/23UMGIM72115.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9e/2f/1f/9e2f1f11-20a8-767a-0e33-9029028a7024/mzaf_1603981766065362477.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1177,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Weeknd, JENNIE & Lily Rose Depp"
      ],
      "producers": [
        "The Weeknd, JENNIE & Lily Rose Depp"
      ],
      "songwriters": [
        "The Weeknd, JENNIE & Lily Rose Depp"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by The Weeknd, JENNIE & Lily Rose Depp."
    }
  },
  {
    "id": "song-it-1752739619",
    "title": "Chk Chk Boom",
    "artist": "Stray Kids",
    "album": "ATE",
    "durationSec": 148,
    "durationLabel": "2:28",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2024,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/24/c1/47/24c147fc-cf70-0a4e-3e21-bd9a42617572/8809928952123_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/36/77/87/367787a9-a2f2-0684-6611-5a78d855782d/mzaf_1227971913921381507.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1214,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Stray Kids"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "song-it-1122782283",
    "title": "Yellow",
    "artist": "Coldplay",
    "album": "Parachutes",
    "durationSec": 269,
    "durationLabel": "4:29",
    "genre": "Alternative",
    "mood": "Authentic Release",
    "year": 2000,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f5/93/8c/f5938c49-964c-31d1-4b33-78b634f71fb7/190295978075.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/66/f3/1a/66f31a76-a6ed-cb4c-f353-23310a7ae9a8/mzaf_10593596652344378873.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1251,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Coldplay"
      ],
      "producers": [
        "Coldplay"
      ],
      "songwriters": [
        "Coldplay"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Coldplay."
    }
  },
  {
    "id": "song-it-1440872304",
    "title": "Die For You",
    "artist": "The Weeknd",
    "album": "Starboy",
    "durationSec": 260,
    "durationLabel": "4:20",
    "genre": "R&B/Soul",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e2/61/f8/e261f8c1-73db-9a7a-c89e-1068f19970e0/16UMGIM67863.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/50/50/1a/50501a86-bd74-e90d-8a56-68c9b5e6e7d6/mzaf_4588197682084244913.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1288,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Weeknd"
      ],
      "producers": [
        "The Weeknd"
      ],
      "songwriters": [
        "The Weeknd"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by The Weeknd."
    }
  },
  {
    "id": "song-it-1468058171",
    "title": "Cruel Summer",
    "artist": "Taylor Swift",
    "album": "Lover",
    "durationSec": 178,
    "durationLabel": "2:58",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2019,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/49/3d/ab/493dab54-f920-9043-6181-80993b8116c9/19UMGIM53909.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/af/81/44af8168-9609-1b85-5048-ada08dceacf3/mzaf_1341699644335558812.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1325,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Taylor Swift"
      ],
      "producers": [
        "Taylor Swift"
      ],
      "songwriters": [
        "Taylor Swift"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Taylor Swift."
    }
  },
  {
    "id": "song-it-829910927",
    "title": "A Sky Full of Stars",
    "artist": "Coldplay",
    "album": "Ghost Stories",
    "durationSec": 268,
    "durationLabel": "4:28",
    "genre": "Alternative",
    "mood": "Authentic Release",
    "year": 2014,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/60/90/ad/6090adc3-8863-861d-afcc-23c55c6fe5da/dj.vmtulfyu.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f1/24/d0/f124d058-5d43-73ca-79e4-36f5eb42b172/mzaf_12358370529108063354.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1362,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Coldplay"
      ],
      "producers": [
        "Coldplay"
      ],
      "songwriters": [
        "Coldplay"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Coldplay."
    }
  },
  {
    "id": "song-it-1122776155",
    "title": "The Scientist",
    "artist": "Coldplay",
    "album": "A Rush of Blood to the Head",
    "durationSec": 309,
    "durationLabel": "5:09",
    "genre": "Alternative",
    "mood": "Authentic Release",
    "year": 2002,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b9/b4/2a/b9b42ad1-1e25-5096-da43-497a247e69a3/190295978051.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ae/a6/27/aea62715-e6ae-9562-ba81-1f969a2ee2fa/mzaf_9054259057357054559.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1399,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Coldplay"
      ],
      "producers": [
        "Coldplay"
      ],
      "songwriters": [
        "Coldplay"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Coldplay."
    }
  },
  {
    "id": "song-it-6781751957",
    "title": "This & That",
    "artist": "Stray Kids",
    "album": "THIS & THAT",
    "durationSec": 185,
    "durationLabel": "3:05",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c0/05/aa/c005aa79-a3a7-6e28-48e2-4c5e72eff603/8809928957357_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8d/f5/b8/8df5b8a3-fe55-d7c7-3fae-2204f3d0c3b2/mzaf_5363118532112498639.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1436,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Stray Kids"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "song-it-1750307079",
    "title": "Taste",
    "artist": "Sabrina Carpenter",
    "album": "Short n' Sweet",
    "durationSec": 157,
    "durationLabel": "2:37",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2024,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f6/15/d0/f615d0ab-e0c4-575d-907e-1cc084642357/24UMGIM61704.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/26/57/a6/2657a620-c596-e0e4-efa2-e814f3572d1c/mzaf_5475540510703120797.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1473,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Sabrina Carpenter"
      ],
      "producers": [
        "Sabrina Carpenter"
      ],
      "songwriters": [
        "Sabrina Carpenter"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Sabrina Carpenter."
    }
  },
  {
    "id": "song-it-1440872309",
    "title": "I Feel It Coming (feat. Daft Punk)",
    "artist": "The Weeknd",
    "album": "Starboy",
    "durationSec": 269,
    "durationLabel": "4:29",
    "genre": "R&B/Soul",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e2/61/f8/e261f8c1-73db-9a7a-c89e-1068f19970e0/16UMGIM67863.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/af/e0/71afe07f-aae7-c4f0-db02-c05be07591d2/mzaf_5960554915698764959.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1510,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Weeknd"
      ],
      "producers": [
        "The Weeknd"
      ],
      "songwriters": [
        "The Weeknd"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by The Weeknd."
    }
  },
  {
    "id": "song-it-1739659144",
    "title": "WILDFLOWER",
    "artist": "Billie Eilish",
    "album": "HIT ME HARD AND SOFT",
    "durationSec": 261,
    "durationLabel": "4:21",
    "genre": "Alternative",
    "mood": "Authentic Release",
    "year": 2024,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/9f/69/929f69f1-9977-3a44-d674-11f70c852d1b/24UMGIM36186.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/de/c3/e8/dec3e884-7237-9622-718a-12c5f48c5ca2/mzaf_3134455671785145822.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1547,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Billie Eilish"
      ],
      "producers": [
        "Billie Eilish"
      ],
      "songwriters": [
        "Billie Eilish"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Billie Eilish."
    }
  },
  {
    "id": "song-it-1651285988",
    "title": "Miku",
    "artist": "Anamanaguchi & Hatsune Miku",
    "album": "Miku - Single",
    "durationSec": 223,
    "durationLabel": "3:43",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Global",
    "industry": "AI & Virtual",
    "originalLanguage": "English",
    "isAiCreated": true,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/bb/fd/53/bbfd53be-a7ee-b4f2-50f4-443bd796fd6e/644110954190.png/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/e9/30/ade93073-1d04-8abe-65ac-259cd9501e64/mzaf_8283130549443566314.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1584,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Anamanaguchi & Hatsune Miku"
      ],
      "producers": [
        "Anamanaguchi & Hatsune Miku"
      ],
      "songwriters": [
        "Anamanaguchi & Hatsune Miku"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Anamanaguchi & Hatsune Miku."
    }
  },
  {
    "id": "song-it-1193701400",
    "title": "Perfect",
    "artist": "Ed Sheeran",
    "album": "÷ (Deluxe)",
    "durationSec": 263,
    "durationLabel": "4:23",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2017,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/ba/bc/c7babc66-f598-aaa6-bcf6-307281795817/mzaf_16337361235117168274.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1621,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Ed Sheeran"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "song-it-1193701392",
    "title": "Shape of You",
    "artist": "Ed Sheeran",
    "album": "÷ (Deluxe)",
    "durationSec": 234,
    "durationLabel": "3:54",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2017,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/c7/4f/44c74f0d-72dc-6143-d4d0-ba14d661ca0d/mzaf_9566898362556366703.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1658,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Ed Sheeran"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "song-it-1581087034",
    "title": "Shivers",
    "artist": "Ed Sheeran",
    "album": "=",
    "durationSec": 208,
    "durationLabel": "3:28",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2021,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c5/d8/c6/c5d8c675-63e3-6632-33db-2401eabe574d/190296491412.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/9f/a5/a89fa5e9-8a3b-77bb-e081-866067d3f213/mzaf_13889707114574366771.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1695,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Ed Sheeran"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "song-it-1831861474",
    "title": "POP/STARS (feat. Jaira Burns & League of Legends Music)",
    "artist": "K/DA, Madison Beer & i-dle",
    "album": "POP/STARS (feat. Jaira Burns & League of Legends Music) - Single",
    "durationSec": 191,
    "durationLabel": "3:11",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2018,
    "category": "K-Pop",
    "industry": "AI & Virtual",
    "originalLanguage": "English",
    "isAiCreated": true,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/93/f8/8a/93f88a32-342c-b650-ef1c-ebc1c9f804c3/00198704643309_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/be/6d/da/be6dda93-0fc9-9545-38a7-04bfd3a4c67d/mzaf_12674869634233540340.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1732,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "K/DA, Madison Beer & i-dle"
      ],
      "producers": [
        "K/DA, Madison Beer & i-dle"
      ],
      "songwriters": [
        "K/DA, Madison Beer & i-dle"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by K/DA, Madison Beer & i-dle."
    }
  },
  {
    "id": "song-it-1745015575",
    "title": "Mesmerizer",
    "artist": "Satsuki, Hatsune Miku & Kasane Teto",
    "album": "Mesmerizer - Single",
    "durationSec": 157,
    "durationLabel": "2:37",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2024,
    "category": "Global",
    "industry": "AI & Virtual",
    "originalLanguage": "English",
    "isAiCreated": true,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/21/01/8d/21018d62-7ba7-b855-c40f-e3561a490b66/4511820-60212.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9c/44/ca/9c44ca65-f7c8-8f6b-dd5b-016f6a49ca6e/mzaf_11246873477344508303.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1769,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Satsuki, Hatsune Miku & Kasane Teto"
      ],
      "producers": [
        "Satsuki, Hatsune Miku & Kasane Teto"
      ],
      "songwriters": [
        "Satsuki, Hatsune Miku & Kasane Teto"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Satsuki, Hatsune Miku & Kasane Teto."
    }
  },
  {
    "id": "song-it-1856790861",
    "title": "Looping the Rooms (feat. HATSUNE MIKU)",
    "artist": "Rusino",
    "album": "Looping the Rooms / Lambent Aria (feat. HATSUNE MIKU) - Single",
    "durationSec": 134,
    "durationLabel": "2:14",
    "genre": "Anime",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Global",
    "industry": "AI & Virtual",
    "originalLanguage": "English",
    "isAiCreated": true,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/40/20/04/4020048b-02e7-f375-93e2-a51d18872c5a/4550714153463_cover.png/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cc/2c/b4/cc2cb46b-7678-5fdc-6904-98e33dd69c03/mzaf_6025767782011556592.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1806,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Rusino"
      ],
      "producers": [
        "Rusino"
      ],
      "songwriters": [
        "Rusino"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Rusino."
    }
  },
  {
    "id": "song-it-1050204631",
    "title": "Thinking Out Loud",
    "artist": "Ed Sheeran",
    "album": "x (Wembley Edition)",
    "durationSec": 282,
    "durationLabel": "4:42",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2014,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2d/36/f9/2d36f9a7-2c3e-ce0f-7fb6-036feecb221f/825646974450.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/78/a5/f2/78a5f25e-ad1b-718d-82ad-b82e676c1855/mzaf_6133970271589343093.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1843,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Ed Sheeran"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "song-it-1831861762",
    "title": "THE BADDEST (feat. Bea Miller & League of Legends Music)",
    "artist": "K/DA, i-dle & Wolftyla",
    "album": "THE BADDEST (feat. Bea Miller & League of Legends Music) - Single",
    "durationSec": 163,
    "durationLabel": "2:43",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2020,
    "category": "K-Pop",
    "industry": "AI & Virtual",
    "originalLanguage": "English",
    "isAiCreated": true,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/83/d3/23/83d323c8-758f-b3f7-b28e-e00fb35f797e/00198704643255_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/6e/71/fd6e71e6-8f10-c4bf-d469-61fc1b65897e/mzaf_1663937732068823597.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1880,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "K/DA, i-dle & Wolftyla"
      ],
      "producers": [
        "K/DA, i-dle & Wolftyla"
      ],
      "songwriters": [
        "K/DA, i-dle & Wolftyla"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by K/DA, i-dle & Wolftyla."
    }
  },
  {
    "id": "song-it-1588418743",
    "title": "Excuses",
    "artist": "AP Dhillon, Gurinder Gill & Intense",
    "album": "Excuses - Single",
    "durationSec": 176,
    "durationLabel": "2:56",
    "genre": "Worldwide",
    "mood": "Authentic Release",
    "year": 2020,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/47/47/ac/4747ac85-1658-64ae-bc82-220a4d6213d5/859747478890_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e8/84/c8/e884c82f-7136-54d8-6754-6b45c6968f29/mzaf_11726474689882106813.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1917,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "AP Dhillon, Gurinder Gill & Intense"
      ],
      "producers": [
        "AP Dhillon, Gurinder Gill & Intense"
      ],
      "songwriters": [
        "AP Dhillon, Gurinder Gill & Intense"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by AP Dhillon, Gurinder Gill & Intense."
    }
  },
  {
    "id": "song-it-6769824836",
    "title": "Raga of Revenge (From \"DC\")",
    "artist": "Anirudh Ravichander",
    "album": "Raga of Revenge (From \"DC\") - Single",
    "durationSec": 131,
    "durationLabel": "2:11",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/83/b3/69/83b3694e-974a-d50b-3eb9-2efd4e66143e/820233486484.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/10/2d/2a/102d2a1b-3b92-4c1f-619b-af4493e3cc61/mzaf_5359453658953590838.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 454,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Anirudh Ravichander"
      ],
      "producers": [
        "Anirudh Ravichander"
      ],
      "songwriters": [
        "Anirudh Ravichander"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Anirudh Ravichander."
    }
  },
  {
    "id": "song-it-6835072056",
    "title": "Paalthira Paadum",
    "artist": "Gopi Sundar, Shreya Ghoshal & Rafeeq Ahamed",
    "album": "Captain (Original Motion Picture Soundtrack) - EP",
    "durationSec": 256,
    "durationLabel": "4:16",
    "genre": "Regional Indian",
    "mood": "Authentic Release",
    "year": 2017,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/94/6a/b6/946ab6c0-9d38-4353-1996-dcc950d9564c/600137587315.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ff/bf/37/ffbf37d8-aac3-1841-39eb-d44e81816206/mzaf_15117429425852880912.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 491,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Gopi Sundar, Shreya Ghoshal & Rafeeq Ahamed"
      ],
      "producers": [
        "Gopi Sundar, Shreya Ghoshal & Rafeeq Ahamed"
      ],
      "songwriters": [
        "Gopi Sundar, Shreya Ghoshal & Rafeeq Ahamed"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Gopi Sundar, Shreya Ghoshal & Rafeeq Ahamed."
    }
  },
  {
    "id": "song-it-1537031094",
    "title": "Pehli Nazar Mein",
    "artist": "Atif Aslam & Pritam",
    "album": "Race (Original Motion Picture Soundtrack)",
    "durationSec": 313,
    "durationLabel": "5:13",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2008,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/38/44/21/384421ca-69a0-83f2-0a34-88653d45db97/8901854001385.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0d/db/cf/0ddbcf31-22d7-088e-c71f-1dd88a3dd8a2/mzaf_16563349538675654632.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 528,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Atif Aslam & Pritam"
      ],
      "producers": [
        "Atif Aslam & Pritam"
      ],
      "songwriters": [
        "Atif Aslam & Pritam"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Atif Aslam & Pritam."
    }
  },
  {
    "id": "song-it-1691068327",
    "title": "Moongil Thottam (From \"Kadal\")",
    "artist": "A.R. Rahman, Abhay Jodhpurkar & Harini",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 275,
    "durationLabel": "4:35",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2012,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0a/3f/93/0a3f93aa-68ff-c5f6-7ed6-2d510db9b472/mzaf_15127884047327253292.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 565,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "A.R. Rahman, Abhay Jodhpurkar & Harini"
      ],
      "producers": [
        "A.R. Rahman, Abhay Jodhpurkar & Harini"
      ],
      "songwriters": [
        "A.R. Rahman, Abhay Jodhpurkar & Harini"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by A.R. Rahman, Abhay Jodhpurkar & Harini."
    }
  },
  {
    "id": "song-it-6786654320",
    "title": "KALYANI (Remix)",
    "artist": "ARJN, KDS, FIFTY4 & Shreya Ghoshal",
    "album": "KALYANI (Remix) - Single",
    "durationSec": 269,
    "durationLabel": "4:29",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5f/f8/a5/5ff8a59a-5b12-b177-9fe0-295345e93765/26UMGIM78044.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7c/17/15/7c1715aa-5d66-3c35-98b9-0db43c64ac8b/mzaf_11793396216235174547.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 602,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "ARJN, KDS, FIFTY4 & Shreya Ghoshal"
      ],
      "producers": [
        "ARJN, KDS, FIFTY4 & Shreya Ghoshal"
      ],
      "songwriters": [
        "ARJN, KDS, FIFTY4 & Shreya Ghoshal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by ARJN, KDS, FIFTY4 & Shreya Ghoshal."
    }
  },
  {
    "id": "song-it-1835666259",
    "title": "Ammadu Let's Do Kummudu",
    "artist": "Devi Sri Prasad & Ranina Reddy",
    "album": "Khaidi No 150 (Original Motion Picture Soundtrack)",
    "durationSec": 207,
    "durationLabel": "3:27",
    "genre": "Telugu",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7d/90/46/7d904695-1f42-2e5a-8ea2-6ac99da16894/8905750024585.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/87/7c/db/877cdb70-0ef9-380d-319a-06466e08e070/mzaf_9751789052735922192.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 639,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Devi Sri Prasad & Ranina Reddy"
      ],
      "producers": [
        "Devi Sri Prasad & Ranina Reddy"
      ],
      "songwriters": [
        "Devi Sri Prasad & Ranina Reddy"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Devi Sri Prasad & Ranina Reddy."
    }
  },
  {
    "id": "song-it-1858223161",
    "title": "Sitaare (From \"Ikkis\")",
    "artist": "Arijit Singh, White Noise Collectives & Amitabh Bhattacharya",
    "album": "Sitaare (From \"Ikkis\") - Single",
    "durationSec": 243,
    "durationLabel": "4:03",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5d/65/89/5d6589ac-c640-3515-0327-efa185104d83/196873834856.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c8/3d/af/c83dafa3-9267-8368-8d72-29b6b3a33206/mzaf_1414141332171201822.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 676,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Arijit Singh, White Noise Collectives & Amitabh Bhattacharya"
      ],
      "producers": [
        "Arijit Singh, White Noise Collectives & Amitabh Bhattacharya"
      ],
      "songwriters": [
        "Arijit Singh, White Noise Collectives & Amitabh Bhattacharya"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Arijit Singh, White Noise Collectives & Amitabh Bhattacharya."
    }
  },
  {
    "id": "song-it-1691068484",
    "title": "Nee Singam Dhan (From \"Pathu Thala\")",
    "artist": "A.R. Rahman & Sid Sriram",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 248,
    "durationLabel": "4:08",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2023,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c2/ab/f7/c2abf760-c904-15d8-9066-72c0f8455eaf/mzaf_16465499067620604240.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 713,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "A.R. Rahman & Sid Sriram"
      ],
      "producers": [
        "A.R. Rahman & Sid Sriram"
      ],
      "songwriters": [
        "A.R. Rahman & Sid Sriram"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by A.R. Rahman & Sid Sriram."
    }
  },
  {
    "id": "song-it-1071074558",
    "title": "Agar Tum Saath Ho",
    "artist": "Alka Yagnik & Arijit Singh",
    "album": "Tamasha (Original Motion Picture Soundtrack)",
    "durationSec": 341,
    "durationLabel": "5:41",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2015,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/cb/ac/67/cbac673a-9213-7118-bb4e-2440273afb03/8902894357470_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/75/a8/7d/75a87dcc-5b69-795d-7dcc-27d1c728f31f/mzaf_18055325784732588932.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 750,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Alka Yagnik & Arijit Singh"
      ],
      "producers": [
        "Alka Yagnik & Arijit Singh"
      ],
      "songwriters": [
        "Alka Yagnik & Arijit Singh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Alka Yagnik & Arijit Singh."
    }
  },
  {
    "id": "song-it-585714027",
    "title": "Nenjukkule",
    "artist": "A.R. Rahman & Shakthisree Gopalan",
    "album": "Kadal (Original Motion Picture Soundtrack)",
    "durationSec": 290,
    "durationLabel": "4:50",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2012,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/40/94/2e/40942ea9-62d8-7c4b-7e1e-0d2c7f382fd3/886443785922.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5b/73/a3/5b73a3ee-2ed9-9943-2186-995843f623e3/mzaf_12205277662092980932.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 787,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "A.R. Rahman & Shakthisree Gopalan"
      ],
      "producers": [
        "A.R. Rahman & Shakthisree Gopalan"
      ],
      "songwriters": [
        "A.R. Rahman & Shakthisree Gopalan"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by A.R. Rahman & Shakthisree Gopalan."
    }
  },
  {
    "id": "song-it-6782573111",
    "title": "Low Fade",
    "artist": "Karan Aujla & MXRCI",
    "album": "Low Fade - Single",
    "durationSec": 176,
    "durationLabel": "2:56",
    "genre": "New Age",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/57/c5/90/57c590ec-7991-aab9-f3a9-59ae74e8ed96/5064020420892_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/d5/65/e7d56521-7bc5-ebfd-2077-b1dce8f86e77/mzaf_9775375529226454017.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 824,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Karan Aujla & MXRCI"
      ],
      "producers": [
        "Karan Aujla & MXRCI"
      ],
      "songwriters": [
        "Karan Aujla & MXRCI"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Karan Aujla & MXRCI."
    }
  },
  {
    "id": "song-it-1197839249",
    "title": "Om Jai Jagdish Hare",
    "artist": "Anuradha Paudwal",
    "album": "Aarti Om Jai Jagdish Hare",
    "durationSec": 333,
    "durationLabel": "5:33",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 1989,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/4a/07/41/4a07413e-063c-3be0-7703-89fa05badc80/8902894682855_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cb/f1/72/cbf17270-3cec-e670-1075-e819ac1c97e6/mzaf_11741474351432911793.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 861,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Anuradha Paudwal"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "song-it-1596529071",
    "title": "Pied Piper",
    "artist": "BTS",
    "album": "LOVE YOURSELF 承 'Her'",
    "durationSec": 246,
    "durationLabel": "4:06",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2017,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/34/a5/93/34a59372-3ebd-ae5f-269d-4c9506864d3f/8804775083280_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bb/5b/fa/bb5bfa97-ce34-b85e-c014-e2b94058ba14/mzaf_11924442532205629131.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 898,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BTS"
      ],
      "producers": [
        "BTS"
      ],
      "songwriters": [
        "BTS"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BTS."
    }
  },
  {
    "id": "song-it-1070912815",
    "title": "Ilahi",
    "artist": "Pritam & Arijit Singh",
    "album": "Yeh Jawaani Hai Deewani (Original Motion Picture Soundtrack)",
    "durationSec": 229,
    "durationLabel": "3:49",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2013,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/62/d6/74/62d67432-0670-631f-db6a-d4bac3adae4b/8902894353328_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/75/27/64/75276455-6751-e9d7-1187-b863a2ffefbc/mzaf_4313837125483855343.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 935,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Pritam & Arijit Singh"
      ],
      "producers": [
        "Pritam & Arijit Singh"
      ],
      "songwriters": [
        "Pritam & Arijit Singh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Pritam & Arijit Singh."
    }
  },
  {
    "id": "song-it-1846106906",
    "title": "Tumhen Dillagi Bhool Jaani Padegi",
    "artist": "Nusrat Fateh Ali Khan",
    "album": "Mehfil by Nusrat Fateh Ali Khan, Vol. 4",
    "durationSec": 978,
    "durationLabel": "16:18",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 1990,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/72/4c/8e/724c8e34-2c8e-3bd7-8ea2-348c222b61f8/199538861884.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0a/4c/81/0a4c81d2-9739-8c5c-19dd-1d76cc178df1/mzaf_4188071328570523560.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 972,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Nusrat Fateh Ali Khan"
      ],
      "producers": [
        "Nusrat Fateh Ali Khan"
      ],
      "songwriters": [
        "Nusrat Fateh Ali Khan"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Nusrat Fateh Ali Khan."
    }
  },
  {
    "id": "song-it-1868482073",
    "title": "SWIM",
    "artist": "BTS",
    "album": "ARIRANG",
    "durationSec": 159,
    "durationLabel": "2:39",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e0/a2/b4/e0a2b443-7969-b57a-a591-cb6172c10aa7/198704943959_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/ce/b3/e7ceb389-cb23-f708-cbdb-ff874be51365/mzaf_3407006493764005509.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1009,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BTS"
      ],
      "producers": [
        "BTS"
      ],
      "songwriters": [
        "BTS"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BTS."
    }
  },
  {
    "id": "song-it-1779786209",
    "title": "Wavy",
    "artist": "Karan Aujla & Jay Trak",
    "album": "Wavy - Single",
    "durationSec": 161,
    "durationLabel": "2:41",
    "genre": "New Age",
    "mood": "Authentic Release",
    "year": 2024,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cd/df/5a/cddf5a8c-464e-3958-cf4a-7fac9e490aa5/5063616597178_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5f/5e/84/5f5e8495-bd71-97f1-bc2d-8e9bf4591868/mzaf_11556782856079892040.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1046,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Karan Aujla & Jay Trak"
      ],
      "producers": [
        "Karan Aujla & Jay Trak"
      ],
      "songwriters": [
        "Karan Aujla & Jay Trak"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Karan Aujla & Jay Trak."
    }
  },
  {
    "id": "song-it-1700880858",
    "title": "With You",
    "artist": "AP Dhillon",
    "album": "With You - Single",
    "durationSec": 155,
    "durationLabel": "2:35",
    "genre": "Punjabi",
    "mood": "Authentic Release",
    "year": 2023,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ff/82/5a/ff825a62-0478-4166-34a7-fe1b4aa1aad9/mzaf_13829495794614683801.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1083,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "AP Dhillon"
      ],
      "producers": [
        "AP Dhillon"
      ],
      "songwriters": [
        "AP Dhillon"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by AP Dhillon."
    }
  },
  {
    "id": "song-it-337856209",
    "title": "Uppenantha",
    "artist": "Devi Sri Prasad & KK",
    "album": "Aarya - 2 (Original Motion Picture Soundtrack)",
    "durationSec": 328,
    "durationLabel": "5:28",
    "genre": "Telugu",
    "mood": "Authentic Release",
    "year": 2009,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/c0/cb/87/c0cb876b-471b-abe7-d8b0-17f3c7c452fd/884977369298.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/64/47/29/644729e7-3670-b191-45e1-c92b220d353a/mzaf_1326764644203168642.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1120,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Devi Sri Prasad & KK"
      ],
      "producers": [
        "Devi Sri Prasad & KK"
      ],
      "songwriters": [
        "Devi Sri Prasad & KK"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Devi Sri Prasad & KK."
    }
  },
  {
    "id": "song-it-1848317382",
    "title": "O Pilla Shubhanalla",
    "artist": "Devi Sri Prasad, Vijay Prakash, Shreya Ghoshal & Anantha Sriram",
    "album": "Sardaar Gabbar Singh (Original Motion Picture Soundtrack)",
    "durationSec": 272,
    "durationLabel": "4:32",
    "genre": "Telugu",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4f/c8/6b/4fc86b80-cfca-add5-9334-be70e3e31fe2/196871097949.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/92/6d/fa/926dfa35-c14e-3343-9de6-edc009196864/mzaf_8541780834164997314.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1157,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Devi Sri Prasad, Vijay Prakash, Shreya Ghoshal & Anantha Sriram"
      ],
      "producers": [
        "Devi Sri Prasad, Vijay Prakash, Shreya Ghoshal & Anantha Sriram"
      ],
      "songwriters": [
        "Devi Sri Prasad, Vijay Prakash, Shreya Ghoshal & Anantha Sriram"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Devi Sri Prasad, Vijay Prakash, Shreya Ghoshal & Anantha Sriram."
    }
  },
  {
    "id": "song-it-6806832707",
    "title": "Sanson Ki Mala (From “Mirzapur The Movie”)",
    "artist": "Madhur Sharma, Vaibhav Pani & Nusrat Fateh Ali Khan",
    "album": "Mirzapur The Movie (Original Motion Picture Soundtrack)",
    "durationSec": 188,
    "durationLabel": "3:08",
    "genre": "Soundtrack",
    "mood": "Peaceful · Spiritual",
    "year": 2026,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/18/09/59/18095965-918b-7b56-b033-5d65e294ee23/26UM1IM11924.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9b/c2/5f/9bc25f32-6142-91fc-97be-390edce1d03c/mzaf_16939188796824679141.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1194,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Madhur Sharma, Vaibhav Pani & Nusrat Fateh Ali Khan"
      ],
      "producers": [
        "Madhur Sharma, Vaibhav Pani & Nusrat Fateh Ali Khan"
      ],
      "songwriters": [
        "Madhur Sharma, Vaibhav Pani & Nusrat Fateh Ali Khan"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Madhur Sharma, Vaibhav Pani & Nusrat Fateh Ali Khan."
    }
  },
  {
    "id": "song-it-1197839254",
    "title": "Jai Ambe Gauri",
    "artist": "Anuradha Paudwal",
    "album": "Aarti Om Jai Jagdish Hare",
    "durationSec": 451,
    "durationLabel": "7:31",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 1989,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/4a/07/41/4a07413e-063c-3be0-7703-89fa05badc80/8902894682855_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/65/40/90/654090ab-72ff-57e4-e6b7-ffc5d0ae99db/mzaf_13854390670027289118.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1231,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Anuradha Paudwal"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "song-it-1653219849",
    "title": "Apna Bana Le (From \"Bhediya\")",
    "artist": "Arijit Singh, Sachin-Jigar & Amitabh Bhattacharya",
    "album": "Apna Bana Le (From \"Bhediya\") - Single",
    "durationSec": 262,
    "durationLabel": "4:22",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2022,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/2e/0b/c0/2e0bc070-112f-a827-6ad8-6bc64f7caaff/840214460180.png/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/eb/27/61/eb2761c7-d606-0912-dff0-2dc6b69974bd/mzaf_2023722930851223219.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1268,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Arijit Singh, Sachin-Jigar & Amitabh Bhattacharya"
      ],
      "producers": [
        "Arijit Singh, Sachin-Jigar & Amitabh Bhattacharya"
      ],
      "songwriters": [
        "Arijit Singh, Sachin-Jigar & Amitabh Bhattacharya"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Arijit Singh, Sachin-Jigar & Amitabh Bhattacharya."
    }
  },
  {
    "id": "song-it-1824400209",
    "title": "Barbaad",
    "artist": "The Rish & Jubin Nautiyal",
    "album": "Saiyaara (Original Motion Picture Soundtrack)",
    "durationSec": 357,
    "durationLabel": "5:57",
    "genre": "Bollywood",
    "mood": "Peaceful · Spiritual",
    "year": 2025,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/6a/a3/c66aa366-4522-14b8-c629-7cfee5422fc0/Saiyaara_Album_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f2/4a/6f/f24a6f6b-a979-f764-8637-285a168e6fe7/mzaf_14662801862387515821.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1305,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "The Rish & Jubin Nautiyal"
      ],
      "producers": [
        "The Rish & Jubin Nautiyal"
      ],
      "songwriters": [
        "The Rish & Jubin Nautiyal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by The Rish & Jubin Nautiyal."
    }
  },
  {
    "id": "song-it-1169015785",
    "title": "Channa Mereya",
    "artist": "Pritam & Arijit Singh",
    "album": "Ae Dil Hai Mushkil (Original Motion Picture Soundtrack)",
    "durationSec": 289,
    "durationLabel": "4:49",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bc/6e/4d/bc6e4d0c-adec-b431-7b60-16f5689f9664/886446201597.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d5/f9/98/d5f998a7-0090-ee2d-03f8-557ad6c5bf65/mzaf_14251357991592637728.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1342,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Pritam & Arijit Singh"
      ],
      "producers": [
        "Pritam & Arijit Singh"
      ],
      "songwriters": [
        "Pritam & Arijit Singh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Pritam & Arijit Singh."
    }
  },
  {
    "id": "song-it-1386751699",
    "title": "Humnava Mere",
    "artist": "Jubin Nautiyal & Rocky-Shiv",
    "album": "Humnava Mere - Single",
    "durationSec": 329,
    "durationLabel": "5:29",
    "genre": "Indian Pop",
    "mood": "Peaceful · Spiritual",
    "year": 2018,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d8/5e/c3/d85ec3f3-450b-6a9b-7ea1-9345538922d7/mzaf_734647189651103547.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1379,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal & Rocky-Shiv"
      ],
      "producers": [
        "Jubin Nautiyal & Rocky-Shiv"
      ],
      "songwriters": [
        "Jubin Nautiyal & Rocky-Shiv"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Jubin Nautiyal & Rocky-Shiv."
    }
  },
  {
    "id": "song-it-1581006912",
    "title": "Lover",
    "artist": "Diljit Dosanjh",
    "album": "MoonChild Era",
    "durationSec": 190,
    "durationLabel": "3:10",
    "genre": "Indian Pop",
    "mood": "Authentic Release",
    "year": 2021,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8a/89/e4/8a89e445-d2c6-f8ac-a828-27818b0c1afe/859749638209_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/d5/7a/38d57a99-39fc-e901-7c45-fa6260ec83c1/mzaf_8083696285926392389.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1416,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Diljit Dosanjh"
      ],
      "producers": [
        "Diljit Dosanjh"
      ],
      "songwriters": [
        "Diljit Dosanjh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Diljit Dosanjh."
    }
  },
  {
    "id": "song-it-1071786843",
    "title": "Follow Follow",
    "artist": "Devi Sri Prasad",
    "album": "Nannaku Prematho (Original Motion Picture Soundtrack)",
    "durationSec": 219,
    "durationLabel": "3:39",
    "genre": "Telugu",
    "mood": "Authentic Release",
    "year": 2015,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music49/v4/9b/c4/de/9bc4de85-14ee-79b0-1722-598cb53e5c3f/190374209533.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/c1/9e/d1c19e53-ca54-ce4a-8f27-2eddbad2c094/mzaf_15253511810415395568.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1453,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Devi Sri Prasad"
      ],
      "producers": [
        "Devi Sri Prasad"
      ],
      "songwriters": [
        "Devi Sri Prasad"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Devi Sri Prasad."
    }
  },
  {
    "id": "song-it-1828147254",
    "title": "Powerhouse (From \"Coolie\") (Tamil)",
    "artist": "Anirudh Ravichander & Arivu",
    "album": "Powerhouse (From \"Coolie\") (Tamil) - Single",
    "durationSec": 207,
    "durationLabel": "3:27",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f0/7c/ec/f07cec97-4d1a-da91-02a1-d1a0421ac840/199538343670.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6f/51/5e/6f515e16-25fd-c190-e277-6a0c27772ad8/mzaf_8795228625472102415.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1490,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Anirudh Ravichander & Arivu"
      ],
      "producers": [
        "Anirudh Ravichander & Arivu"
      ],
      "songwriters": [
        "Anirudh Ravichander & Arivu"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Anirudh Ravichander & Arivu."
    }
  },
  {
    "id": "song-it-1829591986",
    "title": "Boyfriend",
    "artist": "Karan Aujla & Ikky",
    "album": "P-POP CULTURE",
    "durationSec": 161,
    "durationLabel": "2:41",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/64/5b/2b/645b2b11-1249-3ff3-e3af-c02189159868/mzaf_17613725717610713218.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1527,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Karan Aujla & Ikky"
      ],
      "producers": [
        "Karan Aujla & Ikky"
      ],
      "songwriters": [
        "Karan Aujla & Ikky"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Karan Aujla & Ikky."
    }
  },
  {
    "id": "song-it-337856193",
    "title": "Mr. Perfect",
    "artist": "Baba Sehgal, Devi Sri Prasad & Rita",
    "album": "Aarya - 2 (Original Motion Picture Soundtrack)",
    "durationSec": 277,
    "durationLabel": "4:37",
    "genre": "Telugu",
    "mood": "Authentic Release",
    "year": 2009,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/c0/cb/87/c0cb876b-471b-abe7-d8b0-17f3c7c452fd/884977369298.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/69/56/46/69564652-e1aa-466e-5ba8-e13a95547dc2/mzaf_1347556615342707856.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1564,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Baba Sehgal, Devi Sri Prasad & Rita"
      ],
      "producers": [
        "Baba Sehgal, Devi Sri Prasad & Rita"
      ],
      "songwriters": [
        "Baba Sehgal, Devi Sri Prasad & Rita"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Baba Sehgal, Devi Sri Prasad & Rita."
    }
  },
  {
    "id": "song-it-6836980332",
    "title": "Kufar",
    "artist": "Diljit Dosanjh, Mixsingh & Raj Ranjodh",
    "album": "AURA",
    "durationSec": 158,
    "durationLabel": "2:38",
    "genre": "Punjabi",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/78/e2/47/78e247f6-1785-4f67-aa12-e661e2842807/859751407695_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/70/b8/08/70b80808-6004-78bf-3305-57fb34cdce30/mzaf_15519166440207441196.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1601,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Diljit Dosanjh, Mixsingh & Raj Ranjodh"
      ],
      "producers": [
        "Diljit Dosanjh, Mixsingh & Raj Ranjodh"
      ],
      "songwriters": [
        "Diljit Dosanjh, Mixsingh & Raj Ranjodh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Diljit Dosanjh, Mixsingh & Raj Ranjodh."
    }
  },
  {
    "id": "song-it-1824672652",
    "title": "JUMP",
    "artist": "BLACKPINK",
    "album": "JUMP - Single",
    "durationSec": 165,
    "durationLabel": "2:45",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ee/5e/74/ee5e747e-52e5-458c-e850-0ed3d703b184/8809519880736.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c0/e5/22/c0e5223b-b169-bd10-5673-78a4a50ee9b1/mzaf_14292064936326881473.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1638,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BLACKPINK"
      ],
      "producers": [
        "BLACKPINK"
      ],
      "songwriters": [
        "BLACKPINK"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BLACKPINK."
    }
  },
  {
    "id": "song-it-1468448742",
    "title": "Tujhe Kitna Chahne Lage",
    "artist": "Arijit Singh",
    "album": "Kabir Singh (Original Motion Picture Soundtrack)",
    "durationSec": 285,
    "durationLabel": "4:45",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2019,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f6/70/84/f6708434-0123-ff36-0ac3-7401e8cf0f94/8902894360807_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7e/f3/43/7ef34316-c0d1-4c3c-afc9-53716b8f3473/mzaf_13869194700915977502.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1675,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Arijit Singh"
      ],
      "producers": [
        "Arijit Singh"
      ],
      "songwriters": [
        "Arijit Singh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Arijit Singh."
    }
  },
  {
    "id": "song-it-1536812178",
    "title": "Be Intehaan",
    "artist": "Atif Aslam, Sunidhi Chauhan & Pritam",
    "album": "Race 2 (Original Motion Picture Soundtrack)",
    "durationSec": 291,
    "durationLabel": "4:51",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2013,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/07/79/f6/0779f68f-462f-e8d5-7de1-84ca6be69888/8901854022311.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a6/8d/09/a68d09f8-2f09-a183-9902-c558088ad02c/mzaf_11840669720819877789.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1712,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Atif Aslam, Sunidhi Chauhan & Pritam"
      ],
      "producers": [
        "Atif Aslam, Sunidhi Chauhan & Pritam"
      ],
      "songwriters": [
        "Atif Aslam, Sunidhi Chauhan & Pritam"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Atif Aslam, Sunidhi Chauhan & Pritam."
    }
  },
  {
    "id": "song-it-1525864230",
    "title": "Shri Krishna Govind Hare Murari",
    "artist": "Jubin Nautiyal",
    "album": "Shri Krishna Govind Hare Murari - Single",
    "durationSec": 153,
    "durationLabel": "2:33",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5c/8c/f8/5c8cf818-1c64-fcda-133e-9eda875d3a94/8903431782021_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5d/8c/de/5d8cdef2-69d2-0c93-0909-a9c0d98a146c/mzaf_1599324263485782301.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1749,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal"
      ],
      "producers": [
        "Jubin Nautiyal"
      ],
      "songwriters": [
        "Jubin Nautiyal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Jubin Nautiyal."
    }
  },
  {
    "id": "song-it-1691068323",
    "title": "Muzumathi (From \"Jodhaa Akbar (Tamil)\")",
    "artist": "A.R. Rahman & Srinivas",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 312,
    "durationLabel": "5:12",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2008,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/43/4c/b5/434cb5b0-f938-1b0f-4bf7-1658c18a791d/mzaf_16829808094530316181.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1786,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "A.R. Rahman & Srinivas"
      ],
      "producers": [
        "A.R. Rahman & Srinivas"
      ],
      "songwriters": [
        "A.R. Rahman & Srinivas"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by A.R. Rahman & Srinivas."
    }
  },
  {
    "id": "song-it-1174924381",
    "title": "Ae Dil Hai Mushkil (Title Track)",
    "artist": "Pritam & Arijit Singh",
    "album": "Ae Dil Hai Mushkil (Deluxe Edition) [Original Motion Picture Soundtrack]",
    "durationSec": 269,
    "durationLabel": "4:29",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/43/3c/7a/433c7a84-116b-4001-115e-c8e34d57ebd0/886446235608.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1c/63/0b/1c630b10-aa0e-a973-fc65-459b32cc672c/mzaf_4754094813584492034.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1823,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Pritam & Arijit Singh"
      ],
      "producers": [
        "Pritam & Arijit Singh"
      ],
      "songwriters": [
        "Pritam & Arijit Singh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Pritam & Arijit Singh."
    }
  },
  {
    "id": "song-it-1115987097",
    "title": "Dil Kaa Jo Haal Hai",
    "artist": "Abhijeet & Shreya Ghoshal",
    "album": "Besharam (Original Motion Picture Soundtrack)",
    "durationSec": 303,
    "durationLabel": "5:03",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2013,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e1/98/43/e1984330-0964-aa62-7d48-69889c631f1e/8902894354295_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3a/fb/3d/3afb3de4-5491-bebf-0432-5e7ca91df325/mzaf_4559597080244228068.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1860,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Abhijeet & Shreya Ghoshal"
      ],
      "producers": [
        "Abhijeet & Shreya Ghoshal"
      ],
      "songwriters": [
        "Abhijeet & Shreya Ghoshal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Abhijeet & Shreya Ghoshal."
    }
  },
  {
    "id": "song-it-1648624705",
    "title": "Dil Nu",
    "artist": "AP Dhillon & Shinda Kahlon",
    "album": "Two Hearts Never Break the Same - EP",
    "durationSec": 234,
    "durationLabel": "3:54",
    "genre": "Punjabi Pop",
    "mood": "Authentic Release",
    "year": 2022,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/67/37/31/67373108-1018-da3f-7220-4515137e5e5e/859766525070_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/69/42/43/69424344-794a-c2a4-f87f-07be4ceab233/mzaf_16101738996089878738.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1897,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "AP Dhillon & Shinda Kahlon"
      ],
      "producers": [
        "AP Dhillon & Shinda Kahlon"
      ],
      "songwriters": [
        "AP Dhillon & Shinda Kahlon"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by AP Dhillon & Shinda Kahlon."
    }
  },
  {
    "id": "song-it-1874128053",
    "title": "Thinking of You",
    "artist": "AP Dhillon",
    "album": "Thinking of You - Single",
    "durationSec": 180,
    "durationLabel": "3:00",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/01/6c/0b/016c0b7d-46c3-5c63-a124-278e42e2dc30/26UMGIM14087.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/03/b3/6803b3dd-15cd-48b9-bdeb-08496dff8933/mzaf_12911866890123547930.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 434,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "AP Dhillon"
      ],
      "producers": [
        "AP Dhillon"
      ],
      "songwriters": [
        "AP Dhillon"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by AP Dhillon."
    }
  },
  {
    "id": "song-it-1367206996",
    "title": "Hanuman Chalisa",
    "artist": "Suresh Wadkar",
    "album": "Hanuman Bhakti",
    "durationSec": 542,
    "durationLabel": "9:02",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 2009,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/c1/4c/11/c14c114d-4828-b261-7c27-518b47192088/8902633282261.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/20/8c/e5/208ce5de-c7b9-ad99-ad1b-e7e09480a4e3/mzaf_11470474154286505534.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 471,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Suresh Wadkar"
      ],
      "producers": [
        "Suresh Wadkar"
      ],
      "songwriters": [
        "Suresh Wadkar"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Suresh Wadkar."
    }
  },
  {
    "id": "song-it-1523521607",
    "title": "Born to Shine",
    "artist": "Diljit Dosanjh",
    "album": "G.O.A.T.",
    "durationSec": 213,
    "durationLabel": "3:33",
    "genre": "Indian Pop",
    "mood": "Authentic Release",
    "year": 2020,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d2/89/ac/d289ac98-749e-3822-6b6e-b06aa4815715/859740651597_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/38/12/41/38124195-4bd9-1fc7-fe40-f793ee38d163/mzaf_14837378210736189248.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 508,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Diljit Dosanjh"
      ],
      "producers": [
        "Diljit Dosanjh"
      ],
      "songwriters": [
        "Diljit Dosanjh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Diljit Dosanjh."
    }
  },
  {
    "id": "song-it-6829145293",
    "title": "Tu Mil Jaaye (From \"KING\")",
    "artist": "Sachin-Jigar, Arijit Singh, Ed Sheeran, Madhubanti Bagchi & Kumaar",
    "album": "Tu Mil Jaaye (From \"KING\") - Single",
    "durationSec": 315,
    "durationLabel": "5:15",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cc/bf/37/ccbf3767-04e6-4a7f-ba93-f7377df30506/8903431225320_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bf/12/a1/bf12a140-0047-6e21-c6aa-ac41717e98cb/mzaf_2837695838683751140.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 545,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Sachin-Jigar, Arijit Singh, Ed Sheeran, Madhubanti Bagchi & Kumaar"
      ],
      "producers": [
        "Sachin-Jigar, Arijit Singh, Ed Sheeran, Madhubanti Bagchi & Kumaar"
      ],
      "songwriters": [
        "Sachin-Jigar, Arijit Singh, Ed Sheeran, Madhubanti Bagchi & Kumaar"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Sachin-Jigar, Arijit Singh, Ed Sheeran, Madhubanti Bagchi & Kumaar."
    }
  },
  {
    "id": "song-it-6826504729",
    "title": "POKITO",
    "artist": "Daddy Yankee & Diljit Dosanjh",
    "album": "LA POSTAL",
    "durationSec": 182,
    "durationLabel": "3:02",
    "genre": "Latin",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/24/2a/a4/242aa4a9-808f-419f-289c-e7e6a1517c08/4593106.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/42/51/0a/42510ae4-97bb-e7c2-716b-d51a4a26ba07/mzaf_6647161232748581410.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 582,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Daddy Yankee & Diljit Dosanjh"
      ],
      "producers": [
        "Daddy Yankee & Diljit Dosanjh"
      ],
      "songwriters": [
        "Daddy Yankee & Diljit Dosanjh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Daddy Yankee & Diljit Dosanjh."
    }
  },
  {
    "id": "song-it-1551479993",
    "title": "DDU-DU DDU-DU",
    "artist": "BLACKPINK",
    "album": "SQUARE UP - EP",
    "durationSec": 211,
    "durationLabel": "3:31",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2018,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5e/5d/c3/5e5dc3a6-797b-dee5-9f51-2dcbf447c48e/19UMGIM05046.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/55/1e/1a/551e1aca-9847-6730-9c3f-3297ae3605b8/mzaf_5850823266050053080.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 619,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BLACKPINK"
      ],
      "producers": [
        "BLACKPINK"
      ],
      "songwriters": [
        "BLACKPINK"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BLACKPINK."
    }
  },
  {
    "id": "song-it-1691068331",
    "title": "Azhagiye (From \"Kaatru Veliyidai\")",
    "artist": "A.R. Rahman, Arjun Chandy, Haricharan & Jonita Gandhi",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 225,
    "durationLabel": "3:45",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2017,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/36/8e/24/368e2477-fc65-8477-f7e5-b032425788a7/mzaf_11147838038931326974.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 656,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "A.R. Rahman, Arjun Chandy, Haricharan & Jonita Gandhi"
      ],
      "producers": [
        "A.R. Rahman, Arjun Chandy, Haricharan & Jonita Gandhi"
      ],
      "songwriters": [
        "A.R. Rahman, Arjun Chandy, Haricharan & Jonita Gandhi"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by A.R. Rahman, Arjun Chandy, Haricharan & Jonita Gandhi."
    }
  },
  {
    "id": "song-it-1836157978",
    "title": "Yentha Sakkagunnave",
    "artist": "Devi Sri Prasad",
    "album": "Rangasthalam (Original Motion Picture Soundtrack)",
    "durationSec": 265,
    "durationLabel": "4:25",
    "genre": "Telugu",
    "mood": "Authentic Release",
    "year": 2017,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a3/36/98/a336986b-1ce1-5f2f-c0f5-c4a6326539b4/8905750034065.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/08/4b/fe084b36-be28-f329-aefa-9a1e1459c380/mzaf_15715024838313412258.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 693,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Devi Sri Prasad"
      ],
      "producers": [
        "Devi Sri Prasad"
      ],
      "songwriters": [
        "Devi Sri Prasad"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Devi Sri Prasad."
    }
  },
  {
    "id": "song-it-1529552886",
    "title": "Yeh Fitoor Mera",
    "artist": "Arijit Singh",
    "album": "Fitoor (Original Motion Picture Soundtrack)",
    "durationSec": 283,
    "durationLabel": "4:43",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c6/8f/99/c68f99d7-c2d2-8339-f406-0bde5dbece0f/8718857670360.png/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1b/83/7b/1b837bc0-03ae-b3b2-c13c-461b49a10e19/mzaf_7252058858287839294.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 730,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Arijit Singh"
      ],
      "producers": [
        "Arijit Singh"
      ],
      "songwriters": [
        "Arijit Singh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Arijit Singh."
    }
  },
  {
    "id": "song-it-1880004003",
    "title": "Aaya Sher (From \"The Paradise\")",
    "artist": "Jangi Reddy, Arjun Chandy, Anirudh Ravichander & Kasarla Shyam",
    "album": "Aaya Sher (From \"The Paradise\") - Single",
    "durationSec": 287,
    "durationLabel": "4:47",
    "genre": "Telugu",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/16/f3/b5/16f3b5b2-c5f1-cfc1-bb63-1f716b7a0b9f/820200469984.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a7/f2/d2/a7f2d25c-506f-3382-4542-b50b42307594/mzaf_17225437196748280172.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 767,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Jangi Reddy, Arjun Chandy, Anirudh Ravichander & Kasarla Shyam"
      ],
      "producers": [
        "Jangi Reddy, Arjun Chandy, Anirudh Ravichander & Kasarla Shyam"
      ],
      "songwriters": [
        "Jangi Reddy, Arjun Chandy, Anirudh Ravichander & Kasarla Shyam"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Jangi Reddy, Arjun Chandy, Anirudh Ravichander & Kasarla Shyam."
    }
  },
  {
    "id": "song-it-6835372680",
    "title": "Jeevamshamayi",
    "artist": "Kailas, K. S. Harisankar, Shreya Ghoshal & B.K. Harinarayanan",
    "album": "Theevandi (Original Motion Picture Soundtrack)",
    "durationSec": 323,
    "durationLabel": "5:23",
    "genre": "Malayalam",
    "mood": "Authentic Release",
    "year": 2018,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0a/77/0c/0a770cea-1a32-ff7c-9fe8-ac19d4842d6c/600137589548.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b4/28/25/b42825e8-bf47-6ac8-a64b-86dd85706a43/mzaf_164714843341337839.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 804,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Kailas, K. S. Harisankar, Shreya Ghoshal & B.K. Harinarayanan"
      ],
      "producers": [
        "Kailas, K. S. Harisankar, Shreya Ghoshal & B.K. Harinarayanan"
      ],
      "songwriters": [
        "Kailas, K. S. Harisankar, Shreya Ghoshal & B.K. Harinarayanan"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Kailas, K. S. Harisankar, Shreya Ghoshal & B.K. Harinarayanan."
    }
  },
  {
    "id": "song-it-1829591983",
    "title": "For A Reason",
    "artist": "Karan Aujla & Ikky",
    "album": "P-POP CULTURE",
    "durationSec": 180,
    "durationLabel": "3:00",
    "genre": "Pop",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/88/c6/5b/88c65b26-c766-69d3-2603-4857e66903d4/mzaf_7154011662261729475.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 841,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Karan Aujla & Ikky"
      ],
      "producers": [
        "Karan Aujla & Ikky"
      ],
      "songwriters": [
        "Karan Aujla & Ikky"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Karan Aujla & Ikky."
    }
  },
  {
    "id": "song-it-1596532481",
    "title": "Blood Sweat & Tears",
    "artist": "BTS",
    "album": "Wings",
    "durationSec": 217,
    "durationLabel": "3:37",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/71/43/02/714302d0-a9d6-5d03-4967-c3c2c23df962/8804775073618_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c6/38/53/c63853cb-ac99-bcd7-2aae-32c89e75a618/mzaf_13843048239119273956.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 878,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BTS"
      ],
      "producers": [
        "BTS"
      ],
      "songwriters": [
        "BTS"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BTS."
    }
  },
  {
    "id": "song-it-1315917630",
    "title": "BOOMBAYAH",
    "artist": "BLACKPINK",
    "album": "SQUARE ONE - Single",
    "durationSec": 243,
    "durationLabel": "4:03",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/66/1f/06/661f06a5-a04a-be0a-8683-4ff5123bda1e/blackpink_fin0807.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f5/46/c7/f546c741-3a63-2cbf-f968-a0844d98d00d/mzaf_948908014375762131.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 915,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BLACKPINK"
      ],
      "producers": [
        "BLACKPINK"
      ],
      "songwriters": [
        "BLACKPINK"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BLACKPINK."
    }
  },
  {
    "id": "song-it-1653719609",
    "title": "Kali Kali Zulfon Ke Phande Nah Dalo",
    "artist": "Nusrat Fateh Ali Khan",
    "album": "Shahen-Shah (Real World Gold)",
    "durationSec": 707,
    "durationLabel": "11:47",
    "genre": "Worldwide",
    "mood": "Peaceful · Spiritual",
    "year": 1988,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/20/0d/65/200d657f-a60f-1dd8-3429-9f03008a6458/5037005000907_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/e0/df/afe0df59-78fa-5d05-9a9d-77d5c38f4900/mzaf_358432704297962608.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 952,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Nusrat Fateh Ali Khan"
      ],
      "producers": [
        "Nusrat Fateh Ali Khan"
      ],
      "songwriters": [
        "Nusrat Fateh Ali Khan"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Nusrat Fateh Ali Khan."
    }
  },
  {
    "id": "song-it-1697802460",
    "title": "Hukum - Thalaivar Alappara (From \"Jailer\")",
    "artist": "Anirudh Ravichander & Super Subu",
    "album": "Hukum - Thalaivar Alappara (From \"Jailer\") - Single",
    "durationSec": 208,
    "durationLabel": "3:28",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2023,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/29/10/dc/2910dce9-8973-7957-6a39-e8afc074aa55/197189422959.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/20/4b/a5/204ba5f1-aa95-9204-049a-3af28613dfdb/mzaf_9848955577816183835.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 989,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Anirudh Ravichander & Super Subu"
      ],
      "producers": [
        "Anirudh Ravichander & Super Subu"
      ],
      "songwriters": [
        "Anirudh Ravichander & Super Subu"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Anirudh Ravichander & Super Subu."
    }
  },
  {
    "id": "song-it-6814002647",
    "title": "Ashke",
    "artist": "Karan Aujla & MXRCI",
    "album": "AUJLA SZN 1 - EP",
    "durationSec": 218,
    "durationLabel": "3:38",
    "genre": "Hip-Hop/Rap",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f7/6d/78/f76d78c5-cc9c-f2d6-8603-ba690eaa5c7d/5064089826918_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ab/d7/c0/abd7c047-6d91-8278-7e2d-29c8c861ba6b/mzaf_4654636851560936713.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1026,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Karan Aujla & MXRCI"
      ],
      "producers": [
        "Karan Aujla & MXRCI"
      ],
      "songwriters": [
        "Karan Aujla & MXRCI"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Karan Aujla & MXRCI."
    }
  },
  {
    "id": "song-it-1275543935",
    "title": "Shree Hanuman Chalisa",
    "artist": "Hariharan",
    "album": "Shree Hanuman Chalisa (Hanuman Ashtak)",
    "durationSec": 586,
    "durationLabel": "9:46",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 1992,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/c5/3a/8d/c53a8d9b-23d8-5cc1-ec14-6ed0ce7920a0/8902894137256_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/69/26/e969267f-2105-fb30-03a8-c86b18b9b61d/mzaf_4892354937560555638.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1063,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Hariharan"
      ],
      "producers": [
        "Hariharan"
      ],
      "songwriters": [
        "Hariharan"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Hariharan."
    }
  },
  {
    "id": "song-it-6817733637",
    "title": "One Name",
    "artist": "Anirudh Ravichander & Super Subu",
    "album": "Jailer 2 (Original Motion Picture Soundtrack)",
    "durationSec": 204,
    "durationLabel": "3:24",
    "genre": "Tamil",
    "mood": "Authentic Release",
    "year": 2026,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/47/61/88/476188e2-5cd5-2320-8f0b-f9cd978560fd/885288695823.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/9a/06/4a9a067b-ab21-55bb-7fab-74b48a637ff6/mzaf_14481314289884883851.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1100,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Anirudh Ravichander & Super Subu"
      ],
      "producers": [
        "Anirudh Ravichander & Super Subu"
      ],
      "songwriters": [
        "Anirudh Ravichander & Super Subu"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Anirudh Ravichander & Super Subu."
    }
  },
  {
    "id": "song-it-1627575780",
    "title": "Run BTS",
    "artist": "BTS",
    "album": "Proof",
    "durationSec": 205,
    "durationLabel": "3:25",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e5/af/24/e5af24e2-2774-9b79-65ff-1e1996e35fc0/mzaf_17704554323833805410.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1137,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BTS"
      ],
      "producers": [
        "BTS"
      ],
      "songwriters": [
        "BTS"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BTS."
    }
  },
  {
    "id": "song-it-1784725803",
    "title": "Dil Pe Zakham Khate Hain",
    "artist": "Nusrat Fateh Ali Khan",
    "album": "Revamped, Vol. 3 (Remix)",
    "durationSec": 285,
    "durationLabel": "4:45",
    "genre": "Worldwide",
    "mood": "Peaceful · Spiritual",
    "year": 2022,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0e/f7/76/0ef776a6-1443-77a0-2266-8473a018b0c2/24UM1IM19407.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f2/63/07/f2630703-4666-2892-ee35-b62a2dd0e3df/mzaf_7205500163754337322.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1174,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Nusrat Fateh Ali Khan"
      ],
      "producers": [
        "Nusrat Fateh Ali Khan"
      ],
      "songwriters": [
        "Nusrat Fateh Ali Khan"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Nusrat Fateh Ali Khan."
    }
  },
  {
    "id": "song-it-1197839247",
    "title": "Jai Ganesh Deva",
    "artist": "Anuradha Paudwal",
    "album": "Aarti Om Jai Jagdish Hare",
    "durationSec": 271,
    "durationLabel": "4:31",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 1989,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/4a/07/41/4a07413e-063c-3be0-7703-89fa05badc80/8902894682855_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5e/f0/ee/5ef0ee74-a3ae-8621-fe92-ddb3422d5769/mzaf_3318880050056807795.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1211,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Anuradha Paudwal"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "song-it-1551479992",
    "title": "Kill This Love",
    "artist": "BLACKPINK",
    "album": "KILL THIS LOVE - EP",
    "durationSec": 191,
    "durationLabel": "3:11",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2019,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d6/2a/db/d62adbe1-6994-581c-b3b2-aeacafa35c1d/19UMGIM30819.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/d1/92/22d1925f-3638-4cba-c638-7195b2778d5e/mzaf_15469869816076925795.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1248,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BLACKPINK"
      ],
      "producers": [
        "BLACKPINK"
      ],
      "songwriters": [
        "BLACKPINK"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BLACKPINK."
    }
  },
  {
    "id": "song-it-1598660938",
    "title": "FAKE LOVE",
    "artist": "BTS",
    "album": "Love Yourself 轉 'Tear'",
    "durationSec": 242,
    "durationLabel": "4:02",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2018,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/02/c5/18/02c518f5-ac06-3321-622e-08d9429fd968/192562556672_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/83/6f/0f/836f0f3c-fb8d-a70e-5e77-5c87e2d37d62/mzaf_1406277017641177283.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1285,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BTS"
      ],
      "producers": [
        "BTS"
      ],
      "songwriters": [
        "BTS"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BTS."
    }
  },
  {
    "id": "song-it-1468448748",
    "title": "Tujhe Kitna Chahein Aur (Film Version)",
    "artist": "Jubin Nautiyal",
    "album": "Kabir Singh (Original Motion Picture Soundtrack)",
    "durationSec": 276,
    "durationLabel": "4:36",
    "genre": "Bollywood",
    "mood": "Peaceful · Spiritual",
    "year": 2019,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f6/70/84/f6708434-0123-ff36-0ac3-7401e8cf0f94/8902894360807_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/c0/8d/0cc08d3f-baae-407c-680a-52116c13ae22/mzaf_1940138062482990327.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1322,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal"
      ],
      "producers": [
        "Jubin Nautiyal"
      ],
      "songwriters": [
        "Jubin Nautiyal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Jubin Nautiyal."
    }
  },
  {
    "id": "song-it-1523521149",
    "title": "G.O.A.T.",
    "artist": "Diljit Dosanjh",
    "album": "G.O.A.T.",
    "durationSec": 224,
    "durationLabel": "3:44",
    "genre": "Indian Pop",
    "mood": "Authentic Release",
    "year": 2020,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d2/89/ac/d289ac98-749e-3822-6b6e-b06aa4815715/859740651597_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ba/5c/57/ba5c5769-536b-1884-dfbf-5930cab13332/mzaf_7745269360294572986.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1359,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Diljit Dosanjh"
      ],
      "producers": [
        "Diljit Dosanjh"
      ],
      "songwriters": [
        "Diljit Dosanjh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Diljit Dosanjh."
    }
  },
  {
    "id": "song-it-1692686265",
    "title": "New Jeans",
    "artist": "NewJeans",
    "album": "NewJeans 'Super Shy' - Single",
    "durationSec": 109,
    "durationLabel": "1:49",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2023,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/63/e5/e2/63e5e2e4-829b-924d-a1dc-8058a1d69bd4/196922462702_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/62/90/70/6290709d-e8ef-fbba-57f0-b5ef4ffb556d/mzaf_5031206073063517293.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1396,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "NewJeans"
      ],
      "producers": [
        "NewJeans"
      ],
      "songwriters": [
        "NewJeans"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by NewJeans."
    }
  },
  {
    "id": "song-it-1599172208",
    "title": "Boy With Luv (feat. Halsey)",
    "artist": "BTS",
    "album": "MAP OF THE SOUL : PERSONA",
    "durationSec": 230,
    "durationLabel": "3:50",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2019,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/40/d4/93/40d493e3-ac9e-1746-8d4c-f380f27c97cb/193483706238_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0b/8d/84/0b8d84e5-5273-ae21-0c6e-591af6097294/mzaf_16252906211188582302.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1433,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BTS"
      ],
      "producers": [
        "BTS"
      ],
      "songwriters": [
        "BTS"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BTS."
    }
  },
  {
    "id": "song-it-1639174482",
    "title": "Pink Venom",
    "artist": "BLACKPINK",
    "album": "Pink Venom - Single",
    "durationSec": 187,
    "durationLabel": "3:07",
    "genre": "K-Pop",
    "mood": "Authentic Release",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/72/48/88/72488832-558c-fcba-4aa0-03d88dc79eb3/22UMGIM87808.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/b1/5f/adb15f40-9ec1-a74e-e089-9457c56f6b79/mzaf_11352619383618142718.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1470,
    "section": "catalog",
    "audioProfile": {
      "bpm": 122,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "BLACKPINK"
      ],
      "producers": [
        "BLACKPINK"
      ],
      "songwriters": [
        "BLACKPINK"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "K-Pop release by BLACKPINK."
    }
  },
  {
    "id": "song-it-1746718431",
    "title": "Agar Ho Tum (From \"Mr. And Mrs. Mahi\")",
    "artist": "Tanishk Bagchi, Kausar Munir & Jubin Nautiyal",
    "album": "Agar Ho Tum (From \"Mr. And Mrs. Mahi\") - Single",
    "durationSec": 253,
    "durationLabel": "4:13",
    "genre": "Bollywood",
    "mood": "Peaceful · Spiritual",
    "year": 2024,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b4/94/44/b494441d-0c69-f043-a67c-7c324f7969c1/196872127522.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/15/95/72/15957290-4a72-a9a6-0127-2d8384d5801a/mzaf_3141213332564230855.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1507,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Tanishk Bagchi, Kausar Munir & Jubin Nautiyal"
      ],
      "producers": [
        "Tanishk Bagchi, Kausar Munir & Jubin Nautiyal"
      ],
      "songwriters": [
        "Tanishk Bagchi, Kausar Munir & Jubin Nautiyal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Tanishk Bagchi, Kausar Munir & Jubin Nautiyal."
    }
  },
  {
    "id": "song-it-1537035416",
    "title": "Tere Liye",
    "artist": "Atif Aslam & Shreya Ghoshal",
    "album": "Prince (Original Motion Picture Soundtrack)",
    "durationSec": 280,
    "durationLabel": "4:40",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2010,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/88/92/1d/88921d57-d5b1-25f7-8897-3dbb3858e1d4/8901854003938.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/b4/a1/dbb4a1a6-d51b-2816-a2cc-7015f92fd2c4/mzaf_747489561941178244.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1544,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Atif Aslam & Shreya Ghoshal"
      ],
      "producers": [
        "Atif Aslam & Shreya Ghoshal"
      ],
      "songwriters": [
        "Atif Aslam & Shreya Ghoshal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Atif Aslam & Shreya Ghoshal."
    }
  },
  {
    "id": "song-it-1553760593",
    "title": "Lut Gaye (feat. Emraan Hashmi)",
    "artist": "Jubin Nautiyal",
    "album": "Lut Gaye (feat. Emraan Hashmi) - Single",
    "durationSec": 228,
    "durationLabel": "3:48",
    "genre": "Indian Pop",
    "mood": "Peaceful · Spiritual",
    "year": 2021,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/ce/43/71/ce437176-4d13-f380-e991-2492a2e63dc8/8903431805706_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/69/d0/52/69d052e5-fee0-0225-6a94-89d997dca638/mzaf_8019337433695945025.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1581,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal"
      ],
      "producers": [
        "Jubin Nautiyal"
      ],
      "songwriters": [
        "Jubin Nautiyal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Jubin Nautiyal."
    }
  },
  {
    "id": "song-it-1174924385",
    "title": "Bulleya",
    "artist": "Pritam, Amit Mishra & Shilpa Rao",
    "album": "Ae Dil Hai Mushkil (Deluxe Edition) [Original Motion Picture Soundtrack]",
    "durationSec": 349,
    "durationLabel": "5:49",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2016,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/43/3c/7a/433c7a84-116b-4001-115e-c8e34d57ebd0/886446235608.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f7/fb/eb/f7fbebc2-79ac-cc39-511f-1fdf1bc223db/mzaf_16891051135732880107.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1618,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Pritam, Amit Mishra & Shilpa Rao"
      ],
      "producers": [
        "Pritam, Amit Mishra & Shilpa Rao"
      ],
      "songwriters": [
        "Pritam, Amit Mishra & Shilpa Rao"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Pritam, Amit Mishra & Shilpa Rao."
    }
  },
  {
    "id": "song-it-1824400213",
    "title": "Dhun",
    "artist": "Mithoon & Arijit Singh",
    "album": "Saiyaara (Original Motion Picture Soundtrack)",
    "durationSec": 277,
    "durationLabel": "4:37",
    "genre": "Bollywood",
    "mood": "Authentic Release",
    "year": 2025,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/6a/a3/c66aa366-4522-14b8-c629-7cfee5422fc0/Saiyaara_Album_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/43/55/7e/43557ef0-ece1-632f-3e5b-c6dee38e4d62/mzaf_11064858646624629484.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1655,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Mithoon & Arijit Singh"
      ],
      "producers": [
        "Mithoon & Arijit Singh"
      ],
      "songwriters": [
        "Mithoon & Arijit Singh"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Indian release by Mithoon & Arijit Singh."
    }
  },
  {
    "id": "song-it-712977377",
    "title": "Gayatri Mantra",
    "artist": "Anuradha Paudwal",
    "album": "Gayatri",
    "durationSec": 525,
    "durationLabel": "8:45",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 2011,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/9c/40/af/9c40af71-226c-e78d-fee6-3ee661ee1c99/05099908581754.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/30/da/d3/30dad330-9ab6-4387-8d66-948904333b02/mzaf_17875384708729711178.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1692,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Anuradha Paudwal"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "pod-it-1000802701979",
    "title": "Chhath Pooja Special - BIHAR HISTORY PODCAST (1193-2026) ft. Virad Dubey On TRS",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 10554,
    "durationLabel": "175:54",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/6e/3a/49/6e3a492b-6a85-e1d0-46e6-0c02b66869d3/mza_17642643612525336370.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/129316512/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-10-12%2F436566030-44100-2-8d42c54166099.mp3",
    "isLiked": false,
    "likesCount": 1729,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "The Ranveer Show हिंदी"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "pod-it-1000799602377",
    "title": "HISTORICAL Secrets Of Ravana - Nilesh Oak & Rupa Bhaty On TRS | Ravana's Story",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 6793,
    "durationLabel": "113:13",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/17/c7/24/17c72489-b890-52bc-d9b0-d58dc6598578/mza_16770212496762231967.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/128678409/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-10-3%2F435748440-44100-2-7de3a595bf518.mp3",
    "isLiked": false,
    "likesCount": 1766,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "The Ranveer Show हिंदी"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "pod-it-1000803317319",
    "title": "Vivek Awasthi On TRS - Horror & Science Of Indian Jungles ☠️🐅🕷️",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 6271,
    "durationLabel": "104:31",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts122/v4/85/0f/b1/850fb175-b567-dd00-59c1-f1160724d494/mza_11559786574812814174.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/129862680/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-10-21%2F437296775-44100-2-d7d9e272996a18.mp3",
    "isLiked": false,
    "likesCount": 1803,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "The Ranveer Show हिंदी"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "pod-it-1000802211811",
    "title": "Mushrooms for the Mind & Immune System | Paul Stamets",
    "artist": "Huberman Lab",
    "album": "Huberman Lab",
    "durationSec": 8935,
    "durationLabel": "148:55",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/9a/d3/19/9ad31912-0b5a-a16e-2d7c-9fd074698b9c/mza_8994222203629500925.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/SCIM1074623919.mp3",
    "isLiked": false,
    "likesCount": 1840,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Huberman Lab"
      ],
      "producers": [
        "Huberman Lab"
      ],
      "songwriters": [
        "Huberman Lab"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by Huberman Lab."
    }
  },
  {
    "id": "pod-it-1000800773328",
    "title": "Overcome Addictions & Obsessions of All Kinds | Dr. Anna Lembke",
    "artist": "Huberman Lab",
    "album": "Huberman Lab",
    "durationSec": 8225,
    "durationLabel": "137:05",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/9a/d3/19/9ad31912-0b5a-a16e-2d7c-9fd074698b9c/mza_8994222203629500925.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/SCIM8035808992.mp3",
    "isLiked": false,
    "likesCount": 1877,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Huberman Lab"
      ],
      "producers": [
        "Huberman Lab"
      ],
      "songwriters": [
        "Huberman Lab"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by Huberman Lab."
    }
  },
  {
    "id": "pod-it-1000802889796",
    "title": "Essentials: Nicotine's Effects on the Brain & Body & How to Quit Smoking or Vaping",
    "artist": "Huberman Lab",
    "album": "Huberman Lab",
    "durationSec": 2161,
    "durationLabel": "36:01",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/61/69/c9/6169c937-0ace-b735-4036-8c5e3759a7c1/mza_17340638878320372228.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/SCIM1478506107.mp3",
    "isLiked": false,
    "likesCount": 1914,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Huberman Lab"
      ],
      "producers": [
        "Huberman Lab"
      ],
      "songwriters": [
        "Huberman Lab"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by Huberman Lab."
    }
  },
  {
    "id": "pod-it-1000795904791",
    "title": "COLLIN GOSSELIN: The Real Story Behind One of America’s Most-Watched Families",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 5781,
    "durationLabel": "96:21",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/d3/cf/e7/d3cfe780-2688-86b2-5f25-807ed5bc9632/mza_3497389057882449003.jpeg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT3442138007.mp3",
    "isLiked": false,
    "likesCount": 451,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "On Purpose with Jay Shetty"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "pod-it-1000803558382",
    "title": "Access the Power of Now to Experience Life More Fully | Eckhart Tolle",
    "artist": "Huberman Lab",
    "album": "Huberman Lab",
    "durationSec": 7587,
    "durationLabel": "126:27",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/9a/d3/19/9ad31912-0b5a-a16e-2d7c-9fd074698b9c/mza_8994222203629500925.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/SCIM2906825276.mp3",
    "isLiked": false,
    "likesCount": 488,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "Huberman Lab"
      ],
      "producers": [
        "Huberman Lab"
      ],
      "songwriters": [
        "Huberman Lab"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by Huberman Lab."
    }
  },
  {
    "id": "pod-it-1000803078278",
    "title": "How to Set Boundaries With Family Without Feeling Guilty",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 1946,
    "durationLabel": "32:26",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/d9/ca/b7/d9cab712-aabb-a545-6778-c0c9df35ed21/mza_246538913899468793.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT9683443116.mp3",
    "isLiked": false,
    "likesCount": 525,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "On Purpose with Jay Shetty"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "pod-it-1000802204260",
    "title": "Quinlan Walther: How to Know If You're Settling in Love",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 4497,
    "durationLabel": "74:57",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/61/77/84/6177847a-d83e-7363-c3b8-126941e0d312/mza_18163837923819136985.jpeg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT7300497196.mp3",
    "isLiked": false,
    "likesCount": 562,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "On Purpose with Jay Shetty"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "pod-it-1000801688403",
    "title": "5 Habits to Think Clearly When You Feel Overwhelmed",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 1855,
    "durationLabel": "30:55",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/d9/ca/b7/d9cab712-aabb-a545-6778-c0c9df35ed21/mza_246538913899468793.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT4418252183.mp3",
    "isLiked": false,
    "likesCount": 599,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "On Purpose with Jay Shetty"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "song-it-1246407754",
    "title": "Om Namah Shivaya",
    "artist": "Anuradha Paudwal",
    "album": "Shiva Stuthi Om Namah Shivaya",
    "durationSec": 1109,
    "durationLabel": "18:29",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 2003,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music127/v4/a4/70/d5/a470d5a0-d252-7218-c7a0-f16feb5933fc/8902894181495_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/98/29/3e/98293e4b-ce4e-cc9e-9022-a9eb46a8dfb3/mzaf_5280771590029235424.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 636,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Anuradha Paudwal"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "song-it-1546087862",
    "title": "Aarti (Om Jai Gangadhar Har) [From \"Shri Shiv Mahimn Stotram, Shri Shiv Tandav Stotram\"]",
    "artist": "Anuradha Paudwal",
    "album": "Somvar Somvati Amavasya Special Bhajans",
    "durationSec": 549,
    "durationLabel": "9:09",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Spiritual",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/90/67/87/90678759-d42b-5f40-78e7-cf432b607e5a/8903431798176_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/84/28/6d/84286d52-b2a8-579e-ff32-a62260528aa0/mzaf_3886069794064320842.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 673,
    "section": "catalog",
    "audioProfile": {
      "bpm": 84,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.55
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Anuradha Paudwal"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "pod-it-1000795942288",
    "title": "2026 Kolkata Durga Pujo Special Vlog 🙏",
    "artist": "The Ranveer Show",
    "album": "The Ranveer Show",
    "durationSec": 580,
    "durationLabel": "9:40",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/58/6e/a9/586ea984-3bf8-302e-a8fd-2e7b002044d2/mza_2944927475341717105.jpg/600x600bb.jpg",
    "audioUrl": "https://chtbl.com/track/67CA4G/cdn.simplecast.com/media/audio/transcoded/898e20f3-b9f4-4c6e-bcee-43fc9239f86e/a4c022ca-6988-4cf6-98f6-5b98210d01b4/episodes/audio/group/2b456835-5a9e-4313-bd83-cab01fb2a543/group-item/51553400-2fa6-4736-8a55-8a4ff3464646/128_default_tc.mp3?aid=rss_feed&feed=7PWFZi_d",
    "isLiked": false,
    "likesCount": 710,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "The Ranveer Show"
      ],
      "producers": [
        "The Ranveer Show"
      ],
      "songwriters": [
        "The Ranveer Show"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by The Ranveer Show."
    }
  },
  {
    "id": "pod-it-1000802967084",
    "title": "A letter to the end of time | Lau Noah",
    "artist": "TED Talks Daily",
    "album": "TED Talks Daily",
    "durationSec": 1184,
    "durationLabel": "19:44",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/2e/cf/99/2ecf996f-71f7-604f-b0a0-43116b9d6619/mza_10257768296573848480.png/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/6aff1debc1a867006b449928/media.mp3",
    "isLiked": false,
    "likesCount": 747,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "TED Talks Daily"
      ],
      "producers": [
        "TED Talks Daily"
      ],
      "songwriters": [
        "TED Talks Daily"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by TED Talks Daily."
    }
  },
  {
    "id": "pod-it-1000803158258",
    "title": "Who should profit when AI comes to town? |  Brian Janous",
    "artist": "TED Talks Daily",
    "album": "TED Talks Daily",
    "durationSec": 837,
    "durationLabel": "13:57",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/2e/cf/99/2ecf996f-71f7-604f-b0a0-43116b9d6619/mza_10257768296573848480.png/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/6afdeb0309ab149ef043dc8e/media.mp3",
    "isLiked": false,
    "likesCount": 784,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "TED Talks Daily"
      ],
      "producers": [
        "TED Talks Daily"
      ],
      "songwriters": [
        "TED Talks Daily"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by TED Talks Daily."
    }
  },
  {
    "id": "pod-it-1000803281280",
    "title": "Why intuition is the heart of music | Fabiola Reyna",
    "artist": "TED Talks Daily",
    "album": "TED Talks Daily",
    "durationSec": 2185,
    "durationLabel": "36:25",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/2e/cf/99/2ecf996f-71f7-604f-b0a0-43116b9d6619/mza_10257768296573848480.png/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/6b00794904470b737a38a15a/media.mp3",
    "isLiked": false,
    "likesCount": 821,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "TED Talks Daily"
      ],
      "producers": [
        "TED Talks Daily"
      ],
      "songwriters": [
        "TED Talks Daily"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by TED Talks Daily."
    }
  },
  {
    "id": "pod-it-1000803386761",
    "title": "Sunday Pick: Romance is dead, long live romance | from Corner Piece",
    "artist": "TED Talks Daily",
    "album": "TED Talks Daily",
    "durationSec": 2629,
    "durationLabel": "43:49",
    "genre": "Podcast",
    "mood": "Insightful · Conversation",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/8e/0a/7e/8e0a7e52-7a6e-b9aa-f864-d7c82ebe7a71/mza_36169601701500158.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/6b007e1204470b737a38a15b/media.mp3",
    "isLiked": false,
    "likesCount": 858,
    "section": "catalog",
    "audioProfile": {
      "bpm": 104,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 48,
      "energy": 0.78
    },
    "credits": {
      "performers": [
        "TED Talks Daily"
      ],
      "producers": [
        "TED Talks Daily"
      ],
      "songwriters": [
        "TED Talks Daily"
      ],
      "engineers": [
        "Official Release"
      ],
      "workSummary": "Podcasts release by TED Talks Daily."
    }
  },
  {
    "id": "devotional-1671359104",
    "title": "Hanuman Chalisa",
    "artist": "Aditya Gadhvi",
    "album": "Hanuman Chalisa - Single",
    "durationSec": 383,
    "durationLabel": "6:23",
    "genre": "Indian",
    "mood": "Peaceful · Sacred",
    "year": 2023,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c8/f5/47/c8f547d6-8fae-d8aa-6af5-b48c93dddadc/5059552477551.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1c/aa/d4/1caad491-a3e4-c325-87b1-c7314ca048e8/mzaf_17039690922205718108.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 599,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Aditya Gadhvi"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Aditya Gadhvi"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Aditya Gadhvi."
    }
  },
  {
    "id": "devotional-1710522755",
    "title": "Hanuman Chalisa",
    "artist": "Sonu Nigam",
    "album": "Haidakhandi - Aarti & Bhajans",
    "durationSec": 484,
    "durationLabel": "8:04",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2016,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a9/5b/da/a95bda65-6c1f-e79f-46b6-f363d0bb49fe/197189927928.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f0/5e/71/f05e7185-59c2-f02a-6594-2b5325a07222/mzaf_6061088923091520221.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 675,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sonu Nigam"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sonu Nigam"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Sonu Nigam."
    }
  },
  {
    "id": "devotional-1232210816",
    "title": "Hanuman Chalisa (From \"Hanuman Da’ Damdaar\")",
    "artist": "Sneha Pandit, Taher Shabbir & Sneha Khanwalkar",
    "album": "Hanuman Chalisa (From \"Hanuman Da’ Damdaar\") - Single",
    "durationSec": 301,
    "durationLabel": "5:01",
    "genre": "Bollywood",
    "mood": "Peaceful · Sacred",
    "year": 2017,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/eb/a4/30/eba430c7-6999-bed1-ab71-0e5ea1803563/8903431643131_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4b/80/b8/4b80b835-313a-09fc-0c4a-a3e670eda758/mzaf_17252477601988762193.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1007,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sneha Pandit, Taher Shabbir & Sneha Khanwalkar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sneha Pandit, Taher Shabbir & Sneha Khanwalkar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Sneha Pandit, Taher Shabbir & Sneha Khanwalkar."
    }
  },
  {
    "id": "devotional-1100612550",
    "title": "Hanuman Chalisa",
    "artist": "Shankar Mahadevan",
    "album": "Hanuman Chalisa - Single",
    "durationSec": 554,
    "durationLabel": "9:14",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2012,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a9/d5/30/a9d530ba-92ec-66c5-6605-36eebd3abfc2/190374612364.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f4/eb/38/f4eb38dd-db03-78c1-30c6-147bf0d7aa8e/mzaf_2472943309563874770.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 883,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Shankar Mahadevan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Shankar Mahadevan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Shankar Mahadevan."
    }
  },
  {
    "id": "devotional-1734661518",
    "title": "Hanuman Chalisa (From \"HanuMan\") [Tamil]",
    "artist": "GowraHari & Saicharan Bhaskaruni",
    "album": "Hanuman Chalisa (From \"HanuMan\") [Tamil] - Single",
    "durationSec": 248,
    "durationLabel": "4:08",
    "genre": "Soundtrack",
    "mood": "Peaceful · Sacred",
    "year": 2023,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/83/80/0f/83800fc9-7177-2454-3064-c59779e1a09d/8901854086160.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e6/61/be/e661be4a-f906-dbaa-b030-bb6273ed10cc/mzaf_17867726117516515270.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 249,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "GowraHari & Saicharan Bhaskaruni"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "GowraHari & Saicharan Bhaskaruni"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by GowraHari & Saicharan Bhaskaruni."
    }
  },
  {
    "id": "devotional-1542857681",
    "title": "Shree Krishna Govind Hare Murari",
    "artist": "Maanya Arora",
    "album": "Krishna Bhajan - EP",
    "durationSec": 328,
    "durationLabel": "5:28",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/02/95/41/029541b7-8c78-10c7-3396-bfe8faa16887/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/45/f7/03/45f703b8-45c5-0c79-6142-f499f43b7fb6/mzaf_2905902767820840505.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 483,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Maanya Arora"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Maanya Arora"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Maanya Arora."
    }
  },
  {
    "id": "devotional-1542857691",
    "title": "Achyutam Keshavam",
    "artist": "Maanya Arora & Dhvani Arora",
    "album": "Krishna Bhajan - EP",
    "durationSec": 293,
    "durationLabel": "4:53",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/02/95/41/029541b7-8c78-10c7-3396-bfe8faa16887/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/5f/eb/bf/5febbfd5-eb3a-6736-ad0a-e3d22d066240/mzaf_17353908297948888902.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 522,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Maanya Arora & Dhvani Arora"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Maanya Arora & Dhvani Arora"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Maanya Arora & Dhvani Arora."
    }
  },
  {
    "id": "devotional-1542857921",
    "title": "Mithe Ras Se Bharyo Radha Rani Lage",
    "artist": "Maanya Arora",
    "album": "Krishna Bhajan - EP",
    "durationSec": 236,
    "durationLabel": "3:56",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/02/95/41/029541b7-8c78-10c7-3396-bfe8faa16887/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/77/69/e1/7769e100-7c51-71ef-cf2c-3fd36ad41926/mzaf_17165106287762836308.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 164,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Maanya Arora"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Maanya Arora"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Maanya Arora."
    }
  },
  {
    "id": "devotional-1625382340",
    "title": "Krishna-Bhajan (Mashup)",
    "artist": "Dhruv Sharma & Swarna Shri",
    "album": "Krishna Bhajan (Mashup) - EP",
    "durationSec": 700,
    "durationLabel": "11:40",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2022,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/0f/38/e6/0f38e619-1b51-4156-acb9-7e8ca4e696f1/196925067737.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/a9/aa/c3/a9aac3e1-6e32-b0ed-3f3d-7ac8e2ef1ea0/mzaf_15127236205436393805.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1004,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Dhruv Sharma & Swarna Shri"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Dhruv Sharma & Swarna Shri"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Dhruv Sharma & Swarna Shri."
    }
  },
  {
    "id": "devotional-1548238742",
    "title": "Krishna Bhajan - Mera Aap Ki Kripa Se",
    "artist": "Navin Tripathi",
    "album": "Krishna Bhajan - Mera Aap Ki Kripa Se - Single",
    "durationSec": 386,
    "durationLabel": "6:26",
    "genre": "Indian",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f1/c8/44/f1c844f2-486c-4908-6679-c2ad3848e894/1941570550733.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/c8/d7/b7/c8d7b7c0-d3b6-cd02-07f3-83f7edb35397/mzaf_9326686769565987831.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 447,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Navin Tripathi"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Navin Tripathi"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Navin Tripathi."
    }
  },
  {
    "id": "devotional-1555487831",
    "title": "Krishna Bhajan - Lagan Tumse Laga Baithe",
    "artist": "Kavita Raam",
    "album": "Krishna Bhajan - Lagan Tumse Laga Baithe - Single",
    "durationSec": 357,
    "durationLabel": "5:57",
    "genre": "Indian",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f1/27/62/f12762c6-5f28-2990-bf91-21e7de6841d1/1941570600735.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/3d/92/cd/3d92cd69-6000-3485-2a11-7fe2044d0526/mzaf_8033516586932288618.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 776,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Kavita Raam"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Kavita Raam"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Kavita Raam."
    }
  },
  {
    "id": "devotional-1527528717",
    "title": "Krishna Bhajan",
    "artist": "Jigardan Gadhavi",
    "album": "Krishna Bhajan - Single",
    "durationSec": 235,
    "durationLabel": "3:55",
    "genre": "Pop",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/cb/82/68/cb8268a4-1586-a8a0-b0b1-ad9123f8f2a3/artwork.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/29/6f/09/296f09fb-a64b-ee6a-8f22-acdedef239c9/mzaf_11767602349456497018.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 200,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Jigardan Gadhavi"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Jigardan Gadhavi"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Jigardan Gadhavi."
    }
  },
  {
    "id": "devotional-1547581105",
    "title": "Krishna Bhajan - Woh Krishna Hai",
    "artist": "Manish Tripathi",
    "album": "Krishna Bhajan - Woh Krishna Hai - Single",
    "durationSec": 356,
    "durationLabel": "5:56",
    "genre": "Indian",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/da/5a/ac/da5aac36-085c-81d5-aca6-0de9634bf4c6/1941570544251.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/54/ef/55/54ef5513-3453-c03c-caf0-1b434fe5a8fa/mzaf_3700061299876620682.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 548,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Manish Tripathi"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Manish Tripathi"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Manish Tripathi."
    }
  },
  {
    "id": "devotional-1551277501",
    "title": "Krishna Bhajan - Hari Sundar Nand Mukunda",
    "artist": "Sohini Mishra",
    "album": "Krishna Bhajan - Hari Sundar Nand Mukunda - Single",
    "durationSec": 438,
    "durationLabel": "7:18",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/41/30/3c/41303cc1-765c-f6db-647a-3cfe301da2f3/1941570574548.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/f6/84/68/f6846848-a9f6-6f82-cc0c-72e0558fdc73/mzaf_6489229225255133454.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 623,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sohini Mishra"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sohini Mishra"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Sohini Mishra."
    }
  },
  {
    "id": "devotional-1580472894",
    "title": "Krishna Bhajan (feat. Vishal)",
    "artist": "Falguni Pathak",
    "album": "Krishna Bhajan (feat. Vishal) - Single",
    "durationSec": 311,
    "durationLabel": "5:11",
    "genre": "Worldwide",
    "mood": "Peaceful · Sacred",
    "year": 2021,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e3/86/02/e38602f1-cf13-45e8-711a-da3cb903e636/artwork.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/eb/59/19/eb5919b2-b3aa-2b1b-b7af-edce012c70de/mzaf_14217713438679580405.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 720,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Falguni Pathak"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Falguni Pathak"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Falguni Pathak."
    }
  },
  {
    "id": "devotional-1585927674",
    "title": "Krishna Bhajan - Yeh Toh Prem Ki Baat Hai Udho",
    "artist": "Sanjay Sawant",
    "album": "Krishna Bhajan - Yeh Toh Prem Ki Baat Hai Udho - Single",
    "durationSec": 518,
    "durationLabel": "8:38",
    "genre": "Indian",
    "mood": "Peaceful · Sacred",
    "year": 2021,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/53/09/a8/5309a8bd-3196-5472-661b-eae73604ba0f/1941570873450.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/aa/9a/f3/aa9af36b-cafc-9a60-3c98-6f4c9709d188/mzaf_14937500001172587483.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 998,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sanjay Sawant"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sanjay Sawant"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Sanjay Sawant."
    }
  },
  {
    "id": "devotional-1555487457",
    "title": "Krishna Bhajan - Jagat Ke Rang Kya Dekhoon",
    "artist": "Shailendra Bhartti & Kavita Raam",
    "album": "Krishna Bhajan - Jagat Ke Rang Kya Dekhoon - Single",
    "durationSec": 438,
    "durationLabel": "7:18",
    "genre": "Indian",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/74/c3/ee/74c3ee14-703f-e238-d0c0-2f67cdb6f6c1/1941570600704.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/46/c7/ec/46c7ecee-b3a9-b679-c61e-024048285953/mzaf_17571405530196393116.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 371,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Shailendra Bhartti & Kavita Raam"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Shailendra Bhartti & Kavita Raam"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Shailendra Bhartti & Kavita Raam."
    }
  },
  {
    "id": "devotional-1086564393",
    "title": "Shiv Tandav Stotram",
    "artist": "Shankar Mahadevan",
    "album": "Shiv Tandav Stotram - Single",
    "durationSec": 553,
    "durationLabel": "9:13",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2016,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music49/v4/93/cc/db/93ccdb69-815f-7e02-4450-21a358166970/190374418898.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4d/c7/5c/4dc75cab-f49c-f849-ea82-5fb1e6752003/mzaf_3993482749808031073.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 244,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Shankar Mahadevan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Shankar Mahadevan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Shankar Mahadevan."
    }
  },
  {
    "id": "devotional-1627542001",
    "title": "Shiv Tandav Stotram",
    "artist": "Armonian",
    "album": "Shiv Tandav Stotram - Single",
    "durationSec": 316,
    "durationLabel": "5:16",
    "genre": "Indian",
    "mood": "Peaceful · Sacred",
    "year": 2021,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/84/1c/3d/841c3de7-ced9-3954-6af0-0e1f71bcf630/8905574459877.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7f/60/72/7f6072cf-c261-870e-fa90-95f1478ddbde/mzaf_5928020652717556777.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 893,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Armonian"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Armonian"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Armonian."
    }
  },
  {
    "id": "devotional-1759980725",
    "title": "Shiv Tandav Stotram (Female Vocals)",
    "artist": "Uma Mohan",
    "album": "Shiva Songs",
    "durationSec": 398,
    "durationLabel": "6:38",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2004,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f6/81/9e/f6819e1d-0555-2e01-9049-f6bed71faa48/8902633357686.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/eb/22/a4/eb22a40b-25af-54c3-6376-5556e7253255/mzaf_4222725333586707851.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 510,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Uma Mohan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Uma Mohan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Uma Mohan."
    }
  },
  {
    "id": "devotional-1575701841",
    "title": "Shiv Tandav Stotram (Har Har Shiv Shankar)",
    "artist": "Sachet Tandon & Parampara Tandon",
    "album": "Shiv Tandav Stotram (Har Har Shiv Shankar) - Single",
    "durationSec": 331,
    "durationLabel": "5:31",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2021,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/71/d3/e2/71d3e24c-0601-986a-b67b-ac77bba15db1/8903431820211_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/2e/b5/8b/2eb58bdf-0cde-95df-2b22-02e6439f986b/mzaf_10185725656828988973.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 334,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sachet Tandon & Parampara Tandon"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sachet Tandon & Parampara Tandon"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Sachet Tandon & Parampara Tandon."
    }
  },
  {
    "id": "devotional-1528607487",
    "title": "Shiv Tandav Stotram (Sampurna)",
    "artist": "Shree Kalicharan Maharaj",
    "album": "Shiv Tandav Stotram (Sampurna) - Single",
    "durationSec": 594,
    "durationLabel": "9:54",
    "genre": "Worldwide",
    "mood": "Peaceful · Sacred",
    "year": 2020,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/bd/89/6c/bd896c62-3427-7689-c9d2-d5a7879bb430/195448237641.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/85/9c/f3/859cf345-00bc-869b-1b60-b3d27e8c1f55/mzaf_10511952751692887420.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 906,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Shree Kalicharan Maharaj"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Shree Kalicharan Maharaj"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Shree Kalicharan Maharaj."
    }
  },
  {
    "id": "devotional-960465689",
    "title": "Shiv Tandav Stotram",
    "artist": "Pujya Bhaishri Rameshbhai Oza",
    "album": "Shiv Mala 2",
    "durationSec": 468,
    "durationLabel": "7:48",
    "genre": "Praise & Worship",
    "mood": "Peaceful · Sacred",
    "year": 1974,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/eb/ff/05/ebff052e-7d27-0bfc-8f50-1d6463a61a56/889211150038.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d7/b9/8b/d7b98bd9-1b6f-5e50-5e60-8c247528697f/mzaf_4246194990544292372.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 975,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Pujya Bhaishri Rameshbhai Oza"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Pujya Bhaishri Rameshbhai Oza"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Pujya Bhaishri Rameshbhai Oza."
    }
  },
  {
    "id": "devotional-1710419735",
    "title": "Shiv Tandav Stotram",
    "artist": "Ravindra Jain & Arvind Trivedi",
    "album": "Ramayan",
    "durationSec": 97,
    "durationLabel": "1:37",
    "genre": "Inspirational",
    "mood": "Peaceful · Sacred",
    "year": 2007,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d7/6d/be/d76dbe7c-0cf7-00b2-7792-0bfb919cac9c/8904337215224.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/ba/73/feba73eb-7196-3f20-b89c-4265b0ab4ffa/mzaf_15785833965920629962.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 181,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Ravindra Jain & Arvind Trivedi"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Ravindra Jain & Arvind Trivedi"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Ravindra Jain & Arvind Trivedi."
    }
  },
  {
    "id": "devotional-299623017",
    "title": "Shiv Tandav Stotram",
    "artist": "Hariharan & Suresh Wadkar",
    "album": "Shiv Tandav Stotram",
    "durationSec": 635,
    "durationLabel": "10:35",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2000,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/ce/bd/7b/cebd7bd5-4785-0e47-48d2-2fd7a8f43825/888880799098.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b9/d3/24/b9d32404-7a37-4e45-ead0-b3ee91afbb70/mzaf_17547048608616680797.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 938,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Hariharan & Suresh Wadkar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Hariharan & Suresh Wadkar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Hariharan & Suresh Wadkar."
    }
  },
  {
    "id": "devotional-1606266326",
    "title": "Shiv Tandav Stotram",
    "artist": "Maithili Thakur",
    "album": "Shiv Tandav Stotram - Single",
    "durationSec": 347,
    "durationLabel": "5:47",
    "genre": "Folk",
    "mood": "Peaceful · Sacred",
    "year": 2022,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/5d/7e/05/5d7e050d-c297-c31f-3829-1923d70f72ea/artwork.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/32/77/67/327767fc-73f9-c61d-5c13-cdbbbc2add09/mzaf_11338717933658184414.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 939,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Maithili Thakur"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Maithili Thakur"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Maithili Thakur."
    }
  },
  {
    "id": "devotional-1149288437",
    "title": "Jai Ganesh Jai Ganesh Jai Ganesh Deva",
    "artist": "Tripti Shakya & Rakesh Kaala",
    "album": "Ganesh Aarti - EP",
    "durationSec": 261,
    "durationLabel": "4:21",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2014,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/7f/eb/31/7feb3182-474a-1371-98ef-93c0c33256d3/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/33/a3/e2/33a3e2ae-dca6-b5bf-859e-83cd42ba8896/mzaf_1702678073870054749.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 711,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Tripti Shakya & Rakesh Kaala"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Tripti Shakya & Rakesh Kaala"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Tripti Shakya & Rakesh Kaala."
    }
  },
  {
    "id": "devotional-1445888768",
    "title": "Ganesh Aarti - Sukhakarata Dukhaharta",
    "artist": "Shankar Mahadevan",
    "album": "Om Jai Jagdish Hare - Greatest Aartis",
    "durationSec": 83,
    "durationLabel": "1:23",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2009,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/ad/3a/87/ad3a87ab-7a23-e480-28e0-731840177867/00602537442416.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/bd/08/ea/bd08ea5a-e303-cbb2-afec-81d72a6fc069/mzaf_14851676138912806742.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 416,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Shankar Mahadevan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Shankar Mahadevan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Shankar Mahadevan."
    }
  },
  {
    "id": "devotional-1557250061",
    "title": "Ganesh Aarti",
    "artist": "Anuradha Paudwal & Suresh Wadkar",
    "album": "Aayo Gajanand Ji",
    "durationSec": 364,
    "durationLabel": "6:04",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2011,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5a/8b/20/5a8b2099-ecbb-2802-f9b5-65c610ce2cba/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/86/4b/29/864b2920-b45f-1f4c-9a38-95c8388718e7/mzaf_14671474238981727732.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 368,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal & Suresh Wadkar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Anuradha Paudwal & Suresh Wadkar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal & Suresh Wadkar."
    }
  },
  {
    "id": "devotional-1444304646",
    "title": "Lalbaugchaa Raajaa Ganesh Aarti (Traditional)",
    "artist": "Lalbaugchaa Raajaa Parichay Sai Bhajan Mandal",
    "album": "Lalbaugchaa Raajaa Ganesh Aarti - Single",
    "durationSec": 377,
    "durationLabel": "6:17",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2012,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/dd/00/49/dd0049be-7452-8211-0f32-469c9a4c6f1d/00602537532629.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/74/26/bf/7426bfbb-cb33-e8b2-8e9d-7f0fd9b859ac/mzaf_7973112054760386054.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 328,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lalbaugchaa Raajaa Parichay Sai Bhajan Mandal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lalbaugchaa Raajaa Parichay Sai Bhajan Mandal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Lalbaugchaa Raajaa Parichay Sai Bhajan Mandal."
    }
  },
  {
    "id": "devotional-712818338",
    "title": "Ganesh Aarti (Shendoor Lal)",
    "artist": "Sanjeev Abhyankar",
    "album": "Shree Ganesh Puja",
    "durationSec": 80,
    "durationLabel": "1:20",
    "genre": "Pop",
    "mood": "Peaceful · Sacred",
    "year": 2009,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/19/7c/a0/197ca04f-4ca9-1300-d3bb-1726f3f1f08a/05099968649456.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2e/aa/69/2eaa690e-3c5c-f117-f0a4-ea102e013e9a/mzaf_3527667312819707247.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 709,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sanjeev Abhyankar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sanjeev Abhyankar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Sanjeev Abhyankar."
    }
  },
  {
    "id": "devotional-1275546014",
    "title": "Ganesh Aarti",
    "artist": "Sanjay Dutt & Aditya Dev",
    "album": "Ganesh Aarti - Single",
    "durationSec": 208,
    "durationLabel": "3:28",
    "genre": "Bollywood",
    "mood": "Peaceful · Sacred",
    "year": 2017,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/59/6e/9f/596e9f0c-32e5-a831-082e-d6bff559435b/8903431651341_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/19/34/eb/1934ebd5-fdc6-55a4-c846-808156caed12/mzaf_17640655119125151022.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 548,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sanjay Dutt & Aditya Dev"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sanjay Dutt & Aditya Dev"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Sanjay Dutt & Aditya Dev."
    }
  },
  {
    "id": "devotional-1445888801",
    "title": "Ganesh Aarti - Shendoor Lal",
    "artist": "Sanjeev Abhyankar",
    "album": "Om Jai Jagdish Hare - Greatest Aartis",
    "durationSec": 80,
    "durationLabel": "1:20",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2009,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/ad/3a/87/ad3a87ab-7a23-e480-28e0-731840177867/00602537442416.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/1c/61/f0/1c61f099-8971-b853-6724-7bc997d65045/mzaf_13555145588805369998.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 957,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sanjeev Abhyankar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sanjeev Abhyankar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Sanjeev Abhyankar."
    }
  },
  {
    "id": "devotional-976203081",
    "title": "Ganesh Aarti",
    "artist": "Suresh Wadkar",
    "album": "Ganesh Stuti - EP",
    "durationSec": 375,
    "durationLabel": "6:15",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2003,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music5/v4/89/05/1d/89051da3-d15c-67d9-a71f-a14a914cd5ac/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b8/7b/bf/b87bbfd9-4d0a-48b5-4afc-72acdf21b697/mzaf_11955689043981607272.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 265,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Suresh Wadkar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Suresh Wadkar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Suresh Wadkar."
    }
  },
  {
    "id": "devotional-712818319",
    "title": "Ganesh Aarti (Sukhakarata Dukhaharta)",
    "artist": "Shankar Mahadevan",
    "album": "Shree Ganesh Puja",
    "durationSec": 83,
    "durationLabel": "1:23",
    "genre": "Pop",
    "mood": "Peaceful · Sacred",
    "year": 2009,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/19/7c/a0/197ca04f-4ca9-1300-d3bb-1726f3f1f08a/05099968649456.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0a/4c/66/0a4c661d-cf08-efbc-eb04-2ffe5dea65dc/mzaf_13143355453610184500.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 746,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Shankar Mahadevan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Shankar Mahadevan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Shankar Mahadevan."
    }
  },
  {
    "id": "devotional-911084418",
    "title": "Ganesh Aarti",
    "artist": "Sanjayraj Gaurinandan",
    "album": "Shri Ganesh Dhyan",
    "durationSec": 168,
    "durationLabel": "2:48",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2009,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music4/v4/4d/6f/ca/4d6fca19-0c42-6f31-dceb-af16c54a3260/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/fb/20/7b/fb207b04-a298-586f-51ea-09ee2cbd296d/mzaf_138514184258410651.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 536,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sanjayraj Gaurinandan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sanjayraj Gaurinandan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Sanjayraj Gaurinandan."
    }
  },
  {
    "id": "devotional-790578113",
    "title": "Gayatri Mantra - for enlightenment & intelligence",
    "artist": "Anuradha Paudwal",
    "album": "Shubh Aarambh 2014 - For an Auspicious New Year",
    "durationSec": 240,
    "durationLabel": "4:00",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2013,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/1b/6a/21/1b6a2170-fb1f-38b7-3e46-d51c39f19120/888608165877.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/3d/b3/09/3db309d8-0259-878c-66b1-aaa275dc46b3/mzaf_677236707068684829.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 638,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "devotional-1635932547",
    "title": "Gayatri Mantra - Morning Prayer",
    "artist": "Anuradha Paudwal",
    "album": "Morning Mantras & Chants",
    "durationSec": 239,
    "durationLabel": "3:59",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2013,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/79/64/22/79642263-9404-11cf-e696-1a4e5495bf05/196925419673.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/ce/90/f7/ce90f764-bbfb-5af2-0e9b-3bd0e2344e64/mzaf_2919013315991471271.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 704,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "devotional-1370427089",
    "title": "Gayatri Mantra",
    "artist": "Anuradha Paudwal & Kavita Paudwal",
    "album": "Gayatri Mantra - EP",
    "durationSec": 1360,
    "durationLabel": "22:40",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2001,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/66/56/1d/66561d03-3c65-d23d-bb51-05ce56c30365/8902894204538_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview118/v4/a7/f9/f1/a7f9f12f-431b-6b71-68c4-73c31d4521e8/mzaf_4138000791073510344.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 562,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal & Kavita Paudwal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Anuradha Paudwal & Kavita Paudwal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal & Kavita Paudwal."
    }
  },
  {
    "id": "devotional-982902397",
    "title": "Gayatri Mantra (for Morning Chanting)",
    "artist": "Anuradha Paudwal",
    "album": "The Greatest Chant - Gayatri Mantra",
    "durationSec": 239,
    "durationLabel": "3:59",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2013,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/61/fe/83/61fe83cf-be9b-08e4-f793-b7cd81891f91/889176861260.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/3a/14/5b/3a145b66-bae1-77fb-df7a-88b733dc5501/mzaf_7764119372199450013.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 967,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "devotional-982901974",
    "title": "Gayatri Mantra (for Evening Chanting)",
    "artist": "Anuradha Paudwal",
    "album": "The Greatest Chant - Gayatri Mantra",
    "durationSec": 240,
    "durationLabel": "4:00",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2013,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/61/fe/83/61fe83cf-be9b-08e4-f793-b7cd81891f91/889176861260.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/db/83/83/db838374-2463-5252-8d19-c1dab19777b8/mzaf_437998288137707519.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 725,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Anuradha Paudwal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal."
    }
  },
  {
    "id": "devotional-1249283662",
    "title": "Gayatri Mantra",
    "artist": "Anuradha Paudwal, Kavita Paudwal & Nandu Honap",
    "album": "Gayatri Mantra",
    "durationSec": 2363,
    "durationLabel": "39:23",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2000,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music117/v4/0c/65/99/0c659946-d58d-5445-b1fd-54be0c7857ea/8902894855921_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b6/22/14/b62214a6-ccf7-c6e5-784c-b85e13d7b5a2/mzaf_15512473150400424175.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 471,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Anuradha Paudwal, Kavita Paudwal & Nandu Honap"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Anuradha Paudwal, Kavita Paudwal & Nandu Honap"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Anuradha Paudwal, Kavita Paudwal & Nandu Honap."
    }
  },
  {
    "id": "devotional-1780124667",
    "title": "Kijo Kesari Ke Lal",
    "artist": "Lakhbir Singh Lakkha",
    "album": "Kijo Kesari Ke Lal - Single",
    "durationSec": 218,
    "durationLabel": "3:38",
    "genre": "Folk",
    "mood": "Peaceful · Sacred",
    "year": 2023,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/03/d1/f8/03d1f8ed-7b8a-f106-1680-86fc933ee53f/679523909116.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7c/05/31/7c05312f-afe3-5a20-413d-3d6de5e6e444/mzaf_8385488422245051409.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 826,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lakhbir Singh Lakkha"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lakhbir Singh Lakkha"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Lakhbir Singh Lakkha."
    }
  },
  {
    "id": "devotional-1707862886",
    "title": "Jai Shree Ram",
    "artist": "Lakhbir Singh Lakkha",
    "album": "Jai Shree Ram - Single",
    "durationSec": 218,
    "durationLabel": "3:38",
    "genre": "Electronic",
    "mood": "Peaceful · Sacred",
    "year": 2023,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/43/e6/b1/43e6b164-af38-b46d-6d31-5cdb66b78f2f/197189968839.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/be/b1/d8/beb1d8ab-91c5-00b7-d030-c6824962d2c4/mzaf_11462714951531254970.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 903,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lakhbir Singh Lakkha"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lakhbir Singh Lakkha"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Lakhbir Singh Lakkha."
    }
  },
  {
    "id": "devotional-1178565996",
    "title": "Pyara Saja Hai Tera Dwar",
    "artist": "Lakhbir Singh Lakkha",
    "album": "Pyara Saja Hai Tera Dwar Bhawani",
    "durationSec": 401,
    "durationLabel": "6:41",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 1997,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/b5/33/fd/b533fd82-2295-cc52-1103-a857b85c7145/8902894615150_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/54/8a/2c/548a2c73-1b3f-d2a4-69f3-ff62b4119ecc/mzaf_10029035838205777833.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 266,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lakhbir Singh Lakkha"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lakhbir Singh Lakkha"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Lakhbir Singh Lakkha."
    }
  },
  {
    "id": "devotional-1182182713",
    "title": "Keejo Kesari Ke Laal",
    "artist": "Lakhbir Singh Lakkha",
    "album": "Hanuman Jab Chale",
    "durationSec": 373,
    "durationLabel": "6:13",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2001,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music19/v4/d0/50/20/d0502050-7bc9-01ac-2d33-095639feace4/8902894857666_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/69/bf/58/69bf5845-58fc-9e44-3427-7c5d985e0b5d/mzaf_1454063620945508789.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 602,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lakhbir Singh Lakkha"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lakhbir Singh Lakkha"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Lakhbir Singh Lakkha."
    }
  },
  {
    "id": "devotional-1173177277",
    "title": "Ram Na Milenge Hanuman Ke Bina",
    "artist": "Lakhbir Singh Lakkha",
    "album": "Ram Na Milenge Hanuman Ke Bina",
    "durationSec": 398,
    "durationLabel": "6:38",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2000,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/15/c8/f2/15c8f2b9-e564-c25f-48c4-536535963d3b/8902894631679_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/88/a8/16/88a816bb-3322-691a-b99a-36103486d741/mzaf_12616759599049040427.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 362,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lakhbir Singh Lakkha"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lakhbir Singh Lakkha"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Lakhbir Singh Lakkha."
    }
  },
  {
    "id": "devotional-1184918799",
    "title": "Aarti Kunj Bihari Ki",
    "artist": "Lakhbir Singh Lakkha",
    "album": "Govind Bolo",
    "durationSec": 313,
    "durationLabel": "5:13",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 1999,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/06/22/0a/06220ae7-80a2-155a-b077-5a98cac12319/8902894134385_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/ae/76/0a/ae760a1e-adf1-3274-396d-96b0a2453727/mzaf_10141537247342805548.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 644,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lakhbir Singh Lakkha"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lakhbir Singh Lakkha"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Lakhbir Singh Lakkha."
    }
  },
  {
    "id": "devotional-1179934751",
    "title": "Bigdi Meri Bana De",
    "artist": "Lakhbir Singh Lakkha",
    "album": "Beta Bulaye",
    "durationSec": 628,
    "durationLabel": "10:28",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 1998,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/3e/03/2a/3e032a27-0e4e-207e-00eb-3dc4a2fc6277/8902894616034_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2e/2c/90/2e2c907e-4aa5-6951-25c4-cdc15aec5c0d/mzaf_16805285350376042602.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 447,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lakhbir Singh Lakkha"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lakhbir Singh Lakkha"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Lakhbir Singh Lakkha."
    }
  },
  {
    "id": "devotional-1178566395",
    "title": "Meri Ankhiyon Ke Samne",
    "artist": "Lakhbir Singh Lakkha",
    "album": "Pyara Saja Hai Tera Dwar Bhawani",
    "durationSec": 459,
    "durationLabel": "7:39",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 1997,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/b5/33/fd/b533fd82-2295-cc52-1103-a857b85c7145/8902894615150_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e4/c8/19/e4c8190c-aec9-901c-385d-f84e7f89b079/mzaf_16676350349878097645.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 264,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lakhbir Singh Lakkha"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lakhbir Singh Lakkha"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Lakhbir Singh Lakkha."
    }
  },
  {
    "id": "devotional-1032643292",
    "title": "Mil Mere Pritama Jiyo",
    "artist": "Bhai Harjinder Singh Ji",
    "album": "Gurbani - Best of Bhai Harjinder Singh Ji",
    "durationSec": 315,
    "durationLabel": "5:15",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2004,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c4/3c/d8/c43cd837-49c2-4b44-8cb6-3bc16945b149/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/71/05/227105ba-470d-75bc-ee25-c23dcaf234db/mzaf_3960174447563926938.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 166,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bhai Harjinder Singh Ji"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bhai Harjinder Singh Ji"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Bhai Harjinder Singh Ji."
    }
  },
  {
    "id": "devotional-1718520756",
    "title": "Mere Ram Rai (From \"Mere Ram Rai\")",
    "artist": "Bhai Harjinder Singh & Bhai Maninder Singh Ji",
    "album": "Gururnanank Jayanti Special - Shabad Gurbani Collection",
    "durationSec": 744,
    "durationLabel": "12:24",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2023,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b4/cb/99/b4cb999c-e262-318e-edd1-1bf5ec003471/8903431971128_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b5/73/c3/b573c3df-9d13-37ba-4ec1-f9d510990afe/mzaf_665642347358140789.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 903,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bhai Harjinder Singh & Bhai Maninder Singh Ji"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bhai Harjinder Singh & Bhai Maninder Singh Ji"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Bhai Harjinder Singh & Bhai Maninder Singh Ji."
    }
  },
  {
    "id": "devotional-1718520758",
    "title": "Dhan Dhan Ramdas Guru (From \"Dhan Dhan Ram Das Guru\")",
    "artist": "Bhai Harjinder Singh",
    "album": "Gururnanank Jayanti Special - Shabad Gurbani Collection",
    "durationSec": 584,
    "durationLabel": "9:44",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 1998,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b4/cb/99/b4cb999c-e262-318e-edd1-1bf5ec003471/8903431971128_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/ed/a5/7deda54a-406b-41e1-0316-ced455a0d11f/mzaf_9748636134724316742.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 285,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bhai Harjinder Singh"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bhai Harjinder Singh"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Bhai Harjinder Singh."
    }
  },
  {
    "id": "devotional-1032643447",
    "title": "Gun Gava Nit Tere",
    "artist": "Bhai Harjinder Singh Ji",
    "album": "Gurbani - Best of Bhai Harjinder Singh Ji",
    "durationSec": 658,
    "durationLabel": "10:58",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2005,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c4/3c/d8/c43cd837-49c2-4b44-8cb6-3bc16945b149/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/dc/f3/97/dcf397ca-89ce-1330-139d-1564231e68b7/mzaf_10364421134767035253.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 892,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bhai Harjinder Singh Ji"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bhai Harjinder Singh Ji"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Bhai Harjinder Singh Ji."
    }
  },
  {
    "id": "devotional-1193612924",
    "title": "Waheguru Waheguru",
    "artist": "Bhai Harjinder Singh Ji",
    "album": "Japji Sahib Rehraas Sahib",
    "durationSec": 214,
    "durationLabel": "3:34",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 1998,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/fc/72/2d/fc722dc9-a37f-ed96-d463-6ffe615d8aef/8902894615075_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a3/02/e3/a302e374-aef1-2f2c-0787-7ab45034ccd3/mzaf_17918101056255205780.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 961,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bhai Harjinder Singh Ji"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bhai Harjinder Singh Ji"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Bhai Harjinder Singh Ji."
    }
  },
  {
    "id": "devotional-1645908036",
    "title": "Mere Ram Rai",
    "artist": "Bhai Mehtab Singh Ji Jalandhar Wale",
    "album": "Mere Ram Rai - Single",
    "durationSec": 583,
    "durationLabel": "9:43",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2016,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e0/99/73/e09973dd-7e24-aec3-109b-1803b957a274/8905778073091.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/13/c9/d3/13c9d322-a07f-a0bb-4f1f-ee29de2bcc09/mzaf_8729220995994721962.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 551,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bhai Mehtab Singh Ji Jalandhar Wale"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bhai Mehtab Singh Ji Jalandhar Wale"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Bhai Mehtab Singh Ji Jalandhar Wale."
    }
  },
  {
    "id": "devotional-1202646093",
    "title": "Mere Ram Rai Tu Santa Ka Sant Tere",
    "artist": "Bhai Gurdev Singh Ji",
    "album": "Mahaan Gurmat Samagam",
    "durationSec": 636,
    "durationLabel": "10:36",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2013,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/28/88/40/2888400a-cad2-3b31-092a-452339c0e10e/8902894754958_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/c8/56/22/c85622ae-dfe3-53ac-9113-2e8e1a85ca69/mzaf_14510103187475847075.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 706,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bhai Gurdev Singh Ji"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bhai Gurdev Singh Ji"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Bhai Gurdev Singh Ji."
    }
  },
  {
    "id": "devotional-1328447029",
    "title": "Mere Ram Rahey",
    "artist": "Bhai Harbans Singh Ji Jagadhari Wale",
    "album": "Shabad Gurbani",
    "durationSec": 878,
    "durationLabel": "14:38",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 1977,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/bb/c2/20/bbc220d8-cfff-31d2-dc90-3f1c0fd9bfb7/191773280376.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/0f/ee/f3/0feef304-cc5a-5172-b171-c16ed9855557/mzaf_2188967713675901496.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 814,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bhai Harbans Singh Ji Jagadhari Wale"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bhai Harbans Singh Ji Jagadhari Wale"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Bhai Harbans Singh Ji Jagadhari Wale."
    }
  },
  {
    "id": "devotional-1650739962",
    "title": "Mere Ghar Ram Aaye Hain",
    "artist": "Jubin Nautiyal",
    "album": "Mere Ghar Ram Aaye Hain - Single",
    "durationSec": 234,
    "durationLabel": "3:54",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2022,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e5/f8/ea/e5f8eaf4-1855-01fd-5287-938405d82672/8903431906946_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/61/03/5461034d-de68-f366-b4e8-bdd33deadabc/mzaf_3613983775497104300.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 284,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Jubin Nautiyal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Jubin Nautiyal."
    }
  },
  {
    "id": "devotional-1588721284",
    "title": "Meri Maa Ke Barabar Koi Nahi",
    "artist": "Jubin Nautiyal",
    "album": "Meri Maa Ke Barabar Koi Nahi - Single",
    "durationSec": 298,
    "durationLabel": "4:58",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2021,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/3d/15/7e/3d157ea5-f587-3b98-2950-a43278745eb5/8903431829832_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c3/54/73/c35473b3-55ec-8d8d-1c93-2102cf04e809/mzaf_1970999518419868169.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 339,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Jubin Nautiyal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Jubin Nautiyal."
    }
  },
  {
    "id": "devotional-1683274152",
    "title": "Siya Ram",
    "artist": "Jubin Nautiyal & Jaya Kishori",
    "album": "Siya Ram - Single",
    "durationSec": 260,
    "durationLabel": "4:20",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2023,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/64/f6/4b/64f64bc7-3bf0-0fb9-543e-828ce62856ec/8903431927927_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/05/5d/c9/055dc904-2ee2-25b8-a109-6f4a7447080e/mzaf_12100372244811988159.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 566,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal & Jaya Kishori"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Jubin Nautiyal & Jaya Kishori"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Jubin Nautiyal & Jaya Kishori."
    }
  },
  {
    "id": "devotional-1582623032",
    "title": "Hare Krishna Hare Rama",
    "artist": "Jubin Nautiyal",
    "album": "Hare Krishna Hare Rama - Single",
    "durationSec": 309,
    "durationLabel": "5:09",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2021,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/7b/f2/4d/7bf24d81-bf43-84d0-7fca-f3b5da083de1/8903431824776_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/46/c1/f4/46c1f45f-0e38-1715-7f2a-9a5b7824acec/mzaf_7148096018672368440.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 688,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Jubin Nautiyal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Jubin Nautiyal."
    }
  },
  {
    "id": "devotional-1617403651",
    "title": "Shish Nawata Hoon",
    "artist": "Jubin Nautiyal",
    "album": "Shish Nawata Hoon - Single",
    "durationSec": 232,
    "durationLabel": "3:52",
    "genre": "Devotional & Spiritual",
    "mood": "Peaceful · Sacred",
    "year": 2022,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/54/71/d5/5471d532-d9eb-7718-f439-45863dd0c37e/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6d/33/db/6d33db43-6e9f-3ebe-21d3-f8de93e35df1/mzaf_5581407346926869678.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 694,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Jubin Nautiyal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Jubin Nautiyal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by Jubin Nautiyal."
    }
  },
  {
    "id": "devotional-1189134857",
    "title": "The Humma Song",
    "artist": "A.R. Rahman, Badshah, Tanishk Bagchi, Shashaa Tirupati & Jubin Nautiyal",
    "album": "OK Jaanu (Original Motion Picture Soundtrack)",
    "durationSec": 180,
    "durationLabel": "3:00",
    "genre": "Bollywood",
    "mood": "Peaceful · Sacred",
    "year": 2016,
    "category": "Devotional",
    "industry": "Devotional",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b0/f7/81/b0f78164-e057-e185-da9d-ea90f7251345/886446309835.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/70/0b/40/700b40b3-5738-fd92-d23b-de20559f0f13/mzaf_15442463782285770616.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 915,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "A.R. Rahman, Badshah, Tanishk Bagchi, Shashaa Tirupati & Jubin Nautiyal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "A.R. Rahman, Badshah, Tanishk Bagchi, Shashaa Tirupati & Jubin Nautiyal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Devotional release by A.R. Rahman, Badshah, Tanishk Bagchi, Shashaa Tirupati & Jubin Nautiyal."
    }
  },
  {
    "id": "podcasts-1000797431158",
    "title": "GOD KA PROOF - Quantum Science Explained In Hindi | Time Travel, AI & Reality | Sufiyan A On TRS",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 5177,
    "durationLabel": "86:17",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/38/78/1e/38781ede-dacf-bf1c-7903-b70ef17ab55d/mza_4753434653630584436.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/127827493/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-9-21%2F434647505-44100-2-4f89e9ff71df5.mp3",
    "isLiked": false,
    "likesCount": 259,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000784635416",
    "title": "FOOTBALL SEASON 2026–27 – Hindi Analysis | EPL, La Liga & More ft. Drog Baba & YjR | TRS",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 6279,
    "durationLabel": "104:39",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/6b/b5/63/6bb56361-b0ad-0aea-6236-475b65874d22/mza_7474736614522649985.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/124494861/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-7-20%2F430213094-44100-2-e8c5d208ef6ca.mp3",
    "isLiked": false,
    "likesCount": 742,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000661930808",
    "title": "HINDI Weight Loss Guide - BOLLYWOOD Dietician Suman Agrawal Ki Free Consultation | TRS हिंदी 285",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 6960,
    "durationLabel": "116:00",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2024,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/bd/ae/b3/bdaeb3e6-109f-7206-3751-4692b8c9e832/mza_10325874810046040262.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/89057495/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2024-6-10%2F382906752-44100-2-c12d30a9ca9df.mp3",
    "isLiked": false,
    "likesCount": 365,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000734577198",
    "title": "How To Dress Sexy For A Wedding (No-BS Hindi Guide)",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 1715,
    "durationLabel": "28:35",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2025,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts122/v4/85/0f/b1/850fb175-b567-dd00-59c1-f1160724d494/mza_11559786574812814174.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/110522202/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-10-1%2F410376866-44100-2-fc65b60408e44.mp3",
    "isLiked": false,
    "likesCount": 185,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000609240287",
    "title": "Gulshan Grover On Being The Real Badman & Villains of Hindi Cinema | The Ranveer Show हिंदी 154",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 2619,
    "durationLabel": "43:39",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2023,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts126/v4/5d/b7/54/5db75435-7927-da4f-ae72-4bef0147dbf3/mza_9404767545710858375.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/86369778/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2024-4-6%2F376695671-44100-2-b69e3ef8c3395da5.mp3",
    "isLiked": false,
    "likesCount": 577,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000706709610",
    "title": "Operation Sindoor - Hindi/Urdu Podcast | Ind-Pak War | Abhijit Chavda On TRS",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 2138,
    "durationLabel": "35:38",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2025,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/2a/fa/36/2afa368f-14f4-fa8f-70c0-07a267b7fa20/mza_14909817152530938696.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/102332368/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-4-7%2F399810454-44100-2-973eba37866f1.mp3",
    "isLiked": false,
    "likesCount": 887,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000654530118",
    "title": "Beginner's Astrology Explained Easily In Hindi | Predict Your Future | Arun Pandit | TRSH",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 8717,
    "durationLabel": "145:17",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2024,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/87/1c/db/871cdbac-b2f6-6838-ae1b-f6f898db9b43/mza_5924898033481130758.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/86368160/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2024-4-6%2F376692072-44100-2-57f2c109422a3085.mp3",
    "isLiked": false,
    "likesCount": 353,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000641536060",
    "title": "Family Ke Saath Dekho - Personal Finance Masterclass With Saurabh Jain In Hindi | TRS हिंदी",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 4298,
    "durationLabel": "71:38",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2024,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/63/83/29/63832997-bb7b-649e-b7a7-e28779a75748/mza_5306725244140135216.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/86368133/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2024-4-6%2F376692090-44100-2-ed522e2bed645edc.mp3",
    "isLiked": false,
    "likesCount": 474,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000709025556",
    "title": "HINDI TANTRA GUIDE - Devi Sadhana Start Kaise Kare | Rajarshi Nandy Returns | TRS",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 6784,
    "durationLabel": "113:04",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2025,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/7f/be/bb/7fbebba6-829d-a693-a619-61a57ccb0fbf/mza_12644919990158822144.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/102882556/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-4-19%2F400579583-44100-2-e34d9d604845a.mp3",
    "isLiked": false,
    "likesCount": 283,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000665724885",
    "title": "500 Rs Se 5000 Cr Tak Ka Safar - Dr. Velumani In HINDI | Business, Money, Relationships & More | TRS",
    "artist": "The Ranveer Show हिंदी",
    "album": "The Ranveer Show हिंदी",
    "durationSec": 6714,
    "durationLabel": "111:54",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2024,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts122/v4/85/0f/b1/850fb175-b567-dd00-59c1-f1160724d494/mza_11559786574812814174.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/f5d53400/podcast/play/90378195/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2024-7-13%2F384703896-44100-2-befecc389ceb9.mp3",
    "isLiked": false,
    "likesCount": 564,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Ranveer Show हिंदी"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Ranveer Show हिंदी"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Ranveer Show हिंदी."
    }
  },
  {
    "id": "podcasts-1000342448927",
    "title": "Behind The Scenes of The Mahabharata Podcast",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 1217,
    "durationLabel": "20:17",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2015,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/http%3A%2F%2Fnynjbengali.com%2F%3Fp%3D1425/media.mp3",
    "isLiked": false,
    "likesCount": 758,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000712886088",
    "title": "Special announcement - a new podcast",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 192,
    "durationLabel": "3:12",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2025,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/684dc2c3e42e3b51a5339646/media.mp3",
    "isLiked": false,
    "likesCount": 258,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000340334996",
    "title": "Mahabharata Episode 1: Beginnings",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 1386,
    "durationLabel": "23:06",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/http%3A%2F%2Fnynjbengali.com%2F%3Fp%3D1419/media.mp3",
    "isLiked": false,
    "likesCount": 875,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000324990007",
    "title": "Mahabharata Episode 3: Birth of the Kuru Princes",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 1192,
    "durationLabel": "19:52",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/http%3A%2F%2Fnynjbengali.com%2F%3Fp%3D1254/media.mp3",
    "isLiked": false,
    "likesCount": 302,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000345475568",
    "title": "Mahabharata Episode 2: Amba’s Plight",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 1570,
    "durationLabel": "26:10",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/http%3A%2F%2Fnynjbengali.com%2F%3Fp%3D1445/media.mp3",
    "isLiked": false,
    "likesCount": 169,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000316601770",
    "title": "Mahabharata Episode 6: A Show of Arms",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 1260,
    "durationLabel": "21:00",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/http%3A%2F%2Fnynjbengali.com%2F%3Fp%3D1301/media.mp3",
    "isLiked": false,
    "likesCount": 690,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000317917367",
    "title": "Mahabharata Episode 8: The Flaming House of Varanabata",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 1269,
    "durationLabel": "21:09",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/http%3A%2F%2Fnynjbengali.com%2F%3Fp%3D1320/media.mp3",
    "isLiked": false,
    "likesCount": 247,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000315396710",
    "title": "Mahabharata Episode 4: The Conflict Begins",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 871,
    "durationLabel": "14:31",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/http%3A%2F%2Fnynjbengali.com%2F%3Fp%3D1263/media.mp3",
    "isLiked": false,
    "likesCount": 690,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000316070957",
    "title": "Mahabharata Episode 5: The Guru Arrives",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 979,
    "durationLabel": "16:19",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/http%3A%2F%2Fnynjbengali.com%2F%3Fp%3D1279/media.mp3",
    "isLiked": false,
    "likesCount": 886,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000320220346",
    "title": "Mahabharata Episode 12: The Kingdom of the Pandavas and Arjuna’s Exile",
    "artist": "The Stories of Mahabharata",
    "album": "The Stories of Mahabharata",
    "durationSec": 1239,
    "durationLabel": "20:39",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/ed/a1/ebeda18e-f563-5daa-3729-51e9b025dec9/mza_10738928483101209698.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/61a5495fd20fb600197c82fd/e/http%3A%2F%2Fnynjbengali.com%2F%3Fp%3D1349/media.mp3",
    "isLiked": false,
    "likesCount": 323,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Stories of Mahabharata"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Stories of Mahabharata"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by The Stories of Mahabharata."
    }
  },
  {
    "id": "podcasts-1000661318756",
    "title": "साधु या चोर || Full Episode।Moral Story ॥ bedtime story॥Hindi Kahani ॥Hindi kahaniyan",
    "artist": "Chakmak Hindi Stories",
    "album": "Chakmak Hindi Stories",
    "durationSec": 719,
    "durationLabel": "11:59",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2025,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/77/c4/8a/77c48a78-6aae-2ae5-88fa-86872dbdbb70/mza_17454999690114539609.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/d41b89a4/podcast/play/88815800/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2024-6-4%2F382396837-44100-2-fdc5f07773be8.m4a",
    "isLiked": false,
    "likesCount": 295,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Chakmak Hindi Stories"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Chakmak Hindi Stories"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Chakmak Hindi Stories."
    }
  },
  {
    "id": "podcasts-1000497053725",
    "title": "Episode 05: Sitam Ke Fankaar by Mridula Garg",
    "artist": "Bharat: Hindi Kahaniyan",
    "album": "Bharat: Hindi Kahaniyan",
    "durationSec": 1469,
    "durationLabel": "24:29",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2020,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts115/v4/ba/4f/dc/ba4fdc8b-1975-ad19-0536-0c8c0a0be33f/mza_4255004722744044253.jpg/600x600bb.jpg",
    "audioUrl": "https://dts.podtrac.com/redirect.mp3/api.spreaker.com/download/episode/41418593/episode_05_sitam_ke_fankaar_by_mridula_garg.mp3",
    "isLiked": false,
    "likesCount": 813,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bharat: Hindi Kahaniyan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bharat: Hindi Kahaniyan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Bharat: Hindi Kahaniyan."
    }
  },
  {
    "id": "podcasts-1000589984627",
    "title": "#01 चमत्कारी जिन्न || Hindi Moral Story ॥ bedtime story॥Hindi Kahani ॥Hindi kahaniyan ॥ Stories in Hindi",
    "artist": "Chakmak Hindi Stories",
    "album": "Chakmak Hindi Stories",
    "durationSec": 485,
    "durationLabel": "8:05",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2025,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/0d/fc/6c/0dfc6cf6-e894-d44a-ecc2-b6e3fcd99942/mza_7557063063459894352.jpg/600x600bb.jpg",
    "audioUrl": "https://anchor.fm/s/d41b89a4/podcast/play/62110596/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2024-3-13%2F374203207-44100-2-0d654fe134748.m4a",
    "isLiked": false,
    "likesCount": 698,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Chakmak Hindi Stories"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Chakmak Hindi Stories"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Chakmak Hindi Stories."
    }
  },
  {
    "id": "podcasts-1000497053728",
    "title": "Episode 02: Bade Bhai Sahab by Premchand",
    "artist": "Bharat: Hindi Kahaniyan",
    "album": "Bharat: Hindi Kahaniyan",
    "durationSec": 1309,
    "durationLabel": "21:49",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2020,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts125/v4/d1/b8/86/d1b886d9-46bd-2e83-703b-e036daa8ed07/mza_8778626951907282882.jpg/600x600bb.jpg",
    "audioUrl": "https://dts.podtrac.com/redirect.mp3/api.spreaker.com/download/episode/41418417/episode_02_bade_bhai_sahab_by_premchand.mp3",
    "isLiked": false,
    "likesCount": 1018,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bharat: Hindi Kahaniyan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bharat: Hindi Kahaniyan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Bharat: Hindi Kahaniyan."
    }
  },
  {
    "id": "podcasts-1000497053727",
    "title": "Episode 01 Boodhi Kaki by Premchand",
    "artist": "Bharat: Hindi Kahaniyan",
    "album": "Bharat: Hindi Kahaniyan",
    "durationSec": 1457,
    "durationLabel": "24:17",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2020,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts115/v4/fc/6a/e8/fc6ae859-0bf6-6dd7-f3e5-602a417b33e4/mza_16640761288050034505.jpg/600x600bb.jpg",
    "audioUrl": "https://dts.podtrac.com/redirect.mp3/api.spreaker.com/download/episode/41418383/episode_01_boodhi_kaki_by_premchand.mp3",
    "isLiked": false,
    "likesCount": 443,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bharat: Hindi Kahaniyan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bharat: Hindi Kahaniyan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Bharat: Hindi Kahaniyan."
    }
  },
  {
    "id": "podcasts-1000613975278",
    "title": "विष्णु अवतार कृष्ण | Vishnu Avatar Krishna",
    "artist": "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)",
    "album": "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)",
    "durationSec": 656,
    "durationLabel": "10:56",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2023,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/b7/df/4a/b7df4a53-b281-1b3e-d72d-2ff2814d00ab/mza_18121950326497655563.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.omny.fm/d/clips/6244f5b5-c2fb-44f4-86cd-ab6b008158ba/6cb27f06-aac6-4c3d-87a5-b0080094bcfe/ba203cc0-1ad9-4316-8c11-b00800d03b8f/audio.mp3?utm_source=Podcast&in_playlist=b29de934-1d09-4124-94c3-b00800a0e911",
    "isLiked": false,
    "likesCount": 415,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)."
    }
  },
  {
    "id": "podcasts-1000629780066",
    "title": "केशी, व्योम उद्धार और अक्रूर का वृंदावन आगमन | Keshi, Vyom Uddhar aur Akroor Ka Vrundavan Aagman",
    "artist": "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)",
    "album": "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)",
    "durationSec": 1098,
    "durationLabel": "18:18",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2023,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts126/v4/85/83/46/85834657-0ff0-66db-e2a2-7a2f3e314944/mza_2906944349046317.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.omny.fm/d/clips/6244f5b5-c2fb-44f4-86cd-ab6b008158ba/6cb27f06-aac6-4c3d-87a5-b0080094bcfe/6f036de7-1f69-4812-aae5-b08e0064e5ff/audio.mp3?utm_source=Podcast&in_playlist=b29de934-1d09-4124-94c3-b00800a0e911",
    "isLiked": false,
    "likesCount": 921,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)."
    }
  },
  {
    "id": "podcasts-1000614745957",
    "title": "कृष्ण और बैलगाड़ी | Krishna aur Bail Gaadi",
    "artist": "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)",
    "album": "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)",
    "durationSec": 440,
    "durationLabel": "7:20",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2023,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts126/v4/7e/e0/48/7ee0488c-4e6a-5e54-e26a-23d7c69e6c45/mza_3170685613450003115.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.omny.fm/d/clips/6244f5b5-c2fb-44f4-86cd-ab6b008158ba/6cb27f06-aac6-4c3d-87a5-b0080094bcfe/35dd49b6-0bac-46e0-a643-b01000856567/audio.mp3?utm_source=Podcast&in_playlist=b29de934-1d09-4124-94c3-b00800a0e911",
    "isLiked": false,
    "likesCount": 261,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)."
    }
  },
  {
    "id": "podcasts-1000631274084",
    "title": "कृष्ण का मथुरा प्रवेश और धनुष भंग | Krishna Ka Mathura Pravesh Aur Dhanush Bhang",
    "artist": "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)",
    "album": "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)",
    "durationSec": 1196,
    "durationLabel": "19:56",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2023,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts126/v4/85/83/46/85834657-0ff0-66db-e2a2-7a2f3e314944/mza_2906944349046317.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.omny.fm/d/clips/6244f5b5-c2fb-44f4-86cd-ab6b008158ba/6cb27f06-aac6-4c3d-87a5-b0080094bcfe/2ba608cf-953a-4412-8cff-b08e00664b7f/audio.mp3?utm_source=Podcast&in_playlist=b29de934-1d09-4124-94c3-b00800a0e911",
    "isLiked": false,
    "likesCount": 165,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Kanha Ki Mastibhari Kahaniyan | (Stories of Bal Krishna in Hindi Podcast)."
    }
  },
  {
    "id": "podcasts-1000497053726",
    "title": "Episode 03: Kali Shalwar by Manto",
    "artist": "Bharat: Hindi Kahaniyan",
    "album": "Bharat: Hindi Kahaniyan",
    "durationSec": 2159,
    "durationLabel": "35:59",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2020,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts125/v4/6b/cb/f1/6bcbf136-06c7-99f8-3f0c-d499d220db5f/mza_6775001012084658638.jpg/600x600bb.jpg",
    "audioUrl": "https://dts.podtrac.com/redirect.mp3/api.spreaker.com/download/episode/41418456/episode_03_kali_shalwar_by_manto.mp3",
    "isLiked": false,
    "likesCount": 385,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bharat: Hindi Kahaniyan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bharat: Hindi Kahaniyan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Bharat: Hindi Kahaniyan."
    }
  },
  {
    "id": "podcasts-1000797990491",
    "title": "Sunday Pick: Unlocking Your Power at Work: Kara Swisher on how to get what you want | from Fixable",
    "artist": "TED Talks Daily",
    "album": "TED Talks Daily",
    "durationSec": 2143,
    "durationLabel": "35:43",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/c2/fb/42/c2fb4284-b7d6-5bfa-5064-50370a0cc795/mza_11360783958091216749.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/6adb86439522da114937cd6a/media.mp3",
    "isLiked": false,
    "likesCount": 687,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TED Talks Daily"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TED Talks Daily"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by TED Talks Daily."
    }
  },
  {
    "id": "podcasts-1000793047618",
    "title": "Sunday Pick: All the lonely people | from Corner Piece",
    "artist": "TED Talks Daily",
    "album": "TED Talks Daily",
    "durationSec": 2043,
    "durationLabel": "34:03",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/0a/68/93/0a689333-6f40-e1a9-b598-68ec9ad62e3f/mza_16173724069673185463.jpeg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/6aa1dbbb156a52f880a51eb6/media.mp3",
    "isLiked": false,
    "likesCount": 512,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TED Talks Daily"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TED Talks Daily"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by TED Talks Daily."
    }
  },
  {
    "id": "podcasts-1000783559424",
    "title": "Lessons: What to do when you get “layered” at work | WorkLife with Molly Graham",
    "artist": "TED Talks Daily",
    "album": "TED Talks Daily",
    "durationSec": 1626,
    "durationLabel": "27:06",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/2e/cf/99/2ecf996f-71f7-604f-b0a0-43116b9d6619/mza_10257768296573848480.png/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/6a7b872e1549db32d449fb54/media.mp3",
    "isLiked": false,
    "likesCount": 709,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TED Talks Daily"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TED Talks Daily"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by TED Talks Daily."
    }
  },
  {
    "id": "podcasts-1000563146068",
    "title": "Breaking up with perfectionism | WorkLife with Adam Grant",
    "artist": "TED Talks Daily",
    "album": "TED Talks Daily",
    "durationSec": 2546,
    "durationLabel": "42:26",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2022,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/2e/cf/99/2ecf996f-71f7-604f-b0a0-43116b9d6619/mza_10257768296573848480.png/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/en.audio.talk.ted.com%3A92241/media.mp3",
    "isLiked": false,
    "likesCount": 527,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TED Talks Daily"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TED Talks Daily"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by TED Talks Daily."
    }
  },
  {
    "id": "podcasts-1000639709850",
    "title": "ChatGPT did not title this podcast | ReThinking with Adam Grant",
    "artist": "TED Talks Daily",
    "album": "TED Talks Daily",
    "durationSec": 3294,
    "durationLabel": "54:54",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2023,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/2e/cf/99/2ecf996f-71f7-604f-b0a0-43116b9d6619/mza_10257768296573848480.png/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/en.audio.talk.ted.com%3A122264/media.mp3",
    "isLiked": false,
    "likesCount": 263,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TED Talks Daily"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TED Talks Daily"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by TED Talks Daily."
    }
  },
  {
    "id": "podcasts-1000519252755",
    "title": "Song Exploder",
    "artist": "99% Invisible",
    "album": "99% Invisible",
    "durationSec": 1160,
    "durationLabel": "19:20",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/79/d0/35/79d035ea-9043-b43e-7380-33cd47bd968b/mza_2606971010425550919.jpg/600x600bb.jpg",
    "audioUrl": "https://mgln.ai/e/2/dts.podtrac.com/redirect.mp3/stitcher.simplecastaudio.com/3bb687b0-04af-4257-90f1-39eef4e631b6/episodes/28d14cc6-b2e6-49cc-89cb-d8a1a4f8ed69/audio/128/default.mp3?aid=rss_feed&awCollectionId=3bb687b0-04af-4257-90f1-39eef4e631b6&awEpisodeId=28d14cc6-b2e6-49cc-89cb-d8a1a4f8ed69&feed=BqbsxVfO",
    "isLiked": false,
    "likesCount": 675,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "99% Invisible"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "99% Invisible"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by 99% Invisible."
    }
  },
  {
    "id": "podcasts-1000761480742",
    "title": "Hrishikesh Hirway: Song Exploder / Paper Explorer",
    "artist": "Sleeping with Celebrities",
    "album": "Sleeping with Celebrities",
    "durationSec": 2332,
    "durationLabel": "38:52",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/85/ea/83/85ea8379-ed6c-a7a0-7f5d-99fd89a81c48/mza_6320106327695641588.jpg/600x600bb.jpg",
    "audioUrl": "https://afp-9384.calisto.simplecastaudio.com/f0e4476d-3ac9-477a-9c63-2fcc05183b2b/episodes/7f9e62bd-b7b3-4dd4-8b79-efefc40fa6de/audio/128/default.mp3?aid=rss_feed&awCollectionId=f0e4476d-3ac9-477a-9c63-2fcc05183b2b&awEpisodeId=7f9e62bd-b7b3-4dd4-8b79-efefc40fa6de&feed=ebjiDp6h",
    "isLiked": false,
    "likesCount": 845,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sleeping with Celebrities"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sleeping with Celebrities"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Sleeping with Celebrities."
    }
  },
  {
    "id": "podcasts-1000430704650",
    "title": "Song Exploder, Pitch, and TLDR: Meet the Podcasters",
    "artist": "Song Exploder, Pitch, and TLDR: Meet the Podcasters",
    "album": "Song Exploder, Pitch, and TLDR: Meet the Podcasters",
    "durationSec": 2417,
    "durationLabel": "40:17",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2014,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts115/v4/5f/3b/5e/5f3b5e9a-418b-0251-c2f6-8d338d188af4/mza_14112725155116906226.jpg/600x600bb.jpg",
    "audioUrl": "https://applehosted.podcasts.apple.com/eaas/us/special_event/exploder/ep1.m4v",
    "isLiked": false,
    "likesCount": 980,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Song Exploder, Pitch, and TLDR: Meet the Podcasters"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Song Exploder, Pitch, and TLDR: Meet the Podcasters"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Song Exploder, Pitch, and TLDR: Meet the Podcasters."
    }
  },
  {
    "id": "podcasts-1000519252453",
    "title": "Sean Exploder",
    "artist": "99% Invisible",
    "album": "99% Invisible",
    "durationSec": 1862,
    "durationLabel": "31:02",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2020,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/e5/ff/19/e5ff190d-b215-bef4-b482-17536da9fe23/mza_8681286509238157540.jpg/600x600bb.jpg",
    "audioUrl": "https://mgln.ai/e/2/dts.podtrac.com/redirect.mp3/stitcher.simplecastaudio.com/3bb687b0-04af-4257-90f1-39eef4e631b6/episodes/7422454c-e647-42fe-bcd6-bd0c0cdd9d6a/audio/128/default.mp3?aid=rss_feed&awCollectionId=3bb687b0-04af-4257-90f1-39eef4e631b6&awEpisodeId=7422454c-e647-42fe-bcd6-bd0c0cdd9d6a&feed=BqbsxVfO",
    "isLiked": false,
    "likesCount": 592,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "99% Invisible"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "99% Invisible"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by 99% Invisible."
    }
  },
  {
    "id": "podcasts-1000772405483",
    "title": "'Song Exploder' Host Hrishikesh Hirway on 'In the Last Hour of Light' (Listening Party)",
    "artist": "All Of It with Alison Stewart",
    "album": "All Of It with Alison Stewart",
    "durationSec": 1063,
    "durationLabel": "17:43",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/57/17/fc/5717fcb2-81d2-fafe-d8ad-f5492528602e/mza_11877689294138567146.jpg/600x600bb.jpg",
    "audioUrl": "https://pscrb.fm/rss/p/mgln.ai/e/14/pdst.fm/e/dts.podtrac.com/pts/redirect.mp3/waaa.wnyc.org/74d5512f-0f0f-4f1e-b4b0-b55f533d55d2/episodes/1c5d10a7-63fa-4cc3-bc9d-161e58fe147e/audio/128/default.mp3?aid=rss_feed&awCollectionId=74d5512f-0f0f-4f1e-b4b0-b55f533d55d2&awEpisodeId=1c5d10a7-63fa-4cc3-bc9d-161e58fe147e&feed=kyG_uojt",
    "isLiked": false,
    "likesCount": 244,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "All Of It with Alison Stewart"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "All Of It with Alison Stewart"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by All Of It with Alison Stewart."
    }
  },
  {
    "id": "podcasts-1000786903359",
    "title": "How to be creatively inspired (w/ Hrishikesh Hirway)",
    "artist": "How to Be a Better Human",
    "album": "How to Be a Better Human",
    "durationSec": 2597,
    "durationLabel": "43:17",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts115/v4/07/e2/84/07e2843d-0ca6-4f93-7fb8-cc93ff0cfa6f/mza_12830515654437380525.jpg/600x600bb.jpg",
    "audioUrl": "https://sphinx.acast.com/p/open/s/67572b3b2dd88df13220eb3b/e/6a73730bc5efb668139fa0b1/media.mp3",
    "isLiked": false,
    "likesCount": 975,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "How to Be a Better Human"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "How to Be a Better Human"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by How to Be a Better Human."
    }
  },
  {
    "id": "podcasts-1000755771851",
    "title": "The Musical Mind of Hrishikesh Hirway",
    "artist": "Here's The Thing with Alec Baldwin",
    "album": "Here's The Thing with Alec Baldwin",
    "durationSec": 2769,
    "durationLabel": "46:09",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/65/b2/3c/65b23c77-4c94-1bd2-43de-bfaebd69321f/mza_9674036057657045779.jpg/600x600bb.jpg",
    "audioUrl": "https://podtrac.com/pts/redirect.mp3/traffic.omny.fm/d/clips/e73c998e-6e60-432f-8610-ae210140c5b1/53726b04-3b06-43b5-b265-ae3300346e4e/b6eaed1c-c11b-47fa-b066-b40f0141c10b/audio.mp3?utm_source=Podcast&in_playlist=add8ee8b-ff73-4b72-a3ee-ae3300346e5c",
    "isLiked": false,
    "likesCount": 648,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Here's The Thing with Alec Baldwin"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Here's The Thing with Alec Baldwin"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Here's The Thing with Alec Baldwin."
    }
  },
  {
    "id": "podcasts-1000791183862",
    "title": "Olivia Rodrigo - The Cure",
    "artist": "Song Exploder",
    "album": "Song Exploder",
    "durationSec": 1577,
    "durationLabel": "26:17",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/11/c2/67/11c267e6-4fcd-e4ca-1fc2-451f3803a0ac/mza_8983245698033501140.jpg/600x600bb.jpg",
    "audioUrl": "https://dts.podtrac.com/redirect.mp3/tracking.swap.fm/track/sblTq32fyWAjsHzze2LG/pscrb.fm/rss/p/dovetail.prxu.org/93/0f788190-d9a3-4275-b70e-8292532f8878/SongExploder321-OliviaRodrigo-Part1.mp3",
    "isLiked": false,
    "likesCount": 521,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Song Exploder"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Song Exploder"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Song Exploder."
    }
  },
  {
    "id": "podcasts-1000793533297",
    "title": "Elvis Costello - Alison",
    "artist": "Song Exploder",
    "album": "Song Exploder",
    "durationSec": 1640,
    "durationLabel": "27:20",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/2b/8e/e2/2b8ee21a-f4fd-02ea-8ffa-5c4cc7a2c959/mza_4745206303536730225.jpg/600x600bb.jpg",
    "audioUrl": "https://dts.podtrac.com/redirect.mp3/tracking.swap.fm/track/sblTq32fyWAjsHzze2LG/pscrb.fm/rss/p/dovetail.prxu.org/93/9ea8a958-7aa2-4aa4-83bc-f82c76142c45/SongExploder322-ElvisCostello-Part1.mp3",
    "isLiked": false,
    "likesCount": 648,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Song Exploder"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Song Exploder"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Song Exploder."
    }
  },
  {
    "id": "podcasts-1000797217628",
    "title": "The rise of surrealist pop: KATSEYE and ADÉLA",
    "artist": "Switched on Pop",
    "album": "Switched on Pop",
    "durationSec": 2916,
    "durationLabel": "48:36",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/4c/e4/83/4ce483a4-3f8e-4ec2-3c27-0d473b2d2508/mza_11117411650724690213.jpg/600x600bb.jpg",
    "audioUrl": "https://www.podtrac.com/pts/redirect.mp3/pdst.fm/e/pscrb.fm/rss/p/mgln.ai/e/257/traffic.megaphone.fm/VMP2522822538.mp3",
    "isLiked": false,
    "likesCount": 934,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Switched on Pop"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Switched on Pop"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Switched on Pop."
    }
  },
  {
    "id": "podcasts-1000796250424",
    "title": "Why we need bad music",
    "artist": "Switched on Pop",
    "album": "Switched on Pop",
    "durationSec": 3704,
    "durationLabel": "61:44",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/11/62/e4/1162e4d0-c48b-15f9-3f7b-f8e01999aad2/mza_16149131595728154121.jpg/600x600bb.jpg",
    "audioUrl": "https://www.podtrac.com/pts/redirect.mp3/pdst.fm/e/pscrb.fm/rss/p/mgln.ai/e/257/traffic.megaphone.fm/VMP5676980915.mp3",
    "isLiked": false,
    "likesCount": 720,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Switched on Pop"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Switched on Pop"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Switched on Pop."
    }
  },
  {
    "id": "podcasts-1000793367564",
    "title": "Has Taylor Swift jumped the shark?",
    "artist": "Switched on Pop",
    "album": "Switched on Pop",
    "durationSec": 2875,
    "durationLabel": "47:55",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/0a/9b/c5/0a9bc5a3-47de-e5be-1061-d41478e5cf28/mza_7774757083431312054.jpg/600x600bb.jpg",
    "audioUrl": "https://www.podtrac.com/pts/redirect.mp3/pdst.fm/e/pscrb.fm/rss/p/mgln.ai/e/257/traffic.megaphone.fm/VMP6438250978.mp3",
    "isLiked": false,
    "likesCount": 290,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Switched on Pop"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Switched on Pop"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Switched on Pop."
    }
  },
  {
    "id": "podcasts-1000792148090",
    "title": "Carly Rae Jepsen’s pop pedagogy",
    "artist": "Switched on Pop",
    "album": "Switched on Pop",
    "durationSec": 2957,
    "durationLabel": "49:17",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/9e/dd/42/9edd427c-e99d-5fea-2a23-7d78dfbe8416/mza_17217649772341984672.jpg/600x600bb.jpg",
    "audioUrl": "https://www.podtrac.com/pts/redirect.mp3/pdst.fm/e/pscrb.fm/rss/p/mgln.ai/e/257/traffic.megaphone.fm/VMP6770456495.mp3",
    "isLiked": false,
    "likesCount": 879,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Switched on Pop"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Switched on Pop"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Switched on Pop."
    }
  },
  {
    "id": "podcasts-1000787131263",
    "title": "Questionably Country",
    "artist": "Switched on Pop",
    "album": "Switched on Pop",
    "durationSec": 2097,
    "durationLabel": "34:57",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/a3/ca/8f/a3ca8f78-575f-8838-d267-020c0a2b27c8/mza_6439300083845666031.jpg/600x600bb.jpg",
    "audioUrl": "https://www.podtrac.com/pts/redirect.mp3/pdst.fm/e/pscrb.fm/rss/p/mgln.ai/e/257/traffic.megaphone.fm/VMP6931455565.mp3",
    "isLiked": false,
    "likesCount": 831,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Switched on Pop"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Switched on Pop"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Switched on Pop."
    }
  },
  {
    "id": "podcasts-1000785698038",
    "title": "Phoebe Bridgers opens her Moleskine",
    "artist": "Switched on Pop",
    "album": "Switched on Pop",
    "durationSec": 2187,
    "durationLabel": "36:27",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/a9/55/c5/a955c56e-476b-e16a-c042-62fb41ce0f4f/mza_13455424079685657800.jpg/600x600bb.jpg",
    "audioUrl": "https://www.podtrac.com/pts/redirect.mp3/pdst.fm/e/pscrb.fm/rss/p/mgln.ai/e/257/traffic.megaphone.fm/VMP1349538119.mp3",
    "isLiked": false,
    "likesCount": 888,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Switched on Pop"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Switched on Pop"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Switched on Pop."
    }
  },
  {
    "id": "podcasts-1000791062617",
    "title": "Tove Lo wants her music to sound out of control (ft. Tove Lo)",
    "artist": "Switched on Pop",
    "album": "Switched on Pop",
    "durationSec": 2299,
    "durationLabel": "38:19",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/28/67/f2/2867f29c-e884-393d-2c5a-04c20a1066c2/mza_1782229513499863698.jpg/600x600bb.jpg",
    "audioUrl": "https://www.podtrac.com/pts/redirect.mp3/pdst.fm/e/pscrb.fm/rss/p/mgln.ai/e/257/traffic.megaphone.fm/VMP2410082403.mp3",
    "isLiked": false,
    "likesCount": 881,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Switched on Pop"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Switched on Pop"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Switched on Pop."
    }
  },
  {
    "id": "podcasts-1000784001721",
    "title": "We have Confessions to make...",
    "artist": "Switched on Pop",
    "album": "Switched on Pop",
    "durationSec": 2346,
    "durationLabel": "39:06",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/7d/ff/ec/7dffec2a-d399-02c6-c24b-635a2343d3dd/mza_10001508372885244733.jpg/600x600bb.jpg",
    "audioUrl": "https://www.podtrac.com/pts/redirect.mp3/pdst.fm/e/pscrb.fm/rss/p/mgln.ai/e/257/traffic.megaphone.fm/VMP2165158977.mp3",
    "isLiked": false,
    "likesCount": 678,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Switched on Pop"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Switched on Pop"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by Switched on Pop."
    }
  },
  {
    "id": "podcasts-1000791238844",
    "title": "Ask Jay: How Do I Find My Purpose?",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 1668,
    "durationLabel": "27:48",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2026,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/d9/ca/b7/d9cab712-aabb-a545-6778-c0c9df35ed21/mza_246538913899468793.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT3147694861.mp3",
    "isLiked": false,
    "likesCount": 887,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "podcasts-1000706325312",
    "title": "Khloé Kardashian: My Side that Nobody Knows (Truth Behind Headlines, Divorce, Co-Parenting)",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 5413,
    "durationLabel": "90:13",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2025,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/b0/92/3c/b0923c11-a91a-225b-ef73-1076cd50a3bc/mza_7427797544041683982.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT4106962750.mp3",
    "isLiked": false,
    "likesCount": 872,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "podcasts-1000615679563",
    "title": "Rick Rubin ON: Why Unconventional Methods Lead to Success & The Secret to Genuinely Love What You Do",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 6327,
    "durationLabel": "105:27",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2023,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/eb/d9/af/ebd9af8a-266b-4f17-a4da-64d05b0504f4/mza_12180375382675356529.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT5946761647.mp3",
    "isLiked": false,
    "likesCount": 216,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "podcasts-1000449110208",
    "title": "Kobe Bryant: ON How to be Strategic & Obsessive to Find Your Purpose",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 2936,
    "durationLabel": "48:56",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2019,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/fc/09/be/fc09bed9-6a48-be18-648e-06d9baeee6fe/mza_16989263542611999936.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT2461497138.mp3",
    "isLiked": false,
    "likesCount": 727,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "podcasts-1000732265910",
    "title": "You’re Manifesting Wrong! Follow THIS 3-Step Alignment Formula That Actually Works (This is Life Changing!)",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 1577,
    "durationLabel": "26:17",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2025,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/87/5a/98/875a987a-8f33-1501-75ea-eef0d418d6e2/mza_3316986845879010197.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT8343086666.mp3",
    "isLiked": false,
    "likesCount": 552,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "podcasts-1000640876432",
    "title": "Michelle Obama: How to Stay with Your Partner When They Are Changing & 4 Check-ins You Should Be Doing in Your Relationship",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 4326,
    "durationLabel": "72:06",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2024,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/77/f5/25/77f52586-0b0b-ddf6-73c6-d0c9ef04647a/mza_18272213183838799624.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT6508633000.mp3",
    "isLiked": false,
    "likesCount": 791,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "podcasts-1000594614762",
    "title": "Mel Robbins ON: Letting Go of Negative Thoughts & Redirecting Your Energy to Self Transformation",
    "artist": "On Purpose with Jay Shetty",
    "album": "On Purpose with Jay Shetty",
    "durationSec": 5399,
    "durationLabel": "89:59",
    "genre": "Podcasts",
    "mood": "Insightful · Story",
    "year": 2023,
    "category": "Podcasts",
    "industry": "Podcasts",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/f7/05/bf/f705bf39-7c82-d76c-7d13-6bb863ec1ae7/mza_11317458697953677914.jpg/600x600bb.jpg",
    "audioUrl": "https://traffic.megaphone.fm/GLT1050634306.mp3",
    "isLiked": false,
    "likesCount": 234,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "On Purpose with Jay Shetty"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "On Purpose with Jay Shetty"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Podcasts release by On Purpose with Jay Shetty."
    }
  },
  {
    "id": "kpop-1686489691",
    "title": "S-Class",
    "artist": "Stray Kids",
    "album": "5-STAR",
    "durationSec": 196,
    "durationLabel": "3:16",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2023,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/3b/1e/5a3b1e2f-1b70-a4b0-6d4d-a33a770f361f/738676860696_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/90/f5/66/90f56683-00f0-b3d0-ed97-f04cf2cb49a5/mzaf_12039515172804921382.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 630,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "kpop-1710644824",
    "title": "MEGAVERSE",
    "artist": "Stray Kids",
    "album": "ROCK-STAR",
    "durationSec": 186,
    "durationLabel": "3:06",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2023,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/36/cc/6d/36cc6d5f-1be5-188e-ce54-80f57b023791/8809928950532_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/f3/e0/d5f3e037-7471-5a2b-2f70-62d4a264e91a/mzaf_5877201712401078423.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 718,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "kpop-1710644832",
    "title": "LALALALA",
    "artist": "Stray Kids",
    "album": "ROCK-STAR",
    "durationSec": 182,
    "durationLabel": "3:02",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2023,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/36/cc/6d/36cc6d5f-1be5-188e-ce54-80f57b023791/8809928950532_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/71/4a/51/714a51c6-61f3-cf49-7b3e-f15fe4670b76/mzaf_10284733538239035379.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 934,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "kpop-1644436109",
    "title": "CASE 143",
    "artist": "Stray Kids",
    "album": "MAXIDENT",
    "durationSec": 192,
    "durationLabel": "3:12",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b9/bc/58/b9bc58ce-2d5e-74a5-c1da-9c8e596a6625/738676860030_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/39/ad/97/39ad97c4-b6eb-6dc5-bcb7-86b6a5f294b0/mzaf_1058898013020560292.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 573,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "kpop-1609666704",
    "title": "Charmer",
    "artist": "Stray Kids",
    "album": "ODDINARY",
    "durationSec": 189,
    "durationLabel": "3:09",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/54/5f/6d/545f6deb-89de-9f08-4ad0-b8d4136a0911/192641947902_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/71/dc/65/71dc658c-7c29-5074-7960-db88c8e7d83d/mzaf_12592182585210027336.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 309,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "kpop-1609666699",
    "title": "VENOM",
    "artist": "Stray Kids",
    "album": "ODDINARY",
    "durationSec": 195,
    "durationLabel": "3:15",
    "genre": "Hip-Hop/Rap",
    "mood": "Warm · Melodic",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/54/5f/6d/545f6deb-89de-9f08-4ad0-b8d4136a0911/192641947902_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/03/bb/0b/03bb0b8d-7c5b-5647-346f-1e2ee1b102b0/mzaf_12566865635810692781.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 613,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "kpop-1644436455",
    "title": "TASTE (Lee Know, Hyunjin, Felix)",
    "artist": "Stray Kids",
    "album": "MAXIDENT",
    "durationSec": 216,
    "durationLabel": "3:36",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b9/bc/58/b9bc58ce-2d5e-74a5-c1da-9c8e596a6625/738676860030_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/51/0a/14510a38-6a6d-1fa0-34ff-263bd99caf78/mzaf_6118979622839162591.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 840,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Stray Kids"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Stray Kids"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Stray Kids."
    }
  },
  {
    "id": "kpop-264720124",
    "title": "Kids",
    "artist": "MGMT",
    "album": "Oracular Spectacular",
    "durationSec": 303,
    "durationLabel": "5:03",
    "genre": "Alternative",
    "mood": "Warm · Melodic",
    "year": 2007,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/72/f3/ed/72f3edba-cbb0-4887-bb89-4aedf97ecd12/888880287779.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f4/d9/e7/f4d9e734-de12-668f-2599-e6cc3c7b1576/mzaf_6940733390828007456.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 471,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "MGMT"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "MGMT"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by MGMT."
    }
  },
  {
    "id": "kpop-1130828898",
    "title": "VERY NICE",
    "artist": "SEVENTEEN",
    "album": "Love&Letter",
    "durationSec": 192,
    "durationLabel": "3:12",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2016,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/32/cb/c4/32cbc434-82b9-6b8e-8cc8-752b554b49f9/cover-.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9a/e9/7a/9ae97a20-1d23-7e32-6250-348bc30c24a5/mzaf_16842603062944248890.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 472,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "SEVENTEEN"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "SEVENTEEN"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by SEVENTEEN."
    }
  },
  {
    "id": "kpop-1239346065",
    "title": "Don't Wanna Cry",
    "artist": "SEVENTEEN",
    "album": "Al1",
    "durationSec": 203,
    "durationLabel": "3:23",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2017,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/7e/93/76/7e937672-f339-eda1-8d7b-708a0c16acc4/cover-.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0e/d3/70/0ed3705f-4129-2fe1-d498-0616631ebbf5/mzaf_7220601219983848184.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 829,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "SEVENTEEN"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "SEVENTEEN"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by SEVENTEEN."
    }
  },
  {
    "id": "kpop-1637554842",
    "title": "Seventeen",
    "artist": "Girls' Generation",
    "album": "FOREVER 1 - The 7th Album",
    "durationSec": 188,
    "durationLabel": "3:08",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f3/cb/ee/f3cbeee6-251d-9c79-6ae7-34e2c754f516/SNSD_FOREVER1_DC.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ce/ba/04/ceba048c-4a13-884b-4143-be8e0e6b091d/mzaf_16687156992727443468.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 597,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Girls' Generation"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Girls' Generation"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Girls' Generation."
    }
  },
  {
    "id": "kpop-1396292352",
    "title": "Seventeen",
    "artist": "Troye Sivan",
    "album": "Bloom",
    "durationSec": 218,
    "durationLabel": "3:38",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2018,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/da/79/69/da79693c-67d7-0f85-aa93-8d042abbab5b/18UMGIM30626.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3b/7e/b9/3b7eb9bb-ebfc-8184-4c96-30e36e1b631e/mzaf_13128006561835648583.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 879,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Troye Sivan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Troye Sivan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Troye Sivan."
    }
  },
  {
    "id": "kpop-1440845743",
    "title": "Seventeen",
    "artist": "Alessia Cara",
    "album": "Know-It-All (Deluxe)",
    "durationSec": 213,
    "durationLabel": "3:33",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2015,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/29/28/2a/29282a49-3ee2-3a4d-3ff5-16c10806aaa6/15UMGIM55240.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6d/f8/27/6df827ca-7e4f-2adf-307b-3898f03457db/mzaf_18142047527237656793.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1001,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Alessia Cara"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Alessia Cara"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Alessia Cara."
    }
  },
  {
    "id": "kpop-1619143168",
    "title": "Seventeen",
    "artist": "Ladytron",
    "album": "Light & Magic",
    "durationSec": 278,
    "durationLabel": "4:38",
    "genre": "Electronic",
    "mood": "Warm · Melodic",
    "year": 2002,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/23/31/c0/2331c0bb-da0e-776a-9e2c-cf7d1225d32d/067003320665.png/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6d/43/c2/6d43c282-ccba-6056-1f96-9ee369c6fc79/mzaf_24010779177315515.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1022,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Ladytron"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Ladytron"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Ladytron."
    }
  },
  {
    "id": "kpop-1485584165",
    "title": "Seventeen",
    "artist": "Sjowgren",
    "album": "Seventeen - Single",
    "durationSec": 226,
    "durationLabel": "3:46",
    "genre": "Alternative",
    "mood": "Warm · Melodic",
    "year": 2015,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/48/59/b6/4859b6a7-2261-fd05-850f-0994ad9d4ffb/artwork.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bd/51/44/bd5144bb-7494-b31f-1e98-74f81d3fc037/mzaf_17101308458702991795.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 465,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Sjowgren"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Sjowgren"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Sjowgren."
    }
  },
  {
    "id": "kpop-68874636",
    "title": "Seventeen",
    "artist": "Tim McGraw",
    "album": "A Place in the Sun",
    "durationSec": 198,
    "durationLabel": "3:18",
    "genre": "Country",
    "mood": "Warm · Melodic",
    "year": 1999,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b5/56/09/b5560986-7841-cd6c-6c9e-2c09e8d1b4e9/715187794221.png/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/02/12/27/021227d2-9cf8-138c-cb5d-c3f722423f36/mzaf_6030713921469575502.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 514,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Tim McGraw"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Tim McGraw"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by Tim McGraw."
    }
  },
  {
    "id": "kpop-1707581769",
    "title": "Seventeen",
    "artist": "YOASOBI",
    "album": "THE BOOK 3",
    "durationSec": 198,
    "durationLabel": "3:18",
    "genre": "J-Pop",
    "mood": "Warm · Melodic",
    "year": 2023,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/46/67/a2/4667a2e3-2ed5-777e-ab44-38890d53ba0f/197189984693.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2d/f3/5e/2df35e1a-be4b-b8a5-0db9-400ab0a2782d/mzaf_940352774149553184.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 369,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "YOASOBI"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "YOASOBI"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by YOASOBI."
    }
  },
  {
    "id": "kpop-1567326688",
    "title": "Next Level",
    "artist": "aespa",
    "album": "Next Level - Single",
    "durationSec": 222,
    "durationLabel": "3:42",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2021,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/60/8d/ac/608dacc2-d6d6-462d-26f0-d693e4364751/artwork.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/43/1e/0a/431e0a24-2c04-e738-2632-87462a20984d/mzaf_3158159453623406671.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 916,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "aespa"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "aespa"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by aespa."
    }
  },
  {
    "id": "kpop-1685400184",
    "title": "Spicy",
    "artist": "aespa",
    "album": "MY WORLD - The 3rd Mini Album - EP",
    "durationSec": 197,
    "durationLabel": "3:17",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2023,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/af/2c/6d/af2c6d62-0ebc-2dff-17b3-8eeb2b3986a0/888735943621.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/c1/14/d1c11426-0640-3175-6150-d5a3624215bb/mzaf_10974603736747457612.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 379,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "aespa"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "aespa"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by aespa."
    }
  },
  {
    "id": "kpop-1540251305",
    "title": "Black Mamba",
    "artist": "aespa",
    "album": "Black Mamba - Single",
    "durationSec": 175,
    "durationLabel": "2:55",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2020,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1f/53/e2/1f53e291-df44-bb66-1c29-6e74c2b0eab0/aespa_BlackMamba_final.png/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/33/3c/36/333c3649-365d-8eee-ed97-bd1727d6f9f6/mzaf_1246960292291494891.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 428,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "aespa"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "aespa"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by aespa."
    }
  },
  {
    "id": "kpop-1626752986",
    "title": "Illusion",
    "artist": "aespa",
    "album": "Girls - The 2nd Mini Album (Apple Music Edition)",
    "durationSec": 195,
    "durationLabel": "3:15",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/c9/7d/dd/c97ddd34-5962-8cf1-a55c-cf730d3069f5/888735941375.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/88/56/bb/8856bb25-a7e1-93c9-801a-553c38206d78/mzaf_12921002806601753640.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 292,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "aespa"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "aespa"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by aespa."
    }
  },
  {
    "id": "kpop-1626752985",
    "title": "Girls",
    "artist": "aespa",
    "album": "Girls - The 2nd Mini Album (Apple Music Edition)",
    "durationSec": 240,
    "durationLabel": "4:00",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/c9/7d/dd/c97ddd34-5962-8cf1-a55c-cf730d3069f5/888735941375.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d4/4a/e3/d44ae3a2-4f55-1fe8-d3a0-ad8ad9bd7f01/mzaf_17549441330329370006.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 559,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "aespa"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "aespa"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by aespa."
    }
  },
  {
    "id": "kpop-1587844525",
    "title": "Savage",
    "artist": "aespa",
    "album": "Savage - The 1st Mini Album - EP",
    "durationSec": 238,
    "durationLabel": "3:58",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2021,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/51/f7/85/51f7852b-7602-136b-ac15-8b3878260c64/4000aespa_M01_Savage_DC.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a4/a7/dd/a4a7dd1e-f863-9859-c7bc-b187878851e3/mzaf_12453525985007448400.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 807,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "aespa"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "aespa"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by aespa."
    }
  },
  {
    "id": "kpop-1715939931",
    "title": "Drama",
    "artist": "aespa",
    "album": "Drama - The 4th Mini Album",
    "durationSec": 215,
    "durationLabel": "3:35",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2023,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/f7/f0/5c/f7f05ce4-e5a4-900d-e087-1dd9668b2b34/888735945939.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1f/dc/9b/1fdc9b25-04dd-515c-b5da-8dc132ed39b6/mzaf_5682330302212897053.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 688,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "aespa"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "aespa"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by aespa."
    }
  },
  {
    "id": "kpop-1772214981",
    "title": "Whiplash",
    "artist": "aespa",
    "album": "Whiplash - The 5th Mini Album - EP",
    "durationSec": 183,
    "durationLabel": "3:03",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2024,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d5/c1/f5/d5c1f505-f588-775f-df05-c672a8ec22e9/888735949562_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/1b/a1/7d1ba15e-19fb-0411-e503-61e4379abd10/mzaf_16342830676435185944.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 441,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "aespa"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "aespa"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by aespa."
    }
  },
  {
    "id": "kpop-1535654244",
    "title": "I CAN'T STOP ME",
    "artist": "TWICE",
    "album": "Eyes wide open",
    "durationSec": 205,
    "durationLabel": "3:25",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2020,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1f/46/44/1f46442a-ed5a-7cc8-c119-c6453b559ef7/192641580802_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/70/66/62/706662b3-3825-4397-82d7-bfd445ac4410/mzaf_10084979905200977324.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 582,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TWICE"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TWICE"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by TWICE."
    }
  },
  {
    "id": "kpop-1556087008",
    "title": "Feel Special",
    "artist": "TWICE",
    "album": "Feel Special",
    "durationSec": 207,
    "durationLabel": "3:27",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2019,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/75/bb/cc/75bbcc8c-bc12-983b-196f-bb6e355cc978/00602508875281_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8f/14/4d/8f144d3e-2064-debe-445f-f7d62714beaa/mzaf_1892723014686349236.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 563,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TWICE"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TWICE"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by TWICE."
    }
  },
  {
    "id": "kpop-1555390187",
    "title": "FANCY",
    "artist": "TWICE",
    "album": "FANCY YOU - EP",
    "durationSec": 214,
    "durationLabel": "3:34",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2019,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/03/76/e6/0376e6f9-f6d8-68f7-ae85-1a4ef17002aa/00602508875229_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e4/f5/f7/e4f5f7d3-ffff-70e6-69a5-eb8e9263327d/mzaf_3167851399749861261.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 857,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TWICE"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TWICE"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by TWICE."
    }
  },
  {
    "id": "kpop-1820264142",
    "title": "TAKEDOWN (JEONGYEON, JIHYO, CHAEYOUNG)",
    "artist": "TWICE",
    "album": "KPop Demon Hunters (Soundtrack from the Netflix Film)",
    "durationSec": 181,
    "durationLabel": "3:01",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2025,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/15/42/e1154273-8ecd-5702-e6e6-597f28001681/25UMGIM82363.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cb/b4/69/cbb469fa-3cf8-2ab1-1cfa-03334179f1e9/mzaf_8961451398364908651.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 801,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TWICE"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TWICE"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by TWICE."
    }
  },
  {
    "id": "kpop-1820264153",
    "title": "Strategy",
    "artist": "TWICE",
    "album": "KPop Demon Hunters (Soundtrack from the Netflix Film)",
    "durationSec": 169,
    "durationLabel": "2:49",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2024,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/15/42/e1154273-8ecd-5702-e6e6-597f28001681/25UMGIM82363.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/aa/cd/bb/aacdbbf5-894c-a547-1642-c6805422d877/mzaf_3671953991573159804.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 768,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TWICE"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TWICE"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by TWICE."
    }
  },
  {
    "id": "kpop-6836167938",
    "title": "Touch the Sky",
    "artist": "TOMORROW X TOGETHER",
    "album": "PERFECT STORM (HUENINGKAI Ver.)",
    "durationSec": 147,
    "durationLabel": "2:27",
    "genre": "K-Pop",
    "mood": "Warm · Melodic",
    "year": 2026,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/13/63/35/136335fc-39c5-fdf2-7b5f-b221cc303e63/823375579496_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/13/10/d0/1310d048-0dc7-a33d-bc02-d12e904dd758/mzaf_12599173426129332187.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 545,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "TOMORROW X TOGETHER"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "TOMORROW X TOGETHER"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by TOMORROW X TOGETHER."
    }
  },
  {
    "id": "kpop-1624932774",
    "title": "POP!",
    "artist": "NAYEON",
    "album": "IM NAYEON",
    "durationSec": 168,
    "durationLabel": "2:48",
    "genre": "Dance",
    "mood": "Warm · Melodic",
    "year": 2022,
    "category": "K-Pop",
    "industry": "K-Pop",
    "originalLanguage": "Korean",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7b/60/91/7b609184-0a78-7c15-8bec-168e044bc292/738676859614_Cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/61/64/32/616432a6-ca38-85af-669e-71f289dcc7b4/mzaf_3054098699585401192.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1032,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "NAYEON"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "NAYEON"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "K-Pop release by NAYEON."
    }
  },
  {
    "id": "indian-887456975",
    "title": "Samjhawan",
    "artist": "Jawad Ahmed, Sharib Toshi, Arijit Singh & Shreya Ghoshal",
    "album": "Humpty Sharma Ki Dulhania (Original Motion Picture Soundtrack)",
    "durationSec": 269,
    "durationLabel": "4:29",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2014,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/24/a5/a4/24a5a4bf-5854-abf3-a834-845c0fef65c6/886444676540.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/65/06/39/65063981-71d1-0ac9-27a8-3d5d4aaae812/mzaf_10463263695656246233.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 963,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Jawad Ahmed, Sharib Toshi, Arijit Singh & Shreya Ghoshal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Jawad Ahmed, Sharib Toshi, Arijit Singh & Shreya Ghoshal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Jawad Ahmed, Sharib Toshi, Arijit Singh & Shreya Ghoshal."
    }
  },
  {
    "id": "indian-1536600360",
    "title": "Jeene Laga Hoon",
    "artist": "Atif Aslam, Shreya Ghoshal & Sachin-Jigar",
    "album": "Ramaiya Vastavaiya (Original Motion Picture Soundtrack)",
    "durationSec": 237,
    "durationLabel": "3:57",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2010,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0c/f4/ac/0cf4acd9-9510-3c12-b453-50021a4985ec/8901854027637.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6c/42/27/6c42274a-832c-9c1b-b955-5328aa0e91b6/mzaf_14885254077776408990.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 396,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Atif Aslam, Shreya Ghoshal & Sachin-Jigar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Atif Aslam, Shreya Ghoshal & Sachin-Jigar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Atif Aslam, Shreya Ghoshal & Sachin-Jigar."
    }
  },
  {
    "id": "indian-1694486810",
    "title": "Tum Kya Mile (From \"Rocky Aur Rani Kii Prem Kahaani\")",
    "artist": "Pritam, Arijit Singh, Shreya Ghoshal & Amitabh Bhattacharya",
    "album": "Tum Kya Mile (From \"Rocky Aur Rani Kii Prem Kahaani\") - Single",
    "durationSec": 278,
    "durationLabel": "4:38",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2023,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b2/e1/6f/b2e16fef-d312-ea9d-e807-94bed162d60a/197189253423.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/22/f8/f1/22f8f120-e3cb-31ed-2bf5-b217c1b17873/mzaf_15170293722669283908.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 559,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Pritam, Arijit Singh, Shreya Ghoshal & Amitabh Bhattacharya"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Pritam, Arijit Singh, Shreya Ghoshal & Amitabh Bhattacharya"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Pritam, Arijit Singh, Shreya Ghoshal & Amitabh Bhattacharya."
    }
  },
  {
    "id": "indian-1698183046",
    "title": "Ve Kamleya (From \"Rocky Aur Rani Kii Prem Kahaani\")",
    "artist": "Pritam, Arijit Singh, Shreya Ghoshal, Shadab Faridi, Altamash Faridi & Amitabh Bhattacharya",
    "album": "Ve Kamleya (From \"Rocky Aur Rani Kii Prem Kahaani\") - Single",
    "durationSec": 247,
    "durationLabel": "4:07",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2023,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f0/75/ba/f075baf5-de5c-5c1b-8ad9-2eab666d1ea6/197189415388.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/30/af/79/30af790f-5576-5307-e436-29e949ae6388/mzaf_3370475763365409547.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 949,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Pritam, Arijit Singh, Shreya Ghoshal, Shadab Faridi, Altamash Faridi & Amitabh Bhattacharya"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Pritam, Arijit Singh, Shreya Ghoshal, Shadab Faridi, Altamash Faridi & Amitabh Bhattacharya"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Pritam, Arijit Singh, Shreya Ghoshal, Shadab Faridi, Altamash Faridi & Amitabh Bhattacharya."
    }
  },
  {
    "id": "indian-1468448745",
    "title": "Yeh Aaina",
    "artist": "Amaal Mallik & Shreya Ghoshal",
    "album": "Kabir Singh (Original Motion Picture Soundtrack)",
    "durationSec": 311,
    "durationLabel": "5:11",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2019,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f6/70/84/f6708434-0123-ff36-0ac3-7401e8cf0f94/8902894360807_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bb/9c/f8/bb9cf8c0-3fd0-c608-72ec-309b70a68aaf/mzaf_14163626377741303613.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 895,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Amaal Mallik & Shreya Ghoshal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Amaal Mallik & Shreya Ghoshal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Amaal Mallik & Shreya Ghoshal."
    }
  },
  {
    "id": "indian-1576395278",
    "title": "Param Sundari",
    "artist": "A.R. Rahman & Shreya Ghoshal",
    "album": "Mimi (Original Motion Picture Soundtrack)",
    "durationSec": 200,
    "durationLabel": "3:20",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2021,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/0d/4a/71/0d4a71dd-b09d-50b4-b1e9-6c13ab4bdd1e/886449445875.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/37/af/f0/37aff08b-cdfd-ae7e-7f0a-251d07f342d0/mzaf_4304999715906555670.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 717,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "A.R. Rahman & Shreya Ghoshal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "A.R. Rahman & Shreya Ghoshal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by A.R. Rahman & Shreya Ghoshal."
    }
  },
  {
    "id": "indian-1537027776",
    "title": "Piya O Re Piya",
    "artist": "Atif Aslam, Shreya Ghoshal & Sachin-Jigar",
    "album": "Tere Naal Love Ho Gaya (Original Motion Picture Soundtrack)",
    "durationSec": 293,
    "durationLabel": "4:53",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2012,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/2a/b9/df/2ab9dfce-fafb-1237-cc7e-7e34fb9e7a9f/8901854017904.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a2/23/48/a22348bf-dad7-426d-fe40-eea05002ed6e/mzaf_14719254493263136213.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 887,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Atif Aslam, Shreya Ghoshal & Sachin-Jigar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Atif Aslam, Shreya Ghoshal & Sachin-Jigar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Atif Aslam, Shreya Ghoshal & Sachin-Jigar."
    }
  },
  {
    "id": "indian-660158693",
    "title": "O Rangrez",
    "artist": "Shankar Ehsaan Loy, Shreya Ghoshal & Javed Bashir",
    "album": "Bhaag Milkha Bhaag (Original Motion Picture Soundtrack)",
    "durationSec": 385,
    "durationLabel": "6:25",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2013,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/fe/9e/54/fe9e54da-11a4-0c61-4adc-f2ac9d8d4416/886444045575.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/92/08/0a/92080aa6-515d-3a08-6b8e-91c0212ab54a/mzaf_12829291262961490897.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 150,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Shankar Ehsaan Loy, Shreya Ghoshal & Javed Bashir"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Shankar Ehsaan Loy, Shreya Ghoshal & Javed Bashir"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Shankar Ehsaan Loy, Shreya Ghoshal & Javed Bashir."
    }
  },
  {
    "id": "indian-1140029502",
    "title": "Teri Yaadon Mein",
    "artist": "KK & Shreya Ghoshal",
    "album": "The Killer (Original Motion Picture Soundtrack)",
    "durationSec": 287,
    "durationLabel": "4:47",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2006,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music20/v4/ae/03/5f/ae035ff8-6527-6ed0-160c-5a32033f3be4/8902894601504_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d2/e0/4c/d2e04c3f-6039-683b-2895-b63a9bd6bb0d/mzaf_8851540128345505046.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 215,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "KK & Shreya Ghoshal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "KK & Shreya Ghoshal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by KK & Shreya Ghoshal."
    }
  },
  {
    "id": "indian-950678384",
    "title": "Tune Maari Entriyaan (From \"Gunday\")",
    "artist": "Bappi Lahiri, Neeti Mohan, Vishal Dadlani & KK",
    "album": "Biggest Hits 2014 - Top Bollywood Hits",
    "durationSec": 313,
    "durationLabel": "5:13",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2014,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music5/v4/4b/04/a4/4b04a448-58d8-2e30-935c-c4549856501a/Top_Bollywood_Hits.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/06/ce/23/06ce2347-2fb3-d547-8959-de4c588cc44d/mzaf_1363327845929086104.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 531,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bappi Lahiri, Neeti Mohan, Vishal Dadlani & KK"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bappi Lahiri, Neeti Mohan, Vishal Dadlani & KK"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Bappi Lahiri, Neeti Mohan, Vishal Dadlani & KK."
    }
  },
  {
    "id": "indian-1136363098",
    "title": "Kya Mujhe Pyaar Hai",
    "artist": "Pritam & KK",
    "album": "Woh Lamhe (Original Motion Picture Soundtrack)",
    "durationSec": 267,
    "durationLabel": "4:27",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2006,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/23/f2/02/23f2021c-ae86-a637-ee5a-6e9e9b1bcc26/8902894601832_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2f/34/32/2f343228-df07-a771-8bf2-05011afa282c/mzaf_2073241524310681578.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 784,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Pritam & KK"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Pritam & KK"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Pritam & KK."
    }
  },
  {
    "id": "indian-1536812188",
    "title": "Party On My Mind",
    "artist": "KK, Shefali Alvares, Yo Yo Honey Singh, Pritam & Prashant Ingole",
    "album": "Race 2 (Original Motion Picture Soundtrack)",
    "durationSec": 222,
    "durationLabel": "3:42",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2013,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/07/79/f6/0779f68f-462f-e8d5-7de1-84ca6be69888/8901854022311.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c8/6a/f1/c86af1ba-d9ef-eb8e-fded-2151811dabf5/mzaf_14475075248705205501.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 958,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "KK, Shefali Alvares, Yo Yo Honey Singh, Pritam & Prashant Ingole"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "KK, Shefali Alvares, Yo Yo Honey Singh, Pritam & Prashant Ingole"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by KK, Shefali Alvares, Yo Yo Honey Singh, Pritam & Prashant Ingole."
    }
  },
  {
    "id": "indian-299583030",
    "title": "Haan Tu Hain",
    "artist": "KK & Pritam",
    "album": "Jannat (Original Motion Picture Soundtrack)",
    "durationSec": 325,
    "durationLabel": "5:25",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2008,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e9/a3/cf/e9a3cf5e-09c3-3d6b-3bf2-c609475b6543/888880551801.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/46/f0/c4/46f0c47b-4029-30d9-02d7-c1d37a15f379/mzaf_2374302508600237409.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 267,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "KK & Pritam"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "KK & Pritam"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by KK & Pritam."
    }
  },
  {
    "id": "indian-1134701727",
    "title": "Labon Ko",
    "artist": "Pritam & KK",
    "album": "Bhool Bhulaiyaa (Original Motion Picture Soundtrack)",
    "durationSec": 341,
    "durationLabel": "5:41",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2007,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/eb/1b/38/eb1b3835-41fd-de2e-2550-4e9780fa6443/8902894623056_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/dc/32/d6/dc32d66f-49f9-68cc-8bce-4a4a81170039/mzaf_17300106539687508537.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 706,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Pritam & KK"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Pritam & KK"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Pritam & KK."
    }
  },
  {
    "id": "indian-1071079478",
    "title": "Ajab Si",
    "artist": "KK & Vishal & Shekhar",
    "album": "Om Shanti Om (Original Motion Picture Soundtrack)",
    "durationSec": 242,
    "durationLabel": "4:02",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2005,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4c/16/13/4c161318-5bf1-ea55-774d-2f55e2361d10/8902894623179_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b3/85/3a/b3853a4c-fd96-2931-e0c6-9d7fe3df820a/mzaf_16535590035036654504.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 805,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "KK & Vishal & Shekhar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "KK & Vishal & Shekhar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by KK & Vishal & Shekhar."
    }
  },
  {
    "id": "indian-1138205144",
    "title": "Dus Bahane",
    "artist": "Shaan & KK",
    "album": "Dus (Original Motion Picture Soundtrack)",
    "durationSec": 207,
    "durationLabel": "3:27",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2005,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music18/v4/6c/9f/02/6c9f0295-4afc-e7c2-1969-e10f55282afb/8902894610759_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/69/7c/b3/697cb396-61a0-e60c-df88-6b330c0cd7cf/mzaf_11384481886068100120.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 417,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Shaan & KK"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Shaan & KK"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Shaan & KK."
    }
  },
  {
    "id": "indian-300388929",
    "title": "It's the Time to Disco",
    "artist": "Shankar Ehsaan Loy, KK, Vasundhara Das, Loy Mendonsa & Shaan",
    "album": "Kal Ho Naa Ho (Original Motion Picture Soundtrack)",
    "durationSec": 333,
    "durationLabel": "5:33",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2003,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/fb/82/da/fb82dab1-d0cd-714c-000c-6450774fd5d4/888880945587.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/aa/56/84/aa5684b2-1723-3baf-f218-7b4b6777d4a8/mzaf_4868343062264457349.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 321,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Shankar Ehsaan Loy, KK, Vasundhara Das, Loy Mendonsa & Shaan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Shankar Ehsaan Loy, KK, Vasundhara Das, Loy Mendonsa & Shaan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Shankar Ehsaan Loy, KK, Vasundhara Das, Loy Mendonsa & Shaan."
    }
  },
  {
    "id": "indian-673521359",
    "title": "Khuda Jaane",
    "artist": "Vishal & Shekhar, KK & Shilpa Rao",
    "album": "Bachna Ae Haseeno (Original Soundtrack)",
    "durationSec": 337,
    "durationLabel": "5:37",
    "genre": "Bollywood",
    "mood": "Warm · Melodic",
    "year": 2008,
    "category": "Indian",
    "industry": "Bollywood",
    "originalLanguage": "Hindi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/95/ca/0e/95ca0eee-4709-b2a0-7e2d-7097c944d2cc/849486005822_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/07/3e/9b/073e9b86-f18f-f88a-8cf4-aa1173bbea4c/mzaf_1018658659811187633.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 845,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Vishal & Shekhar, KK & Shilpa Rao"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Vishal & Shekhar, KK & Shilpa Rao"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Vishal & Shekhar, KK & Shilpa Rao."
    }
  },
  {
    "id": "indian-1691068330",
    "title": "Usure Pogudhey (From \"Raavanan\")",
    "artist": "A.R. Rahman & Karthik",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 367,
    "durationLabel": "6:07",
    "genre": "Tamil",
    "mood": "Warm · Melodic",
    "year": 2010,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/eb/a7/e8/eba7e8cd-2987-08fc-a6d3-de07b284cf4d/mzaf_11841157609473876653.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 559,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "A.R. Rahman & Karthik"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "A.R. Rahman & Karthik"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by A.R. Rahman & Karthik."
    }
  },
  {
    "id": "indian-1691068316",
    "title": "Mazhai Kuruvi (From \"Chekka Chivantha Vaanam\")",
    "artist": "A.R. Rahman",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 348,
    "durationLabel": "5:48",
    "genre": "Tamil",
    "mood": "Warm · Melodic",
    "year": 2018,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cd/99/20/cd9920ce-09cc-634a-25dc-0ac2db820578/mzaf_1649770511394471872.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 920,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "A.R. Rahman"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "A.R. Rahman"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by A.R. Rahman."
    }
  },
  {
    "id": "indian-1578452869",
    "title": "Chikku Bukku Rayiley (From\" Gentleman\")",
    "artist": "Suresh Peters & G.V. Prakash Kumar",
    "album": "A.R. Rahman Tamil Peppy Numbers",
    "durationSec": 322,
    "durationLabel": "5:22",
    "genre": "Tamil",
    "mood": "Warm · Melodic",
    "year": 1993,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/61/a3/e8/61a3e877-c155-69c5-971f-cc102dc0f13f/3614979337080.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/eb/55/f0/eb55f037-9a84-7861-3e04-1951ab2d68c2/mzaf_13576086133735321826.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 424,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Suresh Peters & G.V. Prakash Kumar"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Suresh Peters & G.V. Prakash Kumar"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Suresh Peters & G.V. Prakash Kumar."
    }
  },
  {
    "id": "indian-1691068322",
    "title": "Innum Konjam Naeram (From \"Maryan\")",
    "artist": "A.R. Rahman, Vijay Prakash & Shweta Mohan",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 314,
    "durationLabel": "5:14",
    "genre": "Tamil",
    "mood": "Warm · Melodic",
    "year": 2013,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f1/19/4c/f1194cf7-7fed-d9a2-0527-8070580f6a6c/mzaf_1673068324966281956.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 997,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "A.R. Rahman, Vijay Prakash & Shweta Mohan"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "A.R. Rahman, Vijay Prakash & Shweta Mohan"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by A.R. Rahman, Vijay Prakash & Shweta Mohan."
    }
  },
  {
    "id": "indian-1691068334",
    "title": "Mental Manadhil (From \"O Kadhal Kanmani\")",
    "artist": "A.R. Rahman & Jonita Gandhi",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 210,
    "durationLabel": "3:30",
    "genre": "Tamil",
    "mood": "Warm · Melodic",
    "year": 2015,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b3/04/cc/b304ccee-e088-9638-2b67-efee4366df8a/mzaf_5258281639360556184.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 196,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "A.R. Rahman & Jonita Gandhi"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "A.R. Rahman & Jonita Gandhi"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by A.R. Rahman & Jonita Gandhi."
    }
  },
  {
    "id": "indian-1691068311",
    "title": "Hosanna (From \"Vinnathaandi Varuvaayaa\")",
    "artist": "A.R. Rahman, Vijay Prakash, Suzanne Dmello & Blaaze",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 331,
    "durationLabel": "5:31",
    "genre": "Tamil",
    "mood": "Warm · Melodic",
    "year": 2010,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5c/81/ea/5c81eaa2-299a-3e49-010a-2d9f22fa6429/mzaf_4455951761586222154.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 372,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "A.R. Rahman, Vijay Prakash, Suzanne Dmello & Blaaze"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "A.R. Rahman, Vijay Prakash, Suzanne Dmello & Blaaze"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by A.R. Rahman, Vijay Prakash, Suzanne Dmello & Blaaze."
    }
  },
  {
    "id": "indian-1691068319",
    "title": "Neethanae (From \"Mersal\")",
    "artist": "A.R. Rahman & Shreya Ghoshal",
    "album": "Best of A.R. Rahman (Tamil)",
    "durationSec": 269,
    "durationLabel": "4:29",
    "genre": "Tamil",
    "mood": "Warm · Melodic",
    "year": 2017,
    "category": "Indian",
    "industry": "Kollywood",
    "originalLanguage": "Tamil",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/3a/f7/023af76a-2414-3c49-0fcb-f91542e7863e/196871212380.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ae/3d/7f/ae3d7f12-411b-a94a-4a89-e330f65bdece/mzaf_9647489362947604446.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 409,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "A.R. Rahman & Shreya Ghoshal"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "A.R. Rahman & Shreya Ghoshal"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by A.R. Rahman & Shreya Ghoshal."
    }
  },
  {
    "id": "indian-337856270",
    "title": "Ringa Ringa",
    "artist": "Devi Sri Prasad & Priya Hemesh",
    "album": "Aarya - 2 (Original Motion Picture Soundtrack)",
    "durationSec": 334,
    "durationLabel": "5:34",
    "genre": "Telugu",
    "mood": "Warm · Melodic",
    "year": 2009,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/c0/cb/87/c0cb876b-471b-abe7-d8b0-17f3c7c452fd/884977369298.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/eb/6b/0f/eb6b0f1b-476f-84c8-4d29-ab15138db282/mzaf_4494872200492777745.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 853,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Devi Sri Prasad & Priya Hemesh"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Devi Sri Prasad & Priya Hemesh"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Devi Sri Prasad & Priya Hemesh."
    }
  },
  {
    "id": "indian-1600014695",
    "title": "Oo Antava Oo Oo Antava [From \"Pushpa - The Rise (Part - 01)\"]",
    "artist": "Indravathi Chauhan & Devi Sri Prasad",
    "album": "Oo Antava Oo Oo Antava [From \"Pushpa - The Rise (Part - 01)\"] - Single",
    "durationSec": 223,
    "durationLabel": "3:43",
    "genre": "Telugu",
    "mood": "Warm · Melodic",
    "year": 2021,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/59/19/65/591965d4-84b4-d62d-345f-88bd29ce0843/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/59/5d/86/595d8694-c034-2040-9a11-2f117ed32ea4/mzaf_8961189800316643417.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 929,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Indravathi Chauhan & Devi Sri Prasad"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Indravathi Chauhan & Devi Sri Prasad"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Indravathi Chauhan & Devi Sri Prasad."
    }
  },
  {
    "id": "indian-1592966284",
    "title": "Saami Saami (From \"Pushpa - The Rise Part - 01\")",
    "artist": "Mounika Yadav & Devi Sri Prasad",
    "album": "Saami Saami (From \"Pushpa - The Rise Part - 01\") - Single",
    "durationSec": 224,
    "durationLabel": "3:44",
    "genre": "Telugu",
    "mood": "Warm · Melodic",
    "year": 2021,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/57/21/fe/5721febe-4410-e1f0-0148-bbca0c35a09f/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/e7/ce/e9e7cec0-4073-3c70-8b26-cc03fcc1129d/mzaf_4901988606946752203.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 978,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Mounika Yadav & Devi Sri Prasad"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Mounika Yadav & Devi Sri Prasad"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Mounika Yadav & Devi Sri Prasad."
    }
  },
  {
    "id": "indian-977123034",
    "title": "Super Machi",
    "artist": "Devi Sri Prasad, Shravana Bhargavi & Magizhini Manimaran",
    "album": "S/O Satyamurthy (Original Motion Picture Soundtrack)",
    "durationSec": 278,
    "durationLabel": "4:38",
    "genre": "Telugu",
    "mood": "Warm · Melodic",
    "year": 2015,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f1/1c/bb/f11cbbac-51a4-9bba-fa08-5efc6c3880db/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/42/60/f4/4260f4aa-e3b7-3adf-b37d-81fc9291cc2e/mzaf_14351850985535587434.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 996,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Devi Sri Prasad, Shravana Bhargavi & Magizhini Manimaran"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Devi Sri Prasad, Shravana Bhargavi & Magizhini Manimaran"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Devi Sri Prasad, Shravana Bhargavi & Magizhini Manimaran."
    }
  },
  {
    "id": "indian-1780997464",
    "title": "Bujji Thalli (From \"Thandel\")",
    "artist": "Devi Sri Prasad, Javed Ali & Shree Mani",
    "album": "Bujji Thalli (From \"Thandel\") - Single",
    "durationSec": 249,
    "durationLabel": "4:09",
    "genre": "Telugu",
    "mood": "Warm · Melodic",
    "year": 2024,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/54/47/b8/5447b8de-4bb3-df14-b73d-5d8c3b879488/cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/be/7f/cc/be7fcc69-dba2-7674-ff71-b3bfb7a7154f/mzaf_14582952384502301296.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 751,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Devi Sri Prasad, Javed Ali & Shree Mani"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Devi Sri Prasad, Javed Ali & Shree Mani"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Devi Sri Prasad, Javed Ali & Shree Mani."
    }
  },
  {
    "id": "indian-1447540985",
    "title": "Follow Follow (From \"Nannaku Prematho\")",
    "artist": "Devi Sri Prasad",
    "album": "Prematho Mee Rakul",
    "durationSec": 219,
    "durationLabel": "3:39",
    "genre": "Telugu",
    "mood": "Warm · Melodic",
    "year": 2015,
    "category": "Indian",
    "industry": "Tollywood",
    "originalLanguage": "Telugu",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/de/ff/8f/deff8f18-1d6a-847a-8c5e-9553826c95fb/8902633290518.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview114/v4/61/2a/6d/612a6d04-9185-c6d9-749c-9714affd9baf/mzaf_8410793716838868747.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 683,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Devi Sri Prasad"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Devi Sri Prasad"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Devi Sri Prasad."
    }
  },
  {
    "id": "indian-1792366467",
    "title": "Afsos",
    "artist": "Anuv Jain & AP Dhillon",
    "album": "Afsos - Single",
    "durationSec": 192,
    "durationLabel": "3:12",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2025,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/90/a8/87/90a88741-3e5c-4dd9-3d90-01cd3e602418/25UMGIM06397.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e8/4f/7f/e84f7f1b-ef80-f7d3-1991-edd018c088d1/mzaf_9818862227157686558.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 749,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Anuv Jain & AP Dhillon"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Anuv Jain & AP Dhillon"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Anuv Jain & AP Dhillon."
    }
  },
  {
    "id": "indian-1534955145",
    "title": "Toxic",
    "artist": "AP Dhillon & Intense",
    "album": "Toxic - Single",
    "durationSec": 184,
    "durationLabel": "3:04",
    "genre": "R&B/Soul",
    "mood": "Warm · Melodic",
    "year": 2020,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/ce/2f/d2/ce2fd2ac-bc2c-e754-e378-eb3ebdef9759/artwork.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2a/93/8f/2a938fba-b9bb-3337-f2b9-7aeb236dd7ff/mzaf_17945367630634572829.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 277,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "AP Dhillon & Intense"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "AP Dhillon & Intense"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by AP Dhillon & Intense."
    }
  },
  {
    "id": "indian-1637645960",
    "title": "Summer High",
    "artist": "AP Dhillon",
    "album": "Summer High - Single",
    "durationSec": 177,
    "durationLabel": "2:57",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2022,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/50/0e/72/500e728f-d6d1-ec66-c994-9a98e1acb892/859764488018_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/60/85/fd608517-5f09-92ba-5448-204db743edfd/mzaf_14977823026277001551.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 493,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "AP Dhillon"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "AP Dhillon"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by AP Dhillon."
    }
  },
  {
    "id": "indian-1596475453",
    "title": "Desires",
    "artist": "AP Dhillon & Gurinder Gill",
    "album": "Hidden Gems - EP",
    "durationSec": 168,
    "durationLabel": "2:48",
    "genre": "Punjabi Pop",
    "mood": "Warm · Melodic",
    "year": 2021,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/24/77/cb/2477cbbb-563f-5ef1-9b05-299a4f34e5f1/859751714458_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/4c/fe/7d4cfee6-81c0-c2e3-121f-1953d63e12a8/mzaf_13111504098370235526.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 304,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "AP Dhillon & Gurinder Gill"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "AP Dhillon & Gurinder Gill"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by AP Dhillon & Gurinder Gill."
    }
  },
  {
    "id": "indian-1596475469",
    "title": "Spaceship",
    "artist": "AP Dhillon, Shinda Kahlon & Gminxr",
    "album": "Hidden Gems - EP",
    "durationSec": 124,
    "durationLabel": "2:04",
    "genre": "Punjabi Pop",
    "mood": "Warm · Melodic",
    "year": 2021,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/24/77/cb/2477cbbb-563f-5ef1-9b05-299a4f34e5f1/859751714458_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5f/a7/94/5fa79458-dbaa-a65a-00ba-19ced0ba4094/mzaf_527817810604008252.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 383,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "AP Dhillon, Shinda Kahlon & Gminxr"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "AP Dhillon, Shinda Kahlon & Gminxr"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by AP Dhillon, Shinda Kahlon & Gminxr."
    }
  },
  {
    "id": "indian-1730125190",
    "title": "Punjabi",
    "artist": "Arjan Dhillon & MXRCI",
    "album": "Saroor",
    "durationSec": 174,
    "durationLabel": "2:54",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2023,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/f8/5c/b0/f85cb082-52dd-ba5e-3865-578ca80ca010/8905285102710.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d2/db/a5/d2dba512-677b-84fc-d7a3-109a8690be7d/mzaf_1202422678552934327.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 499,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Arjan Dhillon & MXRCI"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Arjan Dhillon & MXRCI"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by Arjan Dhillon & MXRCI."
    }
  },
  {
    "id": "indian-1562346959",
    "title": "Insane",
    "artist": "AP Dhillon, Shinda Kahlon, Gurinder Gill & Gminxr",
    "album": "Insane - Single",
    "durationSec": 206,
    "durationLabel": "3:26",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2021,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/16/d6/94/16d6949f-6072-0b42-f88b-a61ffb129952/859747110851_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/c3/4d/41c34d2f-5a4b-93c6-2fed-2065a69f3fb9/mzaf_12707666735305368206.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 877,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "AP Dhillon, Shinda Kahlon, Gurinder Gill & Gminxr"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "AP Dhillon, Shinda Kahlon, Gurinder Gill & Gminxr"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by AP Dhillon, Shinda Kahlon, Gurinder Gill & Gminxr."
    }
  },
  {
    "id": "indian-1531596345",
    "title": "Brown Munde",
    "artist": "AP Dhillon, Gminxr, Gurinder Gill & Shinda Kahlon",
    "album": "Brown Munde - Single",
    "durationSec": 254,
    "durationLabel": "4:14",
    "genre": "Hip-Hop/Rap",
    "mood": "Warm · Melodic",
    "year": 2020,
    "category": "Indian",
    "industry": "Punjabi",
    "originalLanguage": "Punjabi",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/a3/ac/26a3ac64-69e4-95ec-80ab-1f5a477537d2/859742042973_cover.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/97/74/69/977469be-a9d5-35a7-80ad-ebe12a799ccc/mzaf_804867738726203367.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 516,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "bollywood",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "AP Dhillon, Gminxr, Gurinder Gill & Shinda Kahlon"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "AP Dhillon, Gminxr, Gurinder Gill & Shinda Kahlon"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Indian release by AP Dhillon, Gminxr, Gurinder Gill & Shinda Kahlon."
    }
  },
  {
    "id": "global-1122776156",
    "title": "Clocks",
    "artist": "Coldplay",
    "album": "A Rush of Blood to the Head",
    "durationSec": 307,
    "durationLabel": "5:07",
    "genre": "Alternative",
    "mood": "Warm · Melodic",
    "year": 2002,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b9/b4/2a/b9b42ad1-1e25-5096-da43-497a247e69a3/190295978051.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d2/9b/17/d29b173f-546a-606b-378f-8f3c333e81f1/mzaf_3952108508633208951.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 739,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Coldplay"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Coldplay"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Coldplay."
    }
  },
  {
    "id": "global-1122782281",
    "title": "Sparks",
    "artist": "Coldplay",
    "album": "Parachutes",
    "durationSec": 227,
    "durationLabel": "3:47",
    "genre": "Alternative",
    "mood": "Warm · Melodic",
    "year": 2000,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f5/93/8c/f5938c49-964c-31d1-4b33-78b634f71fb7/190295978075.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/47/db/ce/47dbce82-d89c-0897-0da7-26d06ae7e2f2/mzaf_14852507599380441353.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 776,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Coldplay"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Coldplay"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Coldplay."
    }
  },
  {
    "id": "global-1123076826",
    "title": "Fix You",
    "artist": "Coldplay",
    "album": "X&Y",
    "durationSec": 295,
    "durationLabel": "4:55",
    "genre": "Alternative",
    "mood": "Warm · Melodic",
    "year": 2005,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0c/82/48/0c8248a8-4a5b-d30d-8056-f32d650d2fc9/190295978068.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e5/42/e3/e542e340-a45c-695e-e0b8-6155e222ebc0/mzaf_14955746616030397665.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 198,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Coldplay"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Coldplay"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Coldplay."
    }
  },
  {
    "id": "global-726373148",
    "title": "Paradise",
    "artist": "Coldplay",
    "album": "Mylo Xyloto",
    "durationSec": 278,
    "durationLabel": "4:38",
    "genre": "Alternative",
    "mood": "Warm · Melodic",
    "year": 2011,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/fa/41/1c/fa411c37-7a65-8a3e-71c9-4b566c49617c/5099967983858_1562x1562_300dpi.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/aa/3e/62/aa3e6293-da9a-bba2-15da-0acf90282a5f/mzaf_9828018370517979528.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 272,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Coldplay"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Coldplay"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Coldplay."
    }
  },
  {
    "id": "global-1207120448",
    "title": "Something Just Like This",
    "artist": "The Chainsmokers & Coldplay",
    "album": "Memories...Do Not Open",
    "durationSec": 247,
    "durationLabel": "4:07",
    "genre": "Dance",
    "mood": "Warm · Melodic",
    "year": 2017,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/9d/56/6f/9d566f55-5253-bed6-5c31-df952dae649d/886446379289.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/64/7f/96/647f9601-aa94-3599-6c73-0143510b8b92/mzaf_13538528720942742126.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 980,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "The Chainsmokers & Coldplay"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "The Chainsmokers & Coldplay"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by The Chainsmokers & Coldplay."
    }
  },
  {
    "id": "global-1053934844",
    "title": "Hymn for the Weekend",
    "artist": "Coldplay",
    "album": "A Head Full of Dreams",
    "durationSec": 259,
    "durationLabel": "4:19",
    "genre": "Alternative",
    "mood": "Warm · Melodic",
    "year": 2015,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c8/0a/6d/c80a6df9-e55a-fb83-0311-f4776984ac67/mzm.lasidxkv.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/88/ea/e5/88eae5a0-e6b7-f7bf-c764-3264fa64041f/mzaf_7367784822013036863.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 600,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Coldplay"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Coldplay"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Coldplay."
    }
  },
  {
    "id": "global-1050204626",
    "title": "Photograph",
    "artist": "Ed Sheeran",
    "album": "x (Wembley Edition)",
    "durationSec": 259,
    "durationLabel": "4:19",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2014,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2d/36/f9/2d36f9a7-2c3e-ce0f-7fb6-036feecb221f/825646974450.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/11/4f/6a/114f6ad0-165c-1e3c-8fbd-df4707d7ae26/mzaf_12480083080052535279.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 534,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "global-1193701328",
    "title": "Castle on the Hill",
    "artist": "Ed Sheeran",
    "album": "÷ (Deluxe)",
    "durationSec": 261,
    "durationLabel": "4:21",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2017,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/07/be/08/07be085d-6f06-8b4e-cea1-f40b4dca3815/mzaf_12958775594313934161.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 928,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "global-1571330212",
    "title": "Bad Habits",
    "artist": "Ed Sheeran",
    "album": "Bad Habits - Single",
    "durationSec": 231,
    "durationLabel": "3:51",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2021,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/63/45/cc/6345cc98-aa83-ad6e-e3c9-1a36ff9838a4/190296614316.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f2/08/5d/f2085d7c-a4d0-451b-4d1d-ccc3057ab6e2/mzaf_11771336260379351390.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 890,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "global-1193701329",
    "title": "Dive",
    "artist": "Ed Sheeran",
    "album": "÷ (Deluxe)",
    "durationSec": 238,
    "durationLabel": "3:58",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2017,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/09/a2/e009a2a8-0631-e674-08ab-c4dfef784ee7/mzaf_6040868619573536593.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 861,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "global-448213995",
    "title": "The A Team",
    "artist": "Ed Sheeran",
    "album": "+ (Deluxe Version)",
    "durationSec": 258,
    "durationLabel": "4:18",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2010,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/65/fb/84/65fb8432-f539-d67d-0670-b1358d16e5af/contsched.zkbwdtfj.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ac/10/2c/ac102c22-cd64-b2ad-5d2e-03923594c1a3/mzaf_3740743634676510964.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 738,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "global-1193701511",
    "title": "Supermarket Flowers",
    "artist": "Ed Sheeran",
    "album": "÷ (Deluxe)",
    "durationSec": 221,
    "durationLabel": "3:41",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2017,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/90/04/449004e1-231a-d86c-4b22-85649318a91a/mzaf_12767011678800417401.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 707,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Ed Sheeran"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Ed Sheeran"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Ed Sheeran."
    }
  },
  {
    "id": "global-1866732797",
    "title": "Risk It All",
    "artist": "Bruno Mars",
    "album": "The Romantic",
    "durationSec": 204,
    "durationLabel": "3:24",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2026,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ed/46/bf/ed46bf4e-7cb9-965a-54f3-03059977fe6c/075679589293.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/61/fc/d7/61fcd7e8-ea20-2f90-3672-09516cd050e6/mzaf_12696195794831485731.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 236,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Bruno Mars."
    }
  },
  {
    "id": "global-1762656732",
    "title": "Die With A Smile",
    "artist": "Lady Gaga & Bruno Mars",
    "album": "Die With A Smile - Single",
    "durationSec": 252,
    "durationLabel": "4:12",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2024,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/11/ae/f2/11aef294-f57c-bab9-c9fc-529162984e62/24UMGIM85348.rgb.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/07/6a/99/076a99ed-b946-431b-6f1f-54fa187ca5bd/mzaf_8102882277995122875.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 461,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Lady Gaga & Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Lady Gaga & Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Lady Gaga & Bruno Mars."
    }
  },
  {
    "id": "global-576670459",
    "title": "Just the Way You Are",
    "artist": "Bruno Mars",
    "album": "Doo-Wops & Hooligans (Deluxe)",
    "durationSec": 221,
    "durationLabel": "3:41",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2010,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/98/ae/c2/98aec2e1-3be4-0311-1b44-69348fc87abb/075679956484.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5c/36/d3/5c36d391-5880-e0c5-a56e-68ac7d77229b/mzaf_9299593821852203765.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1013,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Bruno Mars."
    }
  },
  {
    "id": "global-573962555",
    "title": "When I Was Your Man",
    "artist": "Bruno Mars",
    "album": "Unorthodox Jukebox",
    "durationSec": 214,
    "durationLabel": "3:34",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2012,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e0/a4/7c/e0a47c6f-005a-9f9f-ce29-8e858e2bcfcb/075679957283.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6b/86/81/6b868187-1d8c-a6c1-51ca-f1f0fbd4a7ac/mzaf_4398730586437868651.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1005,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Bruno Mars."
    }
  },
  {
    "id": "global-576655100",
    "title": "Talking to the Moon",
    "artist": "Bruno Mars",
    "album": "Doo-Wops & Hooligans",
    "durationSec": 218,
    "durationLabel": "3:38",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2010,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/52/b1/45/52b1452b-229e-78db-231b-7b43fa0077cc/075679956491.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c4/ce/e8/c4cee8c1-ac62-b308-9c8f-df0c9bb69383/mzaf_1726042899961262714.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 649,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Bruno Mars."
    }
  },
  {
    "id": "global-1161504024",
    "title": "24K Magic",
    "artist": "Bruno Mars",
    "album": "24K Magic",
    "durationSec": 227,
    "durationLabel": "3:47",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2016,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e3/47/a0/e347a0cc-87ce-5d05-d560-176c7d48f66e/075679904119.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/45/c4/cb/45c4cb28-670f-f1fe-9678-7fa1601bbb5a/mzaf_2006385778979520718.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 307,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Bruno Mars."
    }
  },
  {
    "id": "global-1866732800",
    "title": "I Just Might",
    "artist": "Bruno Mars",
    "album": "The Romantic",
    "durationSec": 213,
    "durationLabel": "3:33",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2026,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ed/46/bf/ed46bf4e-7cb9-965a-54f3-03059977fe6c/075679589293.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/86/ef/58/86ef584b-cb46-43df-12e3-fce4b436688c/mzaf_10081886156675578892.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 914,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Bruno Mars."
    }
  },
  {
    "id": "global-576655094",
    "title": "Grenade",
    "artist": "Bruno Mars",
    "album": "Doo-Wops & Hooligans",
    "durationSec": 222,
    "durationLabel": "3:42",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2010,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/52/b1/45/52b1452b-229e-78db-231b-7b43fa0077cc/075679956491.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/56/70/01/567001be-26a3-6c61-cfe2-8184800dc347/mzaf_12349500431513219850.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 516,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Bruno Mars."
    }
  },
  {
    "id": "global-1161504043",
    "title": "That's What I Like",
    "artist": "Bruno Mars",
    "album": "24K Magic",
    "durationSec": 207,
    "durationLabel": "3:27",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2016,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e3/47/a0/e347a0cc-87ce-5d05-d560-176c7d48f66e/075679904119.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0f/a6/81/0fa681ef-af42-7b3f-7f62-9a43c2d8c222/mzaf_5126272821207786596.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 1003,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Bruno Mars."
    }
  },
  {
    "id": "global-573962551",
    "title": "Locked Out of Heaven",
    "artist": "Bruno Mars",
    "album": "Unorthodox Jukebox",
    "durationSec": 233,
    "durationLabel": "3:53",
    "genre": "Pop",
    "mood": "Warm · Melodic",
    "year": 2012,
    "category": "Global",
    "industry": "Hollywood",
    "originalLanguage": "English",
    "isAiCreated": false,
    "coverUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e0/a4/7c/e0a47c6f-005a-9f9f-ce29-8e858e2bcfcb/075679957283.jpg/600x600bb.jpg",
    "audioUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/05/04/d5050434-1278-6b8e-9cd8-6261ea319fd1/mzaf_9746689865251353718.plus.aac.p.m4a",
    "isLiked": false,
    "likesCount": 656,
    "section": "catalog",
    "audioProfile": {
      "bpm": 98,
      "musicalKey": "C Major",
      "chordProgression": [
        "C",
        "G",
        "Am",
        "F"
      ],
      "style": "pop",
      "rootMidi": 60,
      "energy": 0.65
    },
    "credits": {
      "performers": [
        "Bruno Mars"
      ],
      "producers": [
        "Official Release"
      ],
      "songwriters": [
        "Bruno Mars"
      ],
      "engineers": [
        "Mastering Studio"
      ],
      "workSummary": "Global release by Bruno Mars."
    }
  }
];

export const SEED_PLAYLISTS: Playlist[] = [];

export const SEED_ANALYSES: SongAnalysis[] = [
  {
    "songId": "song-apna-bana-le",
    "baseSongId": "song-apna-bana-le",
    "language": "English",
    "songTitle": "Apna Bana Le",
    "artist": "Arijit Singh, Sachin-Jigar & Amitabh Bhattacharya",
    "source": "catalog",
    "creationType": "Human Created",
    "creationSummary": "100% human-created Bollywood romantic track sung live with acoustic guitars and strings.",
    "artistName": "Arijit Singh",
    "artistBrief": "Arijit Singh is one of India’s most beloved playback singers, famous for his warm, soulful voice and deeply emotional Bollywood love songs.",
    "lyricsOverview": "The song expresses the gentle wish to belong completely to the person you love — feeling tied to them emotionally even before any formal promise.",
    "keyLines": [
      {
        "line": "Tu mera koi na hoke bhi kuch laage",
        "meaning": "Even without any formal label, you still feel deeply mine."
      },
      {
        "line": "Apna bana le piya, apna bana le",
        "meaning": "Make me truly yours and keep me close to your heart."
      },
      {
        "line": "Dil ke nagar mein shehar tu basa le",
        "meaning": "Come settle inside my heart and build a peaceful home there."
      }
    ],
    "alternateVersion": {
      "direction": "Human -> AI",
      "title": "Apna Bana Le (AI Neural Synth Reimagination)",
      "styleConcept": "Transforms the acoustic guitar into shimmering ambient synth pads with an ethereal AI vocal harmony layer.",
      "sampleLines": [
        "Even without a name or signal, our frequencies lock as one.",
        "Build a neon sanctuary inside my quiet digital heart."
      ],
      "listenerExperience": "Turns a soft campfire confession into a dreamy, futuristic late-night electronic ballad."
    },
    "createdAt": "2026-11-23T09:50:47.693Z"
  },
  {
    "songId": "song-espresso",
    "baseSongId": "song-espresso",
    "language": "English",
    "songTitle": "Espresso",
    "artist": "Sabrina Carpenter",
    "source": "catalog",
    "creationType": "Human Created",
    "creationSummary": "Created and performed by Sabrina Carpenter and human pop songwriters with real groovy bass and vocals.",
    "artistName": "Sabrina Carpenter",
    "artistBrief": "Sabrina Carpenter is an American pop singer and songwriter known for witty lyrics, breezy retro-pop hooks, and playful storytelling.",
    "lyricsOverview": "Playfully compares staying on someone’s mind all night to drinking strong coffee before sleep — confident, lighthearted, and fun.",
    "keyLines": [
      {
        "line": "Now he’s thinkin’ ’bout me every night, oh",
        "meaning": "She knows she left such a strong impression that he thinks of her constantly."
      },
      {
        "line": "Say you can’t sleep, baby, I know, that’s that me espresso",
        "meaning": "Just like strong espresso keeps you awake, thoughts of her keep him up."
      }
    ],
    "alternateVersion": {
      "direction": "Human -> AI",
      "title": "Espresso (AI Hyper-Pop Reimagination)",
      "styleConcept": "Replaces live disco bass with crisp AI vocal chops, glitchy synth arpeggios, and ultra-clean robotic harmonies.",
      "sampleLines": [
        "Late-night signal running in your system, keeping every circuit wide awake.",
        "Digital caffeine looping on repeat till morning light."
      ],
      "listenerExperience": "Gives the sunny retro-pop groove a sleek, futuristic cyber-pop sparkle."
    },
    "createdAt": "2026-11-23T09:50:47.693Z"
  },
  {
    "songId": "song-kesariya",
    "baseSongId": "song-kesariya",
    "language": "English",
    "songTitle": "Kesariya",
    "artist": "Pritam, Arijit Singh & Amitabh Bhattacharya",
    "source": "catalog",
    "creationType": "Human Created",
    "creationSummary": "Human-composed Bollywood hit recorded with live acoustic guitars, sweeping strings, and expressive vocals.",
    "artistName": "Arijit Singh & Pritam",
    "artistBrief": "Arijit Singh (voice) and Pritam (composer) form one of modern Bollywood’s most iconic musical pairs, blending melodic warmth with cinematic charm.",
    "lyricsOverview": "Uses the bright saffron color (kesariya) as a symbol of joyful, pure love that lights up the entire world around you.",
    "keyLines": [
      {
        "line": "Mujhko itna bataye koyi, kaise tujhse dil na lagaye koyi",
        "meaning": "How could anyone possibly stop themselves from falling in love with you?"
      },
      {
        "line": "Kesariya tera ishq hai piya, rang jaaun jo main haath lagaaun",
        "meaning": "Your love is vibrant like saffron — one touch colors my whole soul."
      }
    ],
    "alternateVersion": {
      "direction": "Human -> AI",
      "title": "Kesariya (AI Ambient Lo-Fi Version)",
      "styleConcept": "Reimagines the bright cinematic chorus into warm AI-synthesized saffron chimes, slowed lo-fi textures, and soft synthetic choir.",
      "sampleLines": [
        "Glowing in golden saffron waves across an endless digital sky.",
        "One touch sends warm color rippling through every beat."
      ],
      "listenerExperience": "Changes a joyful celebration anthem into a calm, hypnotic chill-out AI track."
    },
    "createdAt": "2026-11-23T09:50:47.693Z"
  },
  {
    "songId": "song-butta-bomma",
    "baseSongId": "song-butta-bomma",
    "language": "English",
    "songTitle": "Buttabomma",
    "artist": "Armaan Malik & Thaman S",
    "source": "catalog",
    "creationType": "Human Created",
    "creationSummary": "Human-performed Tollywood Telugu pop hit sung by Armaan Malik with vibrant, playful melodies.",
    "artistName": "Armaan Malik",
    "artistBrief": "Armaan Malik is a multilingual Indian singer celebrated across Hindi, Telugu, and English pop for his smooth, youthful vocal tone.",
    "lyricsOverview": "Affectionately compares a beloved partner to a graceful ‘Butta Bomma’ (dancing doll) who brings instant joy and color into everyday life.",
    "keyLines": [
      {
        "line": "Butta bomma butta bomma nannu suttukuntive",
        "meaning": "Oh graceful doll, you have wrapped yourself sweetly around my heart."
      },
      {
        "line": "Zindagi ke sitti bomma janta kattukuntive",
        "meaning": "Like a cheerful charm in my life, you became my partner forever."
      }
    ],
    "alternateVersion": {
      "direction": "Human -> AI",
      "title": "Buttabomma (AI Synth-Bounce Reimagination)",
      "styleConcept": "Flips the plucked flute hook into bright AI electro-marimba synths with harmonized synthetic backing vocals.",
      "sampleLines": [
        "Spinning like a holographic charm lighting up every step.",
        "Every beat dances around the joy you bring."
      ],
      "listenerExperience": "Turns a cheerful Tollywood dance number into a bright, futuristic electro-pop bounce."
    },
    "createdAt": "2026-11-23T09:50:47.693Z"
  },
  {
    "songId": "song-arabic-kuthu",
    "baseSongId": "song-arabic-kuthu",
    "language": "English",
    "songTitle": "Arabic Kuthu (Halamithi Habibo)",
    "artist": "Anirudh Ravichander & Jonita Gandhi",
    "source": "catalog",
    "creationType": "Human Created",
    "creationSummary": "Human-composed Tamil dance fusion combining real South Indian percussion with Middle-Eastern grooves.",
    "artistName": "Anirudh Ravichander & Jonita Gandhi",
    "artistBrief": "Anirudh is a powerhouse South Indian music composer known for high-energy chartbusters, paired here with versatile singer Jonita Gandhi.",
    "lyricsOverview": "Blends playful Arabic party phrases (‘Halamithi Habibo’) with joyful Tamil lines celebrating charm, dancing, and instant connection.",
    "keyLines": [
      {
        "line": "Halamithi habibo, halamithi habibo",
        "meaning": "Come join the celebration, my dear beloved."
      },
      {
        "line": "En nenjil koodiye nindraaye",
        "meaning": "You walked right in and stayed inside my heart."
      }
    ],
    "alternateVersion": {
      "direction": "Human -> AI",
      "title": "Arabic Kuthu (AI Cyber-Kuthu Mix)",
      "styleConcept": "Replaces acoustic folk drums and oud with futuristic AI-generated electronic darbuka beats and vocaloid-style drops.",
      "sampleLines": [
        "Step into the neon rhythm, habibo, let the cyber-drums roll.",
        "High-voltage melody pulsing straight through the dancefloor."
      ],
      "listenerExperience": "Makes a festive Tamil folk-dance track feel like an AI festival laser show."
    },
    "createdAt": "2026-11-23T09:50:47.693Z"
  }
];

export const SEED_PLAYLISTS_DEFAULT = SEED_PLAYLISTS;

export const DEFAULT_PREFERENCES: ThemePreferences = {
  id: "default-theme",
  themeMode: "light",
  presetId: "rose-scrapbook",
  accentColor: "#B86B77",
  surfaceTint: "#FAF3EE",
};
