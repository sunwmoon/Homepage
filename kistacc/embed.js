// Explicit embed mode also works when opened outside an iframe.
if(new URLSearchParams(location.search).get('embed')==='1'||window.self!==window.top){document.documentElement.classList.add('embedded');}
