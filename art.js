/* Shared art direction: one atlas, one lighting system, five painted worlds. */
const WORLD_ART=['campus','music','academy','chamber','final'];
const MAP_POSITIONS=[[24,54],[76,54],[25,83],[75,83]];
const NPC_CAST=[[2,3,1,2],[4,4,4,4],[5,5,3,7],[6,6,6,6],[7,7,7,7]];
function spriteHTML(index,extra=''){
  return `<span class="anime-sprite ${extra}" style="--sx:${(index%4)*100/3}%;--sy:${index<4?0:100}%" aria-hidden="true"></span>`;
}
function renderIllustratedMap(){
  const c=state.chapter;
  $('#map-art').innerHTML=`<img class="scene-art" src="assets/${WORLD_ART[c]}.png" alt="${CHAPTERS[c].name}探索場景" decoding="async"><div class="scene-vignette"></div>`;
  $('#world').className='world illustrated-world scene-'+c;
  $('#nodes').innerHTML=CHAPTERS[c].npcs.map((n,i)=>{
    const group=ids().filter((_,j)=>j%4===i);if(!group.length)return '';
    const done=group.every(id=>state.done[id]);
    return `<button class="node anime-node ${done?'done':''}" data-node="${i}" style="left:${MAP_POSITIONS[i][0]}%;top:${MAP_POSITIONS[i][1]}%"><span class="marker">${done?'✓':'!'}</span>${spriteHTML(NPC_CAST[c][i],c===1?'singer singer-'+i:'')}<span class="node-label">${n}</span></button>`;
  }).join('');
  if(c===1||c===4)$('#nodes').innerHTML+=`<button class="node portal-node" data-special="${c===1?'music':'final'}" style="left:50%;top:44%"><span class="magic-sigil">${c===1?'♫':'⌘'}</span><span class="node-label">${c===1?'中央混音臺':'索引王座'}</span></button>`;
  $('#player').innerHTML=spriteHTML(state.avatar===1?1:0,'player-sprite')+'<span class="player-label">你的偵探</span>';
  $('#player').style.left='50%';$('#player').style.top='86%';
  $('#world-party').innerHTML=`${spriteHTML(state.avatar===1?0:1)}<div><strong>偵探搭檔</strong><small>一起尋找完整的證據</small></div>`;
}
function illustratedGoNode(i){
  const c=CHAPTERS[state.chapter],group=ids().filter((_,j)=>j%4===i),id=group.find(id=>!state.done[id])||group[0];
  $('#player').style.left=(MAP_POSITIONS[i][0]+9)+'%';$('#player').style.top=(MAP_POSITIONS[i][1]+3)+'%';
  $('#dialogue-text').textContent=c.talk[i];
  setTimeout(()=>openQuestion(id,false,i),state.reduced?0:350);
}
function decorateModal(tag){
  const isCase=tag.startsWith('CHAPTER')||tag.startsWith('FREE PRACTICE')||tag==='THE FINAL TESTIMONY';
  $('#modal').classList.toggle('case-dialog',isCase);
  $('#modal').classList.toggle('welcome-dialog',tag==='WELCOME, DETECTIVE');
  const actor=tag==='THE FINAL TESTIMONY'?7:tag.startsWith('FREE')?state.avatar||0:NPC_CAST[state.chapter][active?.npc||0];
  $('#modal-portrait').innerHTML=isCase?spriteHTML(actor):'';
  $('#modal-portrait').hidden=!isCase;
}
function openTitle(){
  $('#modal').close();document.body.classList.add('title-open');
  $('#enter-game').textContent=state.started?'繼續旅程':'開始調查';
  $('#title-progress').textContent=state.started?`${state.name} · ${CHAPTERS[state.chapter].name}${state.finished?' · 已結案':''}`:'五個時空，一本失落的語法之書。';
  $('#title-new').hidden=!state.started;
}
function initializeArt(){
  $('#enter-game').onclick=()=>{if(!state.started)welcome();else{document.body.classList.remove('title-open');render();}};
  $('#title-guide').onclick=guide;
  $('#title-new').onclick=()=>{show('NEW JOURNEY',`<h2 class="modal-title">開啟新的調查？</h2><p class="modal-copy">新旅程會清除目前的章節、印章與練習紀錄。你可以先匯出學習紀錄。</p><div class="actions"><button data-action="report">查看／匯出紀錄</button><button class="primary" data-action="reset">重新開始</button></div>`);};
  $('#home-btn').onclick=openTitle;
  openTitle();
}
