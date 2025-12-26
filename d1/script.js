window.addEventListener("scroll",()=>{
  document.querySelectorAll(".reveal").forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight - 100){
      el.classList.add("active");
    }
  });
});

function showMeal(){
  let meal=document.getElementById("mealPlan")||document.getElementById("meal");
  if(meal) meal.style.display="block";
  meal.scrollIntoView({behavior:"smooth"});
}
