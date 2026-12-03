// Rotating role text
const roles=["Frontend Developer","Web Developer","AI & ML Enthusiast","UI/UX Enthusiast"];
const typing=document.getElementById("typing");
let role=0,pos=0,erase=false;
function typeRole(){const word=roles[role];typing.textContent=word.slice(0,pos);if(!erase&&pos<word.length){pos++;setTimeout(typeRole,85)}else if(!erase){erase=true;setTimeout(typeRole,1300)}else if(pos>0){pos--;setTimeout(typeRole,40)}else{erase=false;role=(role+1)%roles.length;setTimeout(typeRole,220)}}
typeRole();

// Mobile navigation
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open))});
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));

// Reveal content as it enters the viewport
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

// Highlight the current section in the navigation
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")===("#"+entry.target.id)))}),{rootMargin:"-35% 0px -55% 0px"});
document.querySelectorAll("main section[id]").forEach(section=>sectionObserver.observe(section));

// Footer year
document.getElementById("year").textContent=new Date().getFullYear();