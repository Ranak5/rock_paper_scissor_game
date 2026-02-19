let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
msg.style.color = "#0E3386";

let user = document.querySelector("#user-score");
let comp = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ['rock', 'paper', 'scissor'];
    const random_idx = Math.floor(Math.random() * 3);
    return options[random_idx]
}

const DrawGame = () => {
    console.log("Game Draw");
    msg.innerText = "Game Draw";
    msg.style.backgroundColor = "rgb(238, 255, 0)";
}

const ShowWinner = (userwin) => {
    if (userwin == true) {
        console.log("You Win");
        msg.innerText = "You Win";
        msg.style.backgroundColor = "rgb(0,255,0)";
        user.innerText = userScore;
    } else {
        console.log("You Lose");
        msg.innerText = "You Lose";
        msg.style.backgroundColor = "rgb(255,0,0)";
        comp.innerText = compScore;
    }
}
const playGame = (userChoice) => {
    console.log("User Choice : ", userChoice);
    // Generate Computer Choice
    const Comp_Choice = genCompChoice();
    console.log("Comp Choice : ", Comp_Choice);

    if (userChoice === Comp_Choice) {
        DrawGame();
    } else {
        let userwin = true;
        if (userChoice === "rock") {
            if (Comp_Choice === 'paper') {
                userwin = false;
                compScore += 1
            } else {
                userwin = true;
                userScore += 1
            }
        } else if (userChoice === "paper") {
            if (Comp_Choice === 'scissor') {
                userwin = false;
                compScore += 1
            } else {
                userwin = true;
                userScore += 1
            }
        } else {
            if (Comp_Choice === 'rock') {
                userwin = false;
                compScore += 1
            } else {
                userwin = true;
                userScore += 1
            }
        }
        ShowWinner(userwin);
    }
}

// Loop through each choice
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});