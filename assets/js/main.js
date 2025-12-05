let buttonStart = document.querySelector("#buttonStart")
let quest = document.querySelector("#quest")
let responses = document.querySelector("#responses")
let endQuiz = document.querySelector("#end")
let result = document.querySelector("#result")
let checkAnswers = document.querySelector("#checkAnswers")
let main_container = document.querySelector("#main -container")

let qOne = {
    quest: "Avec quel jeu, Hironobu Sakaguchi , dans un ultime effort , connut le succès ?",
    responses: ["Dragon quest", "Final fantasy", "Fire emblem", "Pokémon"],
    good: "Final fantasy"
}
let qTwo = {
    quest: "Dans metal gears solid 3, combien de fois le nom Hideo Kojima est-il credité? ",
    responses: ["24", "16", "27", "17"],
    good: "27"
}
let qThree = {
    quest: "Quel est le prénom du héro du jeu : Les chevaliers de Baphomet ?",
    responses: ["George", "Edouard", "Thomas", "James"],
    good: "George"
}
let qFour = {
    quest: "Quel etais le nom initial de Pac-Man au Japon ?",
    responses: ["Miam-man", "Poki-man", "Paku-man", "Puck-man"],
    good: "Puck-man"
}
let qFive = {
    quest: "En quelle année est sortie la playstation 1 en France ?",
    responses: ["1994", "1995", "1996", "1997"],
    good: "1995"
}


