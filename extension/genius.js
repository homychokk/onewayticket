'use strict';
// Only accept short search strings from our SoundCloud content script.
// Never proxy an arbitrary URL or return third-party markup to the tab.
const searches=new Map();
async function lookup(term,timed){
 const key=(timed?'lrc:':'genius:')+term.toLowerCase();
 const cached=searches.get(key);
 if(cached&&cached.until>Date.now())return cached.result;
 const result=(async()=>{
  const url=new URL(timed?'https://lrclib.net/api/search':'https://genius.com/api/search/song');
  url.searchParams.set('q',term);
  const headers=timed?{'Lrclib-Client':'onewayticket v'+chrome.runtime.getManifest().version+' (https://github.com/homychokk/onewayticket)'}:{};
  const r=await fetch(url,{headers,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(timed?4000:8500)});
  if(!r.ok)throw Error('Search '+r.status);
  if(timed){
   const rows=await r.json();
   return rows.filter(s=>Number.isSafeInteger(s?.id)&&s.id>0&&typeof s.trackName==='string'&&typeof s.artistName==='string'&&
     typeof s.syncedLyrics==='string'&&s.syncedLyrics.length>0&&s.syncedLyrics.length<=64000&&s.duration>0)
    .slice(0,20).map(s=>({id:'lrc-'+s.id,title:s.trackName.slice(0,160),artist:s.artistName.slice(0,120),seconds:Number(s.duration),
     lrc:s.syncedLyrics,url:'https://lrclib.net/'}));
  }
  const {response}=await r.json();
  const hits=response?.sections?.find(section=>section.type==='song')?.hits??response?.hits;
  if(!Array.isArray(hits))throw Error('Unexpected response');
  return hits.map(h=>h.result).filter(s=>Number.isSafeInteger(s?.id)&&s.id>0&&typeof s.title==='string'&&typeof s.primary_artist?.name==='string')
   .slice(0,6).map(s=>({id:s.id,title:s.title.slice(0,160),artist:s.primary_artist.name.slice(0,120),url:typeof s.url==='string'&&/^https:\/\/genius\.com\/[a-z0-9%-]+-lyrics$/i.test(s.url)?s.url:'https://genius.com/songs/'+s.id}));
 })();
 if(searches.size>=12)searches.delete(searches.keys().next().value);
 searches.set(key,{result,until:Date.now()+90000});
 try{return await result}catch(err){searches.delete(key);throw err}
}
chrome.runtime.onMessage.addListener((message,sender,reply)=>{
 if(!['genius-search','lrc-search'].includes(message?.type)||sender.id!==chrome.runtime.id||sender.frameId!==0||
   !sender.url?.startsWith('https://soundcloud.com/')||typeof message.term!=='string'||!message.term.trim()||message.term.length>260)return;
 lookup(message.term.trim(),message.type==='lrc-search').then(songs=>reply({songs}),()=>reply({error:true}));
 return true;
});
