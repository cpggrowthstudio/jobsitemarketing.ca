/* Shared across every page. Edit the three values, nothing else. */
(function(){
  var PHONE   = "";
  var EMAIL   = "";
  var KEYWORD = "CALLS";

  var d = PHONE.replace(/[^0-9+]/g,"");
  function drop(el){ if(el && el.parentNode) el.parentNode.removeChild(el); }

  if(d){
    document.querySelectorAll("[data-tel]").forEach(function(a){ a.href = "tel:"+d; });
    document.querySelectorAll("[data-sms]").forEach(function(a){ a.href = "sms:"+d+"?&body="+encodeURIComponent(KEYWORD); });
    document.querySelectorAll("[data-tel-text]").forEach(function(e){ e.textContent = PHONE; });
  } else {
    document.querySelectorAll("[data-tel],[data-sms]").forEach(drop);
    document.querySelectorAll("[data-tel-text]").forEach(function(e){ e.textContent = ""; });
  }

  if(EMAIL){
    document.querySelectorAll("[data-mail]").forEach(function(a){ a.href = "mailto:"+EMAIL; });
    document.querySelectorAll("[data-mail-text]").forEach(function(e){ e.textContent = EMAIL; });
  } else {
    document.querySelectorAll("[data-mail]").forEach(drop);
    document.querySelectorAll("[data-mail-text]").forEach(function(e){ e.textContent = ""; });
  }

  /* with no contact details, remove what is left empty rather than show a dead shell */
  if(!d && !EMAIL){
    document.querySelectorAll("[data-contact]").forEach(drop);
    document.querySelectorAll(".acts").forEach(function(a){ if(!a.querySelector("a")) drop(a); });
    var fin = document.querySelector(".final"); if(fin && !fin.querySelector("a")) drop(fin);
    var bar = document.querySelector(".bar");
    if(bar){ if(!bar.querySelector("a")) drop(bar); else bar.style.gridTemplateColumns = "1fr"; }
  }

  var yr = document.getElementById("yr");
  if(yr) yr.textContent = new Date().getFullYear();

  var top = document.querySelector(".top");
  if(top){
    var onScroll = function(){ top.classList.toggle("stuck", window.scrollY > 12); };
    onScroll(); addEventListener("scroll", onScroll, {passive:true});
  }
})();
