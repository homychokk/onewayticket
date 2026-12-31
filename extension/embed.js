'use strict';
// Parser-time embed required by Genius. This sandbox has no extension APIs.
const songId=location.hash.slice(1);
if(/^[1-9]\d{0,9}$/.test(songId)){
 document.write('<div id="rg_embed_link_'+songId+'" class="rg_embed_link" data-song-id="'+songId+'"></div>'+
 '<script src="https://genius.com/songs/'+songId+'/embed.js"><\/script>');
 document.addEventListener('DOMContentLoaded',()=>{
  const ok=!!document.querySelector('.rg_embed_body')?.textContent.trim();
  parent.postMessage({type:'owt-genius-loaded',ok},'https://soundcloud.com');
 },{once:true});
}
