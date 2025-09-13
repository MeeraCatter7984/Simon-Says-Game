let gameseq=[];
let userseq=[];

let btns=["red", "yellow" ,"green",  "blue"];

//1. Start Game
let start=false;
let level=0;
let h2= document.querySelector("h2");
document.addEventListener("keypress", function(){
    if(start==false){
        console.log("game started");
        start=true;
        levelup();
    }
    
});

//2. Flash btns and Levelup

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },300);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },300);
}

function levelup(){
    userseq=[];
    level++;
    h2.innerText=` Level ${level}`;

    //random index of array btns to flash a random color box.
    let ranidx = Math.floor(Math.random()*4);
    let rancolor=btns[ranidx];
    let ranbtn= document.querySelector(`.${rancolor}`);
    // console.log(ranidx+1);
    // console.log(rancolor);
    // console.log(ranbtn);

    gameseq.push(rancolor);
    console.log(gameseq);
    gameFlash(ranbtn);
}

//matching sequence
function checkAns(idx){
    if(userseq[idx] === gameseq[idx]){
        //case:1 we are in middle, we move to the subsequent levels to check till last level.
        if(userseq.length == gameseq.length){
            setTimeout(levelup, 1300);
        }
        //case:2 we are at last level to check, if matched we will move to the next level, where a new color is generated.
    }else{
        h2.innerHTML= `Game Over! <br> Your score was <b>${level}</b>. <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor="#c24040";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="rgb(155, 224, 247)";
        }, 200)
        reset();
    }
}

//3. Event Listeners 
function btnPress(){
   let btn =this;
   userFlash(btn);

   usercolor= btn.getAttribute("id");
   userseq.push(usercolor);
   console.log(userseq);

   checkAns(userseq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    start=false;
    gameseq=[];
    userseq=[];
    level=0;
}