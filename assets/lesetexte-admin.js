(() => {
  "use strict";
  function cleanupLegacyB1Index(){
    document.getElementById("leseB1IndexModal")?.remove();
    document.querySelectorAll("#openB1Inhaltsverzeichnis").forEach(node=>node.remove());
  }
  function onReady(){
    cleanupLegacyB1Index();
    if(document.body&&!window.__lesetexteLegacyIndexCleanup){
      const observer=new MutationObserver(cleanupLegacyB1Index);
      observer.observe(document.body,{childList:true,subtree:true});
      window.__lesetexteLegacyIndexCleanup=observer;
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",onReady,{once:true});
  else onReady();
})();