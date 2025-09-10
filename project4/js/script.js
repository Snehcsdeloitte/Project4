// Sample Data
const courses = [
  { title: "Web Development", duration: "3 months", image: "web.png" },
  { title: "Data Science", duration: "6 months", image: "data_sci.png" },
  { title: "AI Basics", duration: "2 months", image: "ai.png" },
  { title: "Digital Marketing", duration: "4 months", image: "digi.jpg" }
];

const testimonials = [
  { name: "Chandrarekha", text: "Great learning experience!" },
  { name: "Sneha", text: "Loved the instructors and content!" },
  { name: "Deepa", text: "Very practical and helpful." },
  { name: "Lakshana", text: "Great learning platform!" }
];

// Render Courses (Top 3)
const topCoursesDiv = document.getElementById("top-courses");
if (topCoursesDiv) {
  courses.slice(0,4).forEach(c => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <img src="${c.image}" alt="${c.title}">
      <h3>${c.title}</h3>
      <p>${c.duration}</p>
      <button>Enroll</button>
    `;
    topCoursesDiv.appendChild(div);
  });
}

// Render Testimonials
const homeTestimonialsDiv = document.getElementById("home-testimonials");
if (homeTestimonialsDiv) {
  testimonials.forEach(t => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <p>"${t.text}"</p>
      <h4>- ${t.name}</h4>
    `;
    homeTestimonialsDiv.appendChild(div);
  });
}

// Newsletter Validation
const newsletterForm = document.getElementById("newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("newsletter-email").value.trim();
    const msg = document.getElementById("newsletter-message");
    if (!email) {
      msg.textContent = "Please enter email";
      msg.style.color = "red";
      return;
    }
    msg.textContent = "Subscribed successfully!";
    msg.style.color = "green";
    newsletterForm.reset();
  });
}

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
 
// Contact form
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Message sent successfully!");
  });
}
