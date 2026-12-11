(function(){
var FORM_URL="https://formspree.io/f/YOUR_FORM_ID";
var f=document.getElementById("nform"),m=document.getElementById("nmsg"),e=document.getElementById("nemail");
if(!f)return;
f.addEventListener("submit",function(ev){
 ev.preventDefault();
 var v=e.value.trim();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){m.textContent="Please enter a valid email address.";e.focus();return}
 if(FORM_URL.indexOf("YOUR_FORM_ID")>-1){m.textContent="Sign-up is not connected yet.";return}
 m.textContent="Sending...";
 var d=new FormData();d.append("email",v);
 fetch(FORM_URL,{method:"POST",body:d,headers:{Accept:"application/json"}}).then(function(r){
  if(r.ok){m.textContent="Thanks, you are on the list.";f.reset()}else{m.textContent="Something went wrong. Please try again."}
 }).catch(function(){m.textContent="Something went wrong. Please try again."});
});
})();
