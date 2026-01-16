function findprof(talents, hobbies, professions){
    let results = []

    for(let i=0; i < professions.length; i++){
        let profession = professions[i]
        let score = 0

        for(let h = 0; h < hobbies.length; h++){
            if(profession.hobbies.includes(hobbies[h])){
                score += 1
            }
        }

        for(let t = 0; t < talents.length; t++){
            if(profession.talents.includes(talents[t])){
                score +=2
            }
        }

        results.push({
        name: profession.name,
        score: score
    })
    }

    const maxScore = Math.max(...results.map(result => result.score));

    let bestMatches = []

    for(let j = 0; j < results.length; j++){
        let result = results[j]
        if(result.score === maxScore && result.score > 0){
            bestMatches.push(result)
        }
    }

    return bestMatches
}