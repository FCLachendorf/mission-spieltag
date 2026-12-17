'use strict';
(() => {
 // Keep native page magnification out of game gestures, including modal top layers.
 // One-finger scrolling and the game's own two-thumb controls remain available.
 let multiTouch=false;function blockPinch(event){if(event.type==='gestureend'){if(event.cancelable)event.preventDefault();multiTouch=false;return;}if(event.type.startsWith('gesture')||event.touches?.length>1){if(!multiTouch){multiTouch=true;if(typeof CustomEvent!=='undefined')globalThis.dispatchEvent?.(new CustomEvent('fcl-pinch-start'));}if(event.cancelable)event.preventDefault();}}
 for(const type of ['touchstart','touchmove','gesturestart','gesturechange','gestureend'])document.addEventListener(type,blockPinch,{capture:true,passive:false});
 for(const type of ['touchend','touchcancel'])document.addEventListener(type,event=>{if(!event.touches.length)multiTouch=false;},{capture:true,passive:true});
 let viewportFrame=null,lastRecovery=-Infinity;
 function recoverViewport(force=false){const scale=globalThis.visualViewport?.scale||1;if(!force&&scale<=1.015)return false;const meta=document.querySelector('meta[name="viewport"]');if(!meta||performance.now()-lastRecovery<350)return false;lastRecovery=performance.now();const replacement=meta.cloneNode();replacement.content='width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';meta.replaceWith(replacement);globalThis.scrollTo?.(0,0);globalThis.dispatchEvent?.(new Event('fcl-viewport-recovered'));return true;}
 function scheduleViewport(force=false){if(viewportFrame!==null)cancelAnimationFrame(viewportFrame);viewportFrame=requestAnimationFrame(()=>{viewportFrame=null;recoverViewport(force);});}
 globalThis.addEventListener?.('orientationchange',()=>{scheduleViewport(true);setTimeout(()=>scheduleViewport(true),450);});globalThis.visualViewport?.addEventListener('resize',()=>scheduleViewport(false));
 globalThis.FCLMobileInput={blockPinch,recoverViewport,get multiTouch(){return multiTouch;}};
})();
