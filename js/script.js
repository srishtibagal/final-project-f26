import { AFS } from 'https://unpkg.com/advanced-filter-system@latest/dist/afs.modern.js';

const grid = document.getElementById("mob-grid");

//hidden content toggle
const btn   = document.querySelector("#toggleBtn");
const panel = document.querySelector("#togglePanel");

btn.addEventListener("click", () => {
  panel.classList.toggle("hidden");   // .hidden { display:none } in CSS
  btn.textContent = panel.classList.contains("hidden")
    ? "Show filters" : "Hide filters";
});

function renderMobs(list) {
    grid.innerHTML = ""; //empty grid

    list.forEach(function (mob) {   
        const card = document.createElement("flip-card"); //make each card

        card.classList.add("dim-" + mob.dimension.replaceAll(", ", "")); //combine dimensions, make css class to assign bg combos gradients
        card.classList.add("bh-" + mob.behavior); //make a css class for behaviors (borders)

        const factList = mob.facts.split("\n"); //split the mob facts thing by \n
        let factsHtml = "<ul class='facts'>"; //establishing empty factsHtml list
        factList.forEach(function (fact) { //loops through each (split) fact in the array
            factsHtml += "<li>" + fact.replace("• ", "") + "</li>"; //appends the <li>s for each fact
        });
        factsHtml += "</ul>";

        //giving behavior and name data names to filter them
        card.dataset.title = mob.name;
        card.dataset.categories = "behavior:" + mob.behavior;

        card.innerHTML =
            '<section slot="front" class="front">' +
                '<img src="' + mob.image + '" alt="Model of ' + mob.name + '">' +
                '<h2>' + mob.name + '</h2>' +
            '</section>' +
            '<section slot="back" class="back">' +
                '<div class=numbers>'+
                    '<h3 class="hp">HP: ' + mob.HP + '</h3>' +
                    '<h3 class="xp">XP: ' + mob.XP + '</h3>' +
                '</div>'+
                '<div class="back-body">' + 
                    '<h4>Drops</h4>' +
                    '<p class="drops">' + mob.items + '</p>' +
                    '<h4>Facts</h4>' +
                    factsHtml + //I made the html format with the factlist and factsHtml
                '</div>' +
            '</section>';

        card.addEventListener("click", function () { //added a click eventlistener bcs they use a button
            card.flip(); //from auroratide
        });

        card.tabIndex = 0;

        card.addEventListener("keydown", function (event) { //keyboard Enter flips card
            if (event.key === "Enter") {
                card.flip();
            }
        });
        

        grid.appendChild(card); //add card to page
  });
}

renderMobs(mobs); //show all cards

const afs = new AFS({
    containerSelector: '#mob-grid',
    itemSelector: 'flip-card',
    filterButtonSelector: '.btn-filter',
    searchInputSelector: '.filter-search',
    counterSelector: '.filter-counter',
    searchKeys: ['title'],

    filterCategoryMode: 'mixed',
    filterTypeLogic: {
        behavior: { mode: 'OR', multi: true },
    },

    pagination: { enabled: false },
    animation: { type: 'fade', duration: 300 },
});