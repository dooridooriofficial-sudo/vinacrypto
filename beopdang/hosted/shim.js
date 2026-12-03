/* 호스팅판: claude.ai 대신 이 사이트의 실시간 방(/ws/main)에 연결 */
(function(){
  const room=new URLSearchParams(location.search).get('room')||'main';
  const pid=(()=>{const k='beopdang:pid';let v=null;try{v=localStorage.getItem(k)}catch(e){}if(!v){v=Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,6);try{localStorage.setItem(k,v)}catch(e){}}return v})();
  let ws=null,retry=0,last=null,cbs=[],peers=[];
  const send=m=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify(m))};
  function connect(){
    ws=new WebSocket((location.protocol==='https:'?'wss:':'ws:')+'//'+location.host+'/ws/'+encodeURIComponent(room));
    ws.onopen=()=>{retry=0;send({type:'join',playerId:pid});if(last)send({type:'action',action:{p:last}})};
    ws.onmessage=ev=>{if(ev.data==='__pong')return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
      if(m.type==='state'){const p=(m.view&&m.view.p)||{};peers=Object.keys(p).filter(id=>id!==m.you).map(id=>({peer:id,kind:'viewer',sameTab:false,presence:p[id]}));cbs.forEach(f=>{try{f({peers})}catch(e){}})}
      else if(m.type==='error'&&m.error==='seat taken'){try{window.H3&&H3.seatLost&&H3.seatLost()}catch(e){}}};
    ws.onclose=()=>{peers=[];cbs.forEach(f=>{try{f({peers})}catch(e){}});retry=Math.min(retry+1,6);setTimeout(connect,500*2**(retry-1))};
  }
  setInterval(()=>{if(ws&&ws.readyState===1)ws.send('__ping')},30000);
  const api={presence(o){last=o;send({type:'action',action:{p:o}});return Promise.resolve()},onPeers(f){cbs.push(f);f({peers});return()=>{}},peers(){return peers}};
  let started=false;
  window.claude={use:async n=>{if(n!=='room')return null;if(!started){started=true;connect()}return api}};
})();
