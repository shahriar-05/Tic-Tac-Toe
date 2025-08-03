let boxes=document.querySelectorAll(".box");
let reset_buttons=document.querySelectorAll("#reset-btn");

let msg_container=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let count=0;

let turnO=true; //to identify whose turn it is now

const winning_patterns=[
[0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8]
];

boxes.forEach( (box)=>{

box.addEventListener("click",()=>{

if(turnO){ //player O
box.innerText="O";
box.style.color="blue";
turnO=false;
}
else{  //player X
    box.innerText="X";
    box.style.color="orange";
    turnO=true;
    
}
box.disabled=true;
checkwinner();
count++;
if(count==9){
    drawgame();
}
}
);

}
);

const checkwinner=()=>{
for(let pattern of winning_patterns){
    let pos1val=boxes[pattern[0]].innerText;
    let pos2val=boxes[pattern[1]].innerText;
    let pos3val=boxes[pattern[2]].innerText;

if(pos1val!="" && pos2val!="" && pos3val!=""){
    if(pos1val==pos2val && pos2val==pos3val){
        //console.log("winner found-","Player ",pos1val);
        showwinner(pos1val);

    }
}
}
};

const showwinner=(winner)=>{
    for(let b of boxes){
        b.disabled=true;    //disabling all buttons since game ended
    }
    msg.innerText=`Congratulations! Winner is ${winner}`;
    msg_container.classList.remove("hide");
};


const reset_game=()=>{
    msg_container.classList.add("hide");
    turnO=true;
    count=0;
    for(let b of boxes){
        b.disabled=false;   //enabling all buttons
        b.innerText="";     //reseting box content
    }
};

reset_buttons.forEach((button)=>{

button.addEventListener("click",reset_game);
}
);

function drawgame(){
        for(let b of boxes){
        b.disabled=true;    //disabling all buttons since game ended
    }
    msg.innerText=`Match Tied`;
    msg_container.classList.remove("hide");
}

