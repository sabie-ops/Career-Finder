const talentInput = document.getElementById("talents")
const hobbiesInput = document.getElementById("hobbies")
const button = document.getElementById("find-out")
const resultContainer = document.getElementById("results")

button.addEventListener("click", function(){
    let hobbiesValue = hobbiesInput.value
    let talentValue = talentInput.value

    let hobbiesArray = hobbiesValue
    .split(",")
    .map(item => item.trim().toLowerCase())

    let talentArray = talentValue
    .split(",")
    .map(item => item.trim().toLowerCase())

    let bestMatches = findprof(talentArray, hobbiesArray, professions);

    resultContainer.innerHTML=""

    if(bestMatches.length === 0){
        resultContainer.innerHTML="No matching profession found 😕"
    }else{
        bestMatches.forEach(match =>{
            const div = document.createElement("div")
            div.textContent = `${match.name} (Score: ${match.score})`
            resultContainer.appendChild(div)
        })
    }

    // Add a CSS class for styling
    div.classList.add("match-card");

    resultContainer.appendChild(div);
    

})
