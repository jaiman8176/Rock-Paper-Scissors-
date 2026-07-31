let yourscore=0;
let comscore=0;

let choices = document.querySelectorAll('.choice');
const result = document.querySelector("h3");
const myscore = document.querySelector("#human-score")
const compscore = document.querySelector("#computer-score")
const draw =() =>{
    console.log("draw")
    result.innerHTML = "draw";
     result.style.backgroundColor="grey";
}
const showwinner =(userwin) =>{
    if(userwin){
        console.log("won");
        result.innerHTML = "you won the game";
        result.style.backgroundColor="green";
        myscore.innerHTML = ++yourscore;
    }
    else{
        console.log("lost");
        result.innerHTML = "you lost the game";
         result.style.backgroundColor="red";
        compscore.innerHTML = ++comscore;
    }
}

const getcompchoice = () => {
    const options = ["rock","paper","scissors"];
    const randmidx = Math.floor(Math.random () * 3);
    return options[randmidx];
}
const playgame = (userchoice) => {
    const compchoice= getcompchoice();
    if (userchoice === compchoice){
        draw();
    }else{
        let userwin =true;
        if(userchoice === "rock"){
            userwin = compchoice === "paper" ? false :true;
        }
        else if(userchoice === "paper"){
            userwin = compchoice === "scissors" ? false:true;
        }
        else {
            userwin = compchoice === "rock"? false:true;
        }
        showwinner(userwin);
    }
    
}
choices.forEach(choice => choice.addEventListener('click', () =>
{
    const userchoice= choice.getAttribute('id');
    playgame(userchoice);
}));

