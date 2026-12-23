/* FUOCO: anonymous counting. Sends only {event, source, page}; no cookies, no visitor id. */
(function(){
  var URL_ = 'https://script.google.com/macros/s/AKfycbwjJko0-pM-Pz214fE8tP7AWSE4rjHBLZBh41PgMhNMdlcD9NmXJ1C2Ckv-XKk7fQZl/exec';
  function get(s,k){ try { return s.getItem(k); } catch(e){ return null; } }
  function set(s,k,v){ try { s.setItem(k,v); } catch(e){} }
  var L, S; try { L = localStorage; S = sessionStorage; } catch(e){}
  if (/[?&]me=1/.test(location.search)) set(L,'fuoco-me','1');       // the owner's own device is not counted
  if (/[?&]me=0/.test(location.search)) try { L.removeItem('fuoco-me'); } catch(e){}
  var off = get(L,'fuoco-me') === '1' || navigator.webdriver || location.hostname !== 'fuoco.co.il';
  var utm = (location.search.match(/[?&]utm_source=([^&]+)/) || [])[1] || '';
  var ref = ''; try { ref = new URL(document.referrer).hostname; } catch(e){}
  function find(h){
    if (/chatgpt|openai|perplexity|gemini\.|copilot|claude\.ai/i.test(h)) return 'בינה מלאכותית';
    if (/instagram|^ig$/i.test(h)) return 'אינסטגרם';
    if (/facebook|^fb$|fb\.com/i.test(h)) return 'פייסבוק';
    if (/whatsapp|wa\.me/i.test(h)) return 'וואטסאפ';
    if (/google/i.test(h)) return 'גוגל';
    if (/bing/i.test(h)) return 'בינג';
    return '';
  }
  var src = get(S,'fuoco-src'), first = !src;
  if (first) { src = find(utm) || find(ref) || (ref && !/fuoco\.co\.il$/.test(ref) ? 'אתר אחר' : 'ישיר'); set(S,'fuoco-src',src); }
  var pg = /full-hosting/.test(location.pathname) ? 'full' : /pizza-station/.test(location.pathname) ? 'pizza' : /birthday/.test(location.pathname) ? 'birthday' : /taboon-price/.test(location.pathname) ? 'price' : /taboon-rental/.test(location.pathname) ? 'rental' : /taboon-at-home/.test(location.pathname) ? 'prep' : /event-food/.test(location.pathname) ? 'food' : /guides/.test(location.pathname) ? 'guides' : 'home';
  function send(ev){
    if (off) return;
    try { fetch(URL_, {method:'POST', mode:'no-cors', keepalive:true, headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({ev:ev, src:src, pg:pg})}).catch(function(){}); } catch(e){}
  }
  window.fuocoStat = {send:send, source:src};
  if (first) send('visit');
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    if (/wa\.me/.test(a.href)) { if (!e.defaultPrevented) send('wa'); }
    else if (/^tel:/.test(a.getAttribute('href'))) send('tel');
  });
})();
