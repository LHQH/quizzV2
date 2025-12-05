let buttonStart = document.querySelector("#buttonStart")
let quest = document.querySelector("#quest")
let responses = document.querySelector("#responses")

let qOne = {
    quest: "quelle est la capitale de la France ?",
    responses: ["Marseille", "Paris", "Toulon", "Bordeaux"],
    good: "Paris"
}
let qTwo = {
    quest: "de quelle couleurs est composé le drapeau Japonais ? ",
    responses: ["Jaune et vert", "Bleu et Jaune", "Rouge et blanc", "blanc et noir"],
    good: "Rouge et blanc"
}
let qThree = {
    quest: "En quelle année s'est deroulée la Revolution Francaise ? ?",
    responses: ["1602", "1789", "1968", "-2 avant J.C.V.D"],
    good: "1789"
}
let qFour = {
    quest: "quel est le plus grand ocean du monde ?",
    responses: ["océan Atlantique", "ocean Indien", "océan Pacifique", "océan Artique"],
    good: "océan Pacifique"
}
let qFive = {
    quest: "qui a peint la Joconde ?",
    responses: ["Michel-Ange", "Raphaël", "Monet", "Leonard De Vinci"],
    good: "Leonard De Vinci"
}

// function quiz() {
//     let sentence = document.createElement("p")
//     let questArray = [qOne, qTwo, qThree, qFour, qFive]
//     let questNb = 0
//     let currentQuest = questArray[questNb]
//     sentence.textContent = currentQuest.quest
//     quest.appendChild(sentence)
//     let choiceOne = document.createElement("button")
//     let choiceTwo = document.createElement("button")
//     let choiceThree = document.createElement("button")
//     let choiceFour = document.createElement("button")
//     choiceOne.textContent = currentQuest.responses[0]
//     choiceTwo.textContent = currentQuest.responses[1]
//     choiceThree.textContent = currentQuest.responses[2]
//     choiceFour.textContent = currentQuest.responses[3]
//     responses.appendChild(choiceOne)
//     responses.appendChild(choiceTwo)
//     responses.appendChild(choiceThree)
//     responses.appendChild(choiceFour)
    
// }







// function begin() {
//     let sentence = document.createElement("p")
//     let questArray = [qOne, qTwo, qThree, qFour, qFive]
//     sentence.textContent = questArray[0].quest
//     quest.appendChild(sentence)
//     let choiceOne = document.createElement("button")
//     let choiceTwo = document.createElement("button")
//     let choiceThree = document.createElement("button")
//     let choiceFour = document.createElement("button")
//     choiceOne.textContent = questArray[0].responses[0]
//     choiceTwo.textContent = questArray[0].responses[1]
//     choiceThree.textContent = questArray[0].responses[2]
//     choiceFour.textContent = questArray[0].responses[3]
//     responses.appendChild(choiceOne)
//     responses.appendChild(choiceTwo)
//     responses.appendChild(choiceThree)
//     responses.appendChild(choiceFour)
    
    // responses.addEventListener("click", function () {
    //     if (responses.textContent == questArray[0].good) {
    //         alert("bonne reponse")

    //     } else {
    //         alert("mauvaise reponse")
    //     }
    // })
    
// }

// function checkResponse() {

// }
    














// function begin() {

//     let questArray = [qOne, qTwo, qThree, qFour, qFive]
//     let btnArray = []

//     for (let i = 0; i < questArray.length; i++) {

//         let sentence = document.createElement("p")
//         sentence.textContent = questArray[i].quest
//         display.appendChild(sentence)

//         for (let j = 0; j < questArray[i].responses.length; j++) {

//             let btn = document.createElement("button")
//             btn.textContent = questArray[i].responses[j]
//             display.appendChild(btn)
//             btnArray.push(btn)


//             btn.addEventListener("click", function () {
//                 if (btn.textContent == questArray[i].good) {
//                     alert("BONNE REPONSE")
                    
                    

//                 } else {
//                     alert("MAUVAIS REPONSE")
                    
//                 }
//                 sentence.remove()
//                 btnArray[0].remove()
//                 btnArray[0].remove()
//                 btnArray[0].remove()
    
//             })
//         }
//     }
// }
// start.addEventListener("click", function () {
//     start.remove()

// })





// NON MODIF
// function begin() {
//     let sentence = document.createElement("p")
//     let questArray = [qOne, qTwo, qThree, qFour, qFive]
//     sentence.textContent = qOne.quest
//     displayQuestion.appendChild(sentence)
//     let choiceOne = document.createElement("button")
//     let choiceTwo = document.createElement("button")
//     let choiceThree = document.createElement("button")
//     let choiceFour = document.createElement("button")
//     choiceOne.textContent = qOne.responses[0]
//     choiceTwo.textContent = qOne.responses[1]
//     choiceThree.textContent = qOne.responses[2]
//     choiceFour.textContent = qOne.responses[3]
//     userAnswers.appendChild(choiceOne)
//     userAnswers.appendChild(choiceTwo)
//     userAnswers.appendChild(choiceThree)
//     userAnswers.appendChild(choiceFour)

// }


