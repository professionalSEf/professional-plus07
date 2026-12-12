(function(){
if(window.__ppProtect)return;window.__ppProtect=1;
var st=document.createElement("style");
st.textContent='html,body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea,select,[contenteditable="true"]{-webkit-user-select:text;user-select:text}img{-webkit-user-drag:none}';
(document.head||document.documentElement).appendChild(st);
function ed(t){if(t&&t.nodeType===3)t=t.parentNode;return !!(t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"]'))}
["copy","cut","dragstart","contextmenu"].forEach(function(n){document.addEventListener(n,function(e){if(ed(e.target)&&n!=="dragstart")return;e.preventDefault()},true)});
document.addEventListener("selectstart",function(e){if(!ed(e.target))e.preventDefault()},true);
document.addEventListener("keydown",function(e){var k=(e.key||"").toLowerCase(),c=e.ctrlKey||e.metaKey;
if(e.key==="F12"||(c&&e.shiftKey&&"ijc".indexOf(k)>-1&&k.length===1)||(c&&(k==="u"||k==="s"))){e.preventDefault();return false}
if(c&&(k==="c"||k==="x"||k==="a")&&!ed(e.target)){e.preventDefault()}},true);
})();
