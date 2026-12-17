'use strict';
(() => {
 // Keep native page magnification out of game gestures, including modal top layers.
 // One-finger scrolling and the game's own two-thumb controls remain available.
 let multiTouch=false;function blockPinch(event){if(event.type==='gestureend'){if(event.cancelable)event.preventDefault();multiTouch=false;return;}if(event.type.startsWith('gesture')||event.touches?.length>1){if(!multiTouch){multiTouch=true;if(typeof CustomEvent!=='undefined')globalThis.dispatchEvent?.(new CustomEvent('fcl-pinch-start'));}if(event.cancelable)event.preventDefault();}}
 for(const type of ['touchstart','touchmove','gesturestart','gesturechange','gestureend'])document.addEventListener(type,blockPinch,{capture:true,passive:false});
 for(const type of ['touchend','touchcancel'])document.addEventListener(type,event=>{if(!event.touches.length)multiTouch=false;},{capture:true,passive:true});
 globalThis.FCLMobileInput={blockPinch,get multiTouch(){return multiTouch;}};
})();
