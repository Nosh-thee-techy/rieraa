/**
 * Runs before first paint, from <head>.
 *
 * It switches the scroll-reveal styles on only when the visitor has not asked
 * for reduced motion and the browser can observe intersections. If the app
 * script never arrives, a timer switches them off again so nothing stays hidden.
 * `MotionRoot` in `components/motion.tsx` clears that timer when it mounts.
 */
export const motionBootScript = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){d.setAttribute('data-motion','on');window.__rieraaMotionFailsafe=setTimeout(function(){d.removeAttribute('data-motion')},4000)}}catch(e){}})()`;