function quiz() {              // ---> FONCTION QUIZ
    buttonStart.remove()        // ---> EFFACE LE BOUTON DEMARRER DU QUIZ GRACE A .REMOVE
    let score = 0               // --->POUR ENREGISTRER LE NB DE BONNES REPONSE
    let sentence = document.createElement("p")  // ---> DECLARE SENTENCE + CREATION DANS LE HTML D'UN "P"
    let questArray = [qOne, qTwo, qThree, qFour, qFive]     // ---> DECLARE QUESTARRAY, UN TABLEAU OU TOUTES LES QUESTION SONT PRESENTE
    questArray.sort(function () {       // ---> .SORT = TRIER ---> MAIS AVEC FCT MATH.RANDOM QUI CHANGE 
        return Math.random() - 0.5;       // L'ORDRE DES ELEMENTS DU TABLEAU QUESTARRAY
    })
    let questNb = 0     // --->DECLARE QUESTNB POUR CREER L'INDEX DANS LE TABLEAU QUESTARRAY
    let currentQuest = questArray[questNb] // --->DECLARE CURRENTQUEST = INDEX DE QUESTARRAY // ---> ++ SERA UTILISER POUR INCREMENT INDEX ET MONTRER LA QUESTION SUIVANTE
    sentence.textContent = currentQuest.quest // --->LE TEXTE DE "SENTENCE" DEVIENT LA QUESTION CHOISI PAR L'INDEX
    quest.appendChild(sentence)     // --->DANS LA DIV QUEST DE LA PAGE HTML APPARAITRA SENTENCE (QUESTION ACTUELLE)


    for (let i = 0; i < currentQuest.responses.length; i++) { // --->BOUCLE FOR POUR CREER TOUT LES BOUTONS DE REPONSE (PREND TOUTES LES REPONSE DE LA CURRENTQUESTION)
        let btn = document.createElement("button")      // DECLARE BTN ET CREER BOUTONS POUR REPONSE
        btn.textContent = currentQuest.responses[i]     //LE TEXTE DES BTN SERONT LES REPONSE DE LA CURRENTQUESTION GRACE AU [I]
        responses.appendChild(btn)                  //AFFICHE DANS LA DIV RESPONSES HTML LES BOUTONS

        btn.addEventListener("click", function () {     // --->FCT QUI AJOUTE DES ECOUTEURS CLICK SUR TOUS LES BOUTON
            let allButtons = responses.querySelectorAll("button"); // --->DECLARE ALLBUTTONS POUR PRENDRE TOUT LES BOUTONS EN COMPTE
            for (let j = 0; j < allButtons.length; j++) {  // ---> BOUCLE FOR QUI LIT TOUT LES BOUTONS
                allButtons[j].disabled = true;  // ---> TOUT LES BOUTONS DEVIENNENT NON-CLIQUABLE APRES UN PREMIER CLICK
            }

            if (btn.textContent == currentQuest.good) { // --->CONDITION POUR CHECK BONNE REPONSE
                let goodAnswer = document.createElement("p") // --->DECLARE GOODANSWER ET CREER "P"
                goodAnswer.textContent = "bonne reponse"    // --->TEXTE SI BONNE REPONSE CLIQUER
                checkAnswers.appendChild(goodAnswer)    // --->AFFICHAGE DANS LA DIV HTML DE BONNE REPONSE
                score++                                 // ---> ENREGISTRE UNE BONNE REPONSE POUR LE TOTAL
                setTimeout(reset, 2000)         // --->CREER UN TIMER DE (2000MS) POUR LANCER LA FCT RESET QUI EFFACE 
                                                        //L'ECRAN POUR AFFICHER LA PROCHAINE QUESTION OU FIN DE QUIZZ
            } else {
                let wrongAnswer = document.createElement("p")   // --->CREER "P" SI MAUVAISE REPONSE
                wrongAnswer.textContent = "mauvaise reponse"        // --->TEXTE DE WRONGANSWER DEVIENS "MAUVAISE REPONSE"
                checkAnswers.appendChild(wrongAnswer)       // --->AFFICHE DANS LA DIV HTML CHECKANSWER "MAUVAISE REPONSE"
                let correction = document.createElement("p") // --->DECLARE CORRECTION CREATION D'UN "P"
                correction.textContent = "la bonne reponse est : " + "" + currentQuest.good // --->LE TEXTE DE CORRECTION DEVIENS LA BONNE REPONSE
                checkAnswers.appendChild(correction)    // --->AFFICHE DANS LA DIV HTML CHECKANSWER LA BONNE REPONSE VOULU
                setTimeout(reset, 2000)      // --->CREER UN TIMER DE (2000MS) POUR LANCER LA FCT RESET QUI EFFACE 
                                                //L'ECRAN POUR AFFICHER LA PROCHAINE QUESTION OU FIN DE QUIZZ
            
            }
        })

        function reset() {        // --->FCT RESET RAPPELER DANS LE SETTIMEOUT (VIDER L'ECRAN POUR LA PROCHAINE QUESTION OU FIN DU QUIZZ)
            sentence.textContent = "" // ---> VIDE LES CHAMPS DES DIV HTML 
            responses.textContent = "" // POUR POUVOIR AFFICHER LA NOUVELLE QUESTION + REPONSES
            checkAnswers.textContent = "" // OU LA FIN DU QUIZ
            questNb++       // --->INCREMENTE DE 1 L'INDEX DU TABLEAU DES QUESTIONS

            if (questNb < questArray.length) {          // ---> CONDITION QUI LANCE LA PROCHAINE QUESTION APRES INCREMENT 
                currentQuest = questArray[questNb];        // DE L'INDEX DES QUESTIONS
                sentence.textContent = currentQuest.quest;
                quest.appendChild(sentence);

                for (let i = 0; i < currentQuest.responses.length; i++) {
                    let btn = document.createElement("button")
                    btn.textContent = currentQuest.responses[i]
                    responses.appendChild(btn)

                    btn.addEventListener("click", function () {
                        let allButtons = responses.querySelectorAll("button");
                        for (let j = 0; j < allButtons.length; j++) {
                            allButtons[j].disabled = true;
                        }

                        if (btn.textContent == currentQuest.good) {
                            let goodAnswer = document.createElement("p")
                            goodAnswer.textContent = "bonne reponse"
                            checkAnswers.appendChild(goodAnswer)
                            score++
                            setTimeout(reset, 2000)

                        } else {
                            let wrongAsnwer = document.createElement("p")
                            wrongAsnwer.textContent = "mauvaise reponse"
                            checkAnswers.appendChild(wrongAsnwer)
                            let correction = document.createElement("p")
                            correction.textContent = "la bonne reponse est : " + "" + currentQuest.good
                            checkAnswers.appendChild(correction)
                            setTimeout(reset, 2000)
                        }
                    })

                }
            } else {                    // --->CONDITION QUI AMENE A L'ECRAN DE FIN DE QUIZ SI L'INDEX EST SUPERIEUR
                let end = document.createElement("p")       // AU NOMBRE DE QUESTION DANS QUESTARRAY
                end.textContent = "FIN DU QUIZ "
                endQuiz.appendChild(end)
                let restart = document.createElement("button")
                restart.textContent = "RECOMMENCER"
                result.textContent = + score + " bonne(s) réponse(s)"
                result.appendChild(restart)
                restart.addEventListener("click", function () {
                    quiz()
                    end.textContent = ""
                    result.textContent = ""
                    restart.textContent = ""
                })

            }

        }

    }
}


