let gameseq=[];
let userseq=[];
let colors=["red","green","yellow","purple"];


let p=document.querySelector('p');
let started=false;
let level=0;

document.addEventListener('keypress',function(){
    if(started==false){
        started=true;
        console.log('game is started')

        levelup();
    }
});
function startflash(btn){
    btn.classList.add('firstflash');
    setTimeout(function(){
       btn.classList.remove('firstflash');
    },250);
}
function userflash(btn){
    btn.classList.add('userflash');
    setTimeout(function(){
       btn.classList.remove('userflash');
    },250);
}

function levelup(){
    level++;
    p.innerText=`Level:${level}`;
    let rndidx=Math.floor(Math.random()*colors.length);
    let rndcolors=colors[rndidx];
    let randbtn=document.querySelector(`.${rndcolors}`);
    startflash(randbtn);
    gameseq.push(rndcolors);
    console.log(gameseq)
    userseq=[];
}

function btnpress() {
   console.log('button was pressed')
   let btn=this;
   userflash(btn);
   usercolor=btn.getAttribute('id');
   userseq.push(usercolor);
   console.log(usercolor);
   console.log(userseq);
   check_ans();
}

function check_ans(){
     let idx = userseq.length - 1;
    if(userseq[idx]==gameseq[idx]){
        
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000)
        }
    }else{
        p.innerHTML=`Gameover!Your score was <b> ${level}</b> <br>press any key to restart`;
        reset();
    }
 }

let allbtns=document.querySelectorAll('.box');
 for(let box of allbtns){
    box.addEventListener('click',btnpress);
    
 }

function reset(){
    userseq=[];
    gameseq=[];
    started=false;
    level=0;
    

 }


