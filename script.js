function getcomputerchoice() {
    const number = Math.floor(Math.random() * 3);
    if (number === 0) {
 return "rock"
    }
    else if (number === 1) {
        return "paper"
    }
    else {
    return "scissors"
    }


}

function getuserschoice() {
    let userchoice = prompt("Enter Your Choice: Rock, Paper , Scissors");
    return userchoice.toLowerCase();

}


function playRound(humanChoice, computerChoice) {

    const results= document.querySelector(".results");
    results.setAttribute("style", "font-size:30px; font-weight:bold;")
    
    if (humanChoice === "rock" && computerChoice === "rock" ||
        humanChoice === "paper" && computerChoice === "paper" ||
        humanChoice === "scissors" && computerChoice === "scissors") {
     results.textContent="Tie";
    }
    else if (humanChoice === "rock" && computerChoice === "scissors") {
      results.textContent="You Won, Rock Beats Scissors"
      humanscore++;
  
    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
results.textContent="You won, Scissors beats Paper"
 humanscore++;

    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
results.textContent="You won, Paper beats Rock";
  humanscore++;
   
    }
    else {
 results.textContent="Computer Won";
 computerscore++;

    }
    const score= document.querySelector(".score");
score.textContent=`Your score is ${humanscore} and computer score is ${computerscore}`;
score.setAttribute("style","font-size:30px; font-weight:bold;")
if (humanscore===5 ){
    results.textContent="You Won the Game" 
    rockbtn.disabled = true;
    paperbtn.disabled = true;
    scissorsbtn.disabled = true;
    const text= document.querySelector(".text");
text.textContent="Refresh to restart"
text.setAttribute("style", "font-size:20px; font-weight:bold;")
      
}
else if (computerscore===5){
    results.textContent="Computer Won the Game ";
    rockbtn.disabled = true;
    paperbtn.disabled = true;
    scissorsbtn.disabled = true;
    const text= document.querySelector(".text");
text.textContent="Refresh to restart"
text.setAttribute("style", "font-size:20px; font-weight:bold;")
}


}
let humanscore = 0;
let computerscore = 0;

const rockbtn= document.querySelector("#rock");
const paperbtn= document.querySelector("#paper");
const scissorsbtn=document.querySelector("#scissors");
rockbtn.addEventListener("click", ()=>playRound("rock", getcomputerchoice()));
paperbtn.addEventListener("click",()=> playRound("paper", getcomputerchoice()));
scissorsbtn.addEventListener("click",()=> playRound("scissors", getcomputerchoice()));







