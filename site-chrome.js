/* Booking dialog + mobile menu for the standalone pages. Any element with data-book opens the dialog. */
(function(){
  if(window.__ppChrome)return;window.__ppChrome=1;
  var WHATSAPP="201043610816",EMAIL="professionalplus.consulting@gmail.com";
  var SLOTS=["10:00 ص","11:00 ص","12:00 م","02:00 م","03:00 م","04:00 م"];
  var TOPICS=["دراسة جدوى اقتصادية متكاملة","دراسة جدوى مبدئية","دراسة جدوى مالية","دراسة جدوى فنية","دراسة جدوى تسويقية","خطة عمل","تقرير سوق","البيع على الخريطة","الخطة الاستراتيجية","خطة دخول السوق","تحليل البيئة التنافسية","الأعلى والأفضل استخدامًا للأرض (HBU)","خطة السيولة","أخرى"];
  var bg=null,opener=null,slot="";
  function el(tag,attrs,kids){var e=document.createElement(tag);for(var k in attrs||{}){if(k==="text")e.textContent=attrs[k];else e.setAttribute(k,attrs[k]);}(kids||[]).forEach(function(c){e.appendChild(c)});return e}
  function field(label,input){var l=el("label",{"class":"pp-field"});l.appendChild(document.createTextNode(label));l.appendChild(input);return l}
  function close(){if(!bg)return;bg.remove();bg=null;document.body.style.overflow="";if(opener&&opener.focus)opener.focus()}
  function open(from){
    if(bg)return;opener=from;slot="";
    var name=el("input",{autocomplete:"name",maxlength:"80"}),phone=el("input",{inputmode:"tel",autocomplete:"tel",dir:"ltr",maxlength:"20"});
    var topic=el("select",{},[el("option",{value:"",text:"اختر"})].concat(TOPICS.map(function(t){return el("option",{text:t})})));
    var today=new Date(Date.now()-6e4*new Date().getTimezoneOffset()).toISOString().slice(0,10);
    var date=el("input",{type:"date",min:today}),msg=el("textarea",{rows:"2",maxlength:"1000"});
    var slots=el("div",{"class":"pp-slots",role:"group","aria-label":"الوقت المفضل"},SLOTS.map(function(s){
      var b=el("button",{type:"button","class":"pp-slot","aria-pressed":"false",text:s});
      b.addEventListener("click",function(){slot=s;[].forEach.call(slots.children,function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on?"true":"false")})});
      return b}));
    var hint=el("p",{"class":"pp-note",text:"اكتب الاسم ورقم الهاتف لتفعيل زرّي الإرسال (التاريخ والوقت اختياريان)."});
    var wa=el("button",{type:"button","class":"pp-btn",text:"إرسال عبر واتساب"}),mail=el("button",{type:"button","class":"pp-btn pp-btn-line",text:"إرسال عبر البريد"});
    function ok(){return name.value.trim().length>1&&phone.value.trim().length>6}
    function sync(){var v=ok();wa.disabled=mail.disabled=!v;hint.hidden=v}
    function text(){var when=date.value||slot?(date.value||"")+(date.value&&slot?" - ":"")+(slot||""):"-";
      return "طلب حجز استشارة\nالاسم: "+name.value+"\nالهاتف: "+phone.value+"\nالموضوع: "+(topic.value||"-")+"\nالموعد المفضل: "+when+"\n"+(msg.value?"\nملاحظات: "+msg.value:"")}
    name.addEventListener("input",sync);phone.addEventListener("input",sync);
    wa.addEventListener("click",function(){var u="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(text());var w=window.open(u,"_blank");if(w)w.opener=null;else window.location.href=u;done()});
    mail.addEventListener("click",function(){window.location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("طلب حجز استشارة")+"&body="+encodeURIComponent(text());done()});
    var x=el("button",{type:"button","class":"pp-close","aria-label":"إغلاق",text:"×"});x.addEventListener("click",close);
    var box=el("div",{"class":"pp-modal",role:"dialog","aria-modal":"true","aria-labelledby":"pp-booking-title"},[
      x,el("h3",{id:"pp-booking-title",text:"حجز استشارة"}),field("الاسم",name),field("رقم الهاتف",phone),field("موضوع الاستشارة",topic),field("التاريخ",date),slots,field("ملاحظات (اختياري)",msg),
      el("p",{"class":"pp-note",text:"الموعد مبدئي ويتم تأكيده معك."}),hint,el("div",{"class":"pp-actions"},[wa,mail])]);
    function done(){box.textContent="";var b=el("button",{type:"button","class":"pp-btn",text:"تم"});b.addEventListener("click",close);
      box.appendChild(el("h3",{id:"pp-booking-title",text:"تم تجهيز طلبك"}));box.appendChild(el("p",{text:"أكمل الإرسال من التطبيق الذي فُتح لك."}));box.appendChild(b)}
    bg=el("div",{"class":"pp-modal-bg"},[box]);
    bg.addEventListener("click",function(e){if(e.target===bg)close()});
    document.body.appendChild(bg);document.body.style.overflow="hidden";sync();name.focus();
  }
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&bg)close()});
  document.addEventListener("click",function(e){
    var t=e.target&&e.target.closest?e.target.closest("[data-book]"):null;
    if(t){e.preventDefault();open(t);return}
    var m=e.target&&e.target.closest?e.target.closest(".pp-menu"):null,links=document.getElementById("pp-links");
    if(m&&links){var o=links.classList.toggle("open");m.setAttribute("aria-expanded",o?"true":"false")}
    else if(links&&e.target.closest&&e.target.closest("#pp-links"))links.classList.remove("open");
  });
})();
