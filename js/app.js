
gsap.from('.hero h1',{y:100,opacity:0,duration:1});
gsap.from('.lead',{y:50,opacity:0,duration:1,delay:.3});
gsap.utils.toArray('.glass').forEach(card=>{
gsap.from(card,{
scrollTrigger:card,
y:80,
opacity:0,
duration:.8
});
});
