const buttons = document.querySelectorAll(".filter-button");
const cards = document.querySelectorAll(".project-card");

function filterProjects(){
    const filter = this.dataset.filter;

    //remove highlight from all buttons
    for(let i=0;i<buttons.length;i++){
        buttons[i].classList.remove("active");
    }

    // add selected button 
    this.classList.add("active")

    for(let i=0;i<cards.length;i++){
        if(filter === "all" || cards[i].dataset.category === filter){
            cards[i].style.display = "";
        }else{
            cards[i].style.display = "none";
        }
    }
}

//add click events to buttons
for(let i=0;i<buttons.length;i++){
    buttons[i].addEventListener("click",filterProjects)
}