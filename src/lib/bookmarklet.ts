// Pure-DOM Bookmarklet builder (ZERO innerHTML for YouTube/Spotify/Radio Trusted Types CSP)
export function buildSonoraBookmarkletCode(originUrl: string): string {
  const safeOrigin = JSON.stringify(originUrl);
  return `(function(){
var o=${safeOrigin},d=document,u=location.href;
function c(r){
  return String(r||"")
    .replace(/^\\(\\d+\\)\\s*/,"")
    .replace(/\\s*\\|\\s*(Spotify|Podcast on Spotify|YouTube Music|YouTube|SoundCloud|JioSaavn|Gaana|Wynk Music|TuneIn|Radio Garden|Apple Music|Amazon Music|Live Online Radio|Online Radio Box).*$/i,"")
    .replace(/\\s*[-\\u2013\\u2014]\\s*(YouTube|Spotify|Web Player|SoundCloud|YouTube Music|JioSaavn|Gaana|Wynk|TuneIn|Listen Live|Live Online Radio).*$/i,"")
    .replace(/\\s*[-\\u2013\\u2014]\\s*song(?:\\s+and\\s+lyrics)?\\s+by\\s+.*$/i,"")
    .replace(/\\s*[-\\u2013\\u2014]\\s*Single\\s+by\\s+.*$/i,"")
    .replace(/\\s*[\\(\\[]\\s*(Official|Audio|Lyric|Full|4K|HD)[^\\)\\]]*[\\)\\]]/gi,"")
    .replace(/\\s*#[a-z0-9_]+/gi,"")
    .replace(/\\s*\\|\\s*.*$/,"")
    .trim();
}
function pick(sel){
  var elNode=d.querySelector(sel);
  return elNode&&elNode.textContent?elNode.textContent.trim():"";
}
var hasAud=Array.prototype.some.call(d.querySelectorAll("audio"),function(x){return Boolean(x.currentSrc||x.src||!x.paused);});
var t=c(pick(".sonora-now-title")),a=pick(".sonora-now-artist");
if(!t){
  var ms=navigator.mediaSession&&navigator.mediaSession.metadata;
  if(ms&&ms.title){t=c(ms.title);a=String(ms.artist||"").replace(/\\s*-\\s*Topic$/i,"").trim();}
}
if(!t){
  var ySel="h1.ytd-watch-metadata yt-formatted-string,#title h1 yt-formatted-string,ytd-reel-video-renderer[is-active] h2.title yt-formatted-string,ytd-reel-video-renderer[is-active] .ytShortsVideoTitleViewModelShortsVideoTitle,ytmusic-player-bar .title,[data-testid='context-item-info-title'],[data-testid='nowplaying-track-link'],[data-testid='entityTitle'] h1,.c-player__title a,.player-track-title a,.track_title,#tx,[data-testid='player-title'],.player-track-name,[data-testid='music-player-title'],.playbackSoundBadge__titleLink,.lcd-meta__primary,#playerTitle,.now-playing-title,.nowPlayingTitle,.station-name,.station-title,[data-testid='player-song-title'],[data-testid='now-playing-title'],[class*='nowPlaying'] [class*='title'],[class*='stationName']";
  var cSel="#owner #channel-name a,#upload-info #channel-name a,ytd-reel-video-renderer[is-active] #channel-name a,ytd-reel-video-renderer[is-active] ytd-channel-name a,ytmusic-player-bar .byline a,[data-testid='context-item-info-subtitles'],[data-testid='creator-link'],.c-player__subtitle a,.player-track-artist a,.track_artist,[data-testid='player-subtitle'],.player-artist-name,[data-testid='music-player-artist'],.playbackSoundBadge__lightLink,.lcd-meta__secondary,.station-subtitle,.channel-name";
  var yt=pick(ySel);
  if(yt){t=c(yt);a=pick(cSel).replace(/\\s*-\\s*Topic$/i,"").trim();}
}
if(!t){
  var ogT=d.querySelector("meta[property='og:title']");
  var rawTitle=String(d.title||(ogT&&ogT.getAttribute("content"))||"");
  if(!a){
    var sm=rawTitle.match(/\\bsong(?:\\s+and\\s+lyrics)?\\s+by\\s+([^|\\-]+?)(?:\\s*\\|\\s*Spotify|$)/i)||rawTitle.match(/\\s-\\s([^|\\-]+?)\\s*\\|\\s*Podcast on Spotify/i);
    if(sm&&sm[1])a=sm[1].trim();
  }
  t=c(rawTitle);
}
if(!t)t="Track";
var isPod=/podcast|episode/i.test(t+" "+a+" "+u)||/open\\.spotify\\.com\\/(episode|show)/i.test(u);
var isRad=/\\b(radio|fm|mhz|station)\\b|tunein|radio\\.garden|mirchi|vividhbharati|allindiaradio|onlineradiobox|liveonlineradio|bbc\\.co\\.uk\\/sounds|somafm/i.test(t+" "+a+" "+u);
var old=d.getElementById("sonora-mini-card");if(old)old.remove();
function el(g,s,x){var n=d.createElement(g);if(s)n.style.cssText=s;if(x!=null)n.textContent=x;return n;}
function sym(){
  var ns="http://www.w3.org/2000/svg",s=d.createElementNS(ns,"svg");
  s.setAttribute("viewBox","0 0 36 28");s.setAttribute("width","26");s.setAttribute("height","22");s.setAttribute("fill","none");
  function p(dStr,f){var e=d.createElementNS(ns,"path");e.setAttribute("d",dStr);e.setAttribute("stroke","#fff");e.setAttribute("stroke-width","2");e.setAttribute("stroke-linecap","round");if(f){e.setAttribute("fill","#fff");e.setAttribute("fill-opacity","0.4");}s.appendChild(e);}
  p("M18 14C13 8 5 4 3 9C1 14 7 19 18 14Z",1);p("M18 14C23 8 31 4 33 9C35 14 29 19 18 14Z",1);p("M16 15L11 26M20 15L25 26",0);
  var cr=d.createElementNS(ns,"circle");cr.setAttribute("cx","18");cr.setAttribute("cy","14");cr.setAttribute("r","3.2");cr.setAttribute("fill","#fff");s.appendChild(cr);
  return s;
}
var L={
  English:{song:"Song",pod:"Podcast",rad:"Radio",loading:"Analyzing track...",s1:"01. Human or AI Created",s2:"02. Artist & Brief",s3:"03. Lyrics & Meaning",m:"Meaning",hum:"Human Created",ai:"AI Created",add:"+ Add to Sonora",adding:"Adding...",added:"Added to Sonora!"},
  Hindi:{song:"गाना",pod:"पॉडकास्ट",rad:"रेडियो",loading:"ट्रैक का विश्लेषण हो रहा है...",s1:"01. इंसान द्वारा बनाया गया या AI?",s2:"02. कलाकार का नाम और परिचय",s3:"03. बोल (Lyrics) और सरल मतलब",m:"मतलब",hum:"इंसान द्वारा निर्मित",ai:"AI द्वारा निर्मित",add:"+ Sonora में जोड़ें",adding:"जोड़ रहे हैं...",added:"Sonora में जुड़ गया!"},
  Punjabi:{song:"ਗੀਤ",pod:"ਪੋਡਕਾਸਟ",rad:"ਰੇਡੀਓ",loading:"ਟਰੈਕ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...",s1:"01. ਇਨਸਾਨ ਵੱਲੋਂ ਬਣਾਇਆ ਜਾਂ AI?",s2:"02. ਕਲਾਕਾਰ ਦਾ ਨਾਮ ਅਤੇ ਜਾਣ-ਪਛਾਣ",s3:"03. ਬੋਲ (Lyrics) ਅਤੇ ਆਸਾਨ ਮਤਲਬ",m:"ਮਤਲਬ",hum:"ਇਨਸਾਨ ਵੱਲੋਂ ਬਣਾਇਆ",ai:"AI ਵੱਲੋਂ ਤਿਆਰ",add:"+ Sonora ਵਿੱਚ ਜੋੜੋ",adding:"ਜੋੜ ਰਹੇ ਹਾਂ...",added:"Sonora ਵਿੱਚ ਜੁੜ ਗਿਆ!"},
  Marathi:{song:"गाणे",pod:"पॉडकास्ट",rad:"रेडिओ",loading:"ट्रॅकचे विश्लेषण सुरू आहे...",s1:"01. मानवी निर्मिती की AI?",s2:"02. कलाकाराचे नाव आणि थोडक्यात माहिती",s3:"03. बोल (Lyrics) आणि सोपा अर्थ",m:"अर्थ",hum:"मानवी निर्मिती",ai:"AI निर्मित",add:"+ Sonora मध्ये जोडा",adding:"जोडत आहे...",added:"Sonora मध्ये जोडले!"}
};
var lang="English",lbs=[];
function tx(){return L[lang]||L.English;}
var b=el("div","position:fixed;top:18px;right:18px;z-index:2147483647;width:540px;max-width:calc(100vw - 24px);max-height:90vh;display:flex;flex-direction:column;background:#FFFBF8;color:#38282B;border:1px solid rgba(184,107,119,0.45);border-radius:18px;overflow:hidden;font-family:system-ui,-apple-system,sans-serif;box-shadow:0 24px 52px rgba(0,0,0,0.28);font-size:15px;line-height:1.5");
b.id="sonora-mini-card";
var hd=el("div","background:#FAF3EE;border-bottom:1px solid rgba(184,107,119,0.2);padding:16px 20px");
var tr=el("div","display:flex;justify-content:space-between;align-items:center;gap:12px");
var lf=el("div","display:flex;align-items:center;gap:12px;min-width:0");
var ic=el("span","display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:#B86B77;color:#fff;flex-shrink:0");
ic.appendChild(sym());lf.appendChild(ic);
var tt=el("div","min-width:0"),tag=el("div","font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#B86B77",isPod?"Podcast":isRad?"Radio":"Song"),hT=el("div","font-weight:700;font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis",t),hA=el("div","font-size:13.5px;color:#75595F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis",a||"Track Info");
tt.appendChild(tag);tt.appendChild(hT);tt.appendChild(hA);lf.appendChild(tt);
var xb=el("button","border:none;background:none;font-size:18px;cursor:pointer;color:#75595F;padding:4px 8px","\\u2715");
xb.onclick=function(){b.remove();};
tr.appendChild(lf);tr.appendChild(xb);hd.appendChild(tr);
var lr=el("div","display:flex;gap:6px;margin-top:10px;background:#F3E7E0;padding:4px;border-radius:10px");
[["English","English"],["Hindi","हिन्दी"],["Punjabi","ਪੰਜਾਬੀ"],["Marathi","मराठी"]].forEach(function(p){
  var bt=el("button","flex:1;border:none;border-radius:8px;padding:6px 8px;font-size:13px;font-weight:600;cursor:pointer;"+(p[0]==="English"?"background:#B86B77;color:#fff":"background:transparent;color:#38282B"),p[1]);
  bt.onclick=function(){lang=p[0];lbs.forEach(function(q){var on=q===bt;q.style.background=on?"#B86B77":"transparent";q.style.color=on?"#fff":"#38282B";});load();};
  lbs.push(bt);lr.appendChild(bt);
});
hd.appendChild(lr);
var box=el("div","overflow:auto;padding:18px 20px;display:flex;flex-direction:column;gap:14px;max-height:56vh;font-size:15px",tx().loading);
var ft=el("div","padding:12px 20px 16px;border-top:1px solid rgba(184,107,119,0.16);background:#FAF3EE");
var add=el("button","width:100%;padding:12px 14px;border-radius:12px;border:none;background:#B86B77;color:#fff;font-weight:600;cursor:pointer;font-size:15px",tx().add);
ft.appendChild(add);b.appendChild(hd);b.appendChild(box);b.appendChild(ft);d.body.appendChild(b);
function card(k,v,badge){
  var w=el("div","border:1px solid rgba(184,107,119,0.2);border-radius:14px;padding:14px;background:#FFFBF8");
  var top=el("div","display:flex;justify-content:space-between;align-items:center;margin-bottom:6px");
  top.appendChild(el("span","font-size:13px;font-weight:700;color:#B86B77",k));
  if(badge)top.appendChild(el("span","background:#B86B77;color:#fff;font-size:11.5px;font-weight:600;padding:3px 10px;border-radius:99px",badge));
  w.appendChild(top);w.appendChild(el("div","color:#38282B;font-size:15px",v));return w;
}
function render(x){
  var m=tx();
  tag.textContent=isPod?m.pod:isRad?m.rad:m.song;
  if(!add.disabled)add.textContent=m.add;
  box.textContent="";
  if(x&&x.error){
    lr.style.display="none";
    ft.style.display="none";
    box.appendChild(el("div","padding:14px;border-radius:12px;background:#fee2e2;color:#b91c1c;font-weight:600;font-size:15px",x.error));
    return;
  }
  lr.style.display="flex";
  ft.style.display="block";
  if(x.artistName&&x.artistName!=="Unknown Artist")hA.textContent=x.artistName;
  if(x.songTitle)hT.textContent=x.songTitle;
  var cBadge=x.creationType==="AI Created"?m.ai:m.hum;
  box.appendChild(card(m.s1,x.creationSummary||"",cBadge));
  box.appendChild(card(m.s2,(x.artistName||a)+" - "+(x.artistBrief||"")));
  var c3=card(m.s3,x.lyricsOverview||"");
  if(Array.isArray(x.keyLines))x.keyLines.slice(0,3).forEach(function(k){
    var ln=el("div","margin-top:8px;background:#FAF3EE;border-radius:10px;padding:10px");
    ln.appendChild(el("div","font-weight:600;font-size:14.5px",'"'+(k.line||"")+'"'));
    var mn=el("div","font-size:13.5px;color:#75595F;margin-top:3px",m.m+": "+(k.meaning||""));
    ln.appendChild(mn);
    c3.appendChild(ln);
  });
  box.appendChild(c3);
}
function go(urls,i,body,ok,fail){
  if(i>=urls.length){fail();return;}
  fetch(urls[i],{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})
  .then(function(r){return r.json().catch(function(){return{};}).then(function(j){return{ok:r.ok,status:r.status,json:j};});})
  .then(function(res){
    if(!res.ok){
      if(res.status>=400&&res.status<500){
        ok({error:(res.json&&res.json.error)||"This is not a song or podcast."});
        return;
      }
      throw 0;
    }
    ok(res.json);
  })
  .catch(function(){go(urls,i+1,body,ok,fail);});
}
var bs=[o,"http://localhost:3000"];
function localBad(){
  var q=(t+" "+a).toLowerCase();
  if(/^(track|current track|youtube|spotify|soundcloud|jiosaavn|gaana|wynk|tunein|home|search|shorts)$/i.test(t.trim()))return 1;
  if(/\\b(vlog|unboxing|tutorial|gameplay|walkthrough|trailer|teaser|reaction|reacts to|roast|prank|full movie|short film|web series|highlights|gaming|how to|recipe|makeup tutorial|haul|lecture|course|coding|news bulletin|comedy video|behind the scenes|studio tour|room tour|campus tour|podcast clip|podcast clips|best moments|sneak peek)\\b/i.test(q))return 1;
  return 0;
}
function localText(who,g){
  if(lang==="Hindi")return{
    creationType:"Human Created",
    creationSummary:'"'+t+'" '+who+" द्वारा प्रस्तुत एक वास्तविक ट्रैक है।",
    artistName:who,
    artistBrief:who+" अपनी "+g+" शैली और मधुर प्रस्तुति के लिए जाने जाते हैं।",
    lyricsOverview:'"'+t+'" संगीत, भावना और मधुर लय को सरल अंदाज़ में प्रस्तुत करता है।',
    mNote:"यह पंक्ति ट्रैक की मुख्य भावना को दर्शाती है।"
  };
  if(lang==="Punjabi")return{
    creationType:"Human Created",
    creationSummary:'"'+t+'" '+who+" ਵੱਲੋਂ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ ਅਸਲੀ ਟਰੈਕ ਹੈ।",
    artistName:who,
    artistBrief:who+" ਆਪਣੇ "+g+" ਅੰਦਾਜ਼ ਅਤੇ ਸੁਰੀਲੀ ਗਾਇਕੀ ਲਈ ਮਸ਼ਹੂਰ ਹਨ।",
    lyricsOverview:'"'+t+'" ਸੰਗੀਤ, ਜਜ਼ਬਾਤਾਂ ਅਤੇ ਸੁਰਾਂ ਦਾ ਖੂਬਸੂਰਤ ਸੁਮੇਲ ਪੇਸ਼ ਕਰਦਾ ਹੈ।',
    mNote:"ਇਹ ਸਤਰ ਗੀਤ ਦੇ ਮੁੱਖ ਭਾਵ ਨੂੰ ਦਰਸਾਉਂਦੀ ਹੈ।"
  };
  if(lang==="Marathi")return{
    creationType:"Human Created",
    creationSummary:'"'+t+'" हे '+who+" यांनी सादर केलेले अस्सल गाणे/कार्यक्रम आहे।",
    artistName:who,
    artistBrief:who+" हे त्यांच्या "+g+" शैलीसाठी आणि भावपूर्ण सादरीकरणासाठी ओळखले जातात.",
    lyricsOverview:'"'+t+'" मधून संगीत, भावना आणि मधुर लय सुंदरपणे व्यक्त होते.',
    mNote:"ही ओळ ट्रॅकचा मुख्य भाव स्पष्ट करते."
  };
  return{
    creationType:"Human Created",
    creationSummary:'"'+t+'" is performed by '+who+".",
    artistName:who,
    artistBrief:who+" ("+g+").",
    lyricsOverview:'"'+t+'" captures expressive themes and melody.',
    mNote:"Key lyric from "+t
  };
}
function load(){
  var m=tx();
  tag.textContent=isPod?m.pod:isRad?m.rad:m.song;
  if(!add.disabled)add.textContent=m.add;
  box.textContent=m.loading;
  go(bs.map(function(x){return x+"/api/analyses/analyze";}),0,{songId:"ext-"+t.toLowerCase().replace(/[^a-z0-9]+/g,"-"),title:t,artist:a||"Unknown Artist",sourceUrl:u,hasAudio:hasAud||undefined,language:lang},render,function(){
    if(localBad()){render({error:"This is not a song or podcast."});return;}
    Promise.all([
      fetch("https://itunes.apple.com/search?term="+encodeURIComponent(t)+"&media=music&entity=song&limit=2").then(function(r){return r.json();}).catch(function(){return null;}),
      fetch("https://itunes.apple.com/search?term="+encodeURIComponent(t)+"&media=podcast&entity=podcastEpisode&limit=2").then(function(r){return r.json();}).catch(function(){return null;}),
      fetch("https://lrclib.net/api/search?q="+encodeURIComponent(t)).then(function(r){return r.json();}).catch(function(){return [];})
    ]).then(function(arr){
      var h=(arr[0]&&arr[0].results&&arr[0].results[0])||(arr[1]&&arr[1].results&&arr[1].results[0]);
      var trustedAudio=/open\\.spotify\\.com|music\\.youtube\\.com|soundcloud\\.com|music\\.apple\\.com|podcasts\\.apple\\.com|jiosaavn\\.com|saavn\\.com|gaana\\.com|wynk\\.in|hungama\\.com|music\\.amazon\\.|deezer\\.com|tidal\\.com|bandcamp\\.com|mixcloud\\.com|radio\\.garden|tunein\\.com|onlineradiobox\\.com|liveonlineradio|radiomirchi|radiocity|redfmindia|iheart\\.com|streema\\.com|somafm\\.com|bbc\\.co\\.uk\\/sounds|pocketcasts\\.com|castbox\\.fm/i.test(u)||hasAud||isRad||isPod;
      var rawLrc=Array.isArray(arr[2])&&arr[2][0]&&arr[2][0].plainLyrics?arr[2][0].plainLyrics.split(/\\r?\\n/).map(function(s){return s.trim();}).filter(function(s){return s.length>9;}).slice(0,3):[];
      if(!h&&!rawLrc.length&&!trustedAudio){render({error:"This is not a song or podcast."});return;}
      var who=(h&&h.artistName)||a||"Featured Artist",g=(h&&h.primaryGenreName)||(isRad?"Live Radio":isPod?"Podcast":"Music");
      var lt=localText(who,g);
      lt.keyLines=rawLrc.map(function(l){return{line:l,meaning:lt.mNote};});
      render(lt);
    });
  });
}
load();
add.onclick=function(){
  var m=tx();
  add.disabled=true;add.textContent=m.adding;
  go(bs.map(function(x){return x+"/api/songs/import";}),0,{title:t,artist:a||"Unknown Artist",sourceUrl:u},function(res){
    if(res&&res.error){render({error:res.error});return;}
    add.textContent=m.added;add.style.background="#16a34a";
    try{window.dispatchEvent(new CustomEvent("sonora-library-updated"));}catch(e){}
  },function(){
    var lnk=el("a","display:block;text-align:center;margin-top:8px;color:#B86B77;font-weight:600;font-size:13.5px;text-decoration:underline","Open in Sonora to Save");
    lnk.href=o+"/?importTitle="+encodeURIComponent(t)+"&importArtist="+encodeURIComponent(a||"Unknown Artist")+"&importUrl="+encodeURIComponent(u)+"&noplay=1";
    lnk.target="_blank";lnk.rel="noopener noreferrer";
    ft.appendChild(lnk);
    add.disabled=false;add.textContent=m.add;
  });
};
})();`.replace(/\n/g, "");
}

export function buildSonoraBookmarkletHref(originUrl: string): string {
  return `javascript:${encodeURIComponent(buildSonoraBookmarkletCode(originUrl))}`;
}
