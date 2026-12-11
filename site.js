(function(){
var c=window.ADMITTED||{},e=c.email;
if(!e||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return;
var els=document.querySelectorAll("[data-email]");
for(var i=0;i<els.length;i++){var a=document.createElement("a");a.href="mailto:"+e;a.textContent=e;els[i].textContent="";els[i].appendChild(a)}
})();
