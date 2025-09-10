console.log("testimonal is connected")
document,addEventListener("DOMContentLoaded",()=>{
    const cards=
    document.querySelectorAll(".testimonial-card");
    cards.forEach((card,i)=>{
        setTimeout(()=>{
            card.style.opacity='1';
            card.style.transform='translate(0)';
        },i*300);
    }) ;  
 
});
 