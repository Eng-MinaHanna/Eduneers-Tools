/* theme-motion: guarded GSAP (150-250ms), WAAPI fallback; visual only.
   120Hz: GSAP ticker + WAAPI are requestAnimationFrame/compositor
   synced to the display refresh rate; no fps cap is set anywhere
   (never call gsap.ticker.fps(n) with n>0). Transform/opacity only. */
(function(){try{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var els=[].slice.call(document.querySelectorAll('h1,.card,nav.tabs,.tabs')).slice(0,28);
 if(window.gsap){gsap.from(els,{opacity:0,y:10,duration:.22,stagger:.02,ease:'power2.out',clearProps:'opacity,transform'});}
 else{els.forEach(function(el,i){el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:220,delay:Math.min(i*20,240),easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});});}
}catch(e){}})();
