let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const UserScorePara = document.querySelector("#user-score");
const CompScorePara = document.querySelector("#comp-score");




const drawGame =()=>{
    msg.innerText="OOPs Game is Draw.Play again";
    msg.style.backgroundColor="#081b31";
}





const showwinner =(userwin)=>{
    if (userwin){
       userScore++
       UserScorePara.innerText=userScore;
        msg.innerText="You Wins!";
        msg.style.backgroundColor="green";

    }else{
        compScore++
        CompScorePara.innerText=compScore;
        msg.innerText="You Loss!";
        msg.style.backgroundColor="red";
    }
}



const gencompchoice=() =>{
    let option =["paper","rock","scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return option[randIdx];
}




const playGame=(userchoice)=>{
    console.log("user choice=",userchoice) // paper / rock etc
    // computer choice
    const compchoice= gencompchoice();
    console.log("computer choice=",compchoice)



    if(userchoice===compchoice){  // draw game
        drawGame();
    }

    else{
        let userwin = true;
        if(userchoice==="rock"){
            // scissors, paper
           userwin = compchoice==="paper" ? false : true 
        }
        else if (userchoice=="paper"){
            // rock ,scissors
            userwin=compchoice==="scissors"?false:true
        }
        else {
            //rock,paper
            userwin=compchoice==="rock"?false:true
        }
        showwinner(userwin);
    }
   
}

choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userchoice =choice.getAttribute("id")
        // console.log("button was clicked",userchoice);
        playGame(userchoice);
    })
});
