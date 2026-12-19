/* Medicion de trafico de miconge.com (Google Analytics 4).
   Para activarla: pega abajo tu ID de medicion (formato G-XXXXXXXXXX). Mientras este vacio no se carga nada. */
(function(){
  var GA_ID = 'G-F1VLJPJ9D0';

  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.miTrack = function(name, params){
    if(!GA_ID) return;
    params = params || {};
    params.transport_type = 'beacon';
    gtag('event', name, params);
  };
  if(!GA_ID) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', GA_ID, { anonymize_ip: true });

  document.addEventListener('click', function(ev){
    var t = ev.target;
    var a = t.closest ? t.closest('a[href]') : null;
    if(a){
      var href = a.getAttribute('href') || '';
      if(href.indexOf('wa.me') !== -1){
        var sec = a.closest('section');
        window.miTrack('whatsapp_click', {
          link_url: href.split('?')[0],
          seccion: (sec && sec.id) || 'pagina',
          pagina: location.pathname
        });
      } else if(href.indexOf('tel:') === 0){
        window.miTrack('llamada_click', { pagina: location.pathname });
      } else if(href.indexOf('facebook.com') !== -1){
        window.miTrack('facebook_click', { pagina: location.pathname });
      }
      return;
    }
    var btn = t.closest ? t.closest('button') : null;
    if(btn && btn.classList.contains('add-btn')){
      var card = btn.closest('.prod-card');
      window.miTrack('agregar_al_carrito', { producto: card ? card.innerText.split('\n')[0].trim().slice(0,60) : '' });
    }
  }, true);
})();
