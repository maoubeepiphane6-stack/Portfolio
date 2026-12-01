(function(){
  var root=document.documentElement;
  try{var t=localStorage.getItem("theme");if(t)root.setAttribute("data-theme",t);}catch(e){}
  document.getElementById("theme").addEventListener("click",function(){
    var dark=root.getAttribute("data-theme")==="dark"||(!root.getAttribute("data-theme")&&window.matchMedia("(prefers-color-scheme: dark)").matches);
    var next=dark?"light":"dark";
    root.setAttribute("data-theme",next);
    try{localStorage.setItem("theme",next);}catch(e){}
  });
  var menu=document.getElementById("menu");
  document.getElementById("burger").addEventListener("click",function(){menu.classList.toggle("open");});
  menu.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){menu.classList.remove("open");});});
  document.getElementById("year").textContent=new Date().getFullYear();
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      en.target.classList.add("in");
      en.target.querySelectorAll(".fill").forEach(function(f){f.style.width=f.dataset.w+"%";});
      io.unobserve(en.target);
    });
  },{threshold:.15});
  document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
  var links=document.querySelectorAll("nav a");
  var so=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){links.forEach(function(l){l.classList.toggle("active",l.getAttribute("href")==="#"+en.target.id);});}
    });
  },{rootMargin:"-40% 0px -55% 0px"});
  document.querySelectorAll("section[id]").forEach(function(s){so.observe(s);});
})();
