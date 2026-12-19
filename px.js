/* Píxel de Meta · personasnoportales.com
   PIXEL_ID vacío = no se carga nada. Cuando exista el píxel, poner aquí su número. */
(function(){
  var PIXEL_ID = '1664529058471616';
  window.pxTrack = function(){}; window.pxCustom = function(){};
  if(!PIXEL_ID) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
  window.pxTrack = function(ev, params, eventID){
    try{ fbq('track', ev, params||{}, eventID ? {eventID: eventID} : undefined); }catch(e){}
  };
  /* Eventos propios para medir la página (no cambian nada de lo que ve la gente). Cada uno se manda una sola vez por visita. */
  var sent = {};
  window.pxCustom = function(ev, params){
    if(sent[ev]) return; sent[ev] = 1;
    try{ fbq('trackCustom', ev, params||{}); }catch(e){}
  };
})();
