const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const startBtn = document.getElementById("startBtn");
const timerContainer = document.getElementById("timerContainer");
const empty = document.getElementById("empty");

let timers = [];

startBtn.addEventListener("click", createTimer);

function createTimer(){

    const h = parseInt(hours.value) || 0;
    const m = parseInt(minutes.value) || 0;
    const s = parseInt(seconds.value) || 0;

    const total = h*3600 + m*60 + s;

    if(total<=0){
        alert("Please enter valid time.");
        return;
    }

    empty.style.display="none";

    const timerDiv=document.createElement("div");
    timerDiv.className="timer";

    const label=document.createElement("div");
    label.innerHTML="<strong>Time Left :</strong>";

    const time=document.createElement("div");
    time.className="time";

    const stop=document.createElement("button");
    stop.className="stopBtn";
    stop.innerText="Stop Timer";

    timerDiv.append(label,time,stop);

    timerContainer.append(timerDiv);

    let remaining=total;

    updateTime();

    const interval=setInterval(()=>{

        remaining--;

        updateTime();

        if(remaining<=0){

            clearInterval(interval);

            timerFinished();

        }

    },1000);

    stop.addEventListener("click",()=>{

        clearInterval(interval);

        timerDiv.remove();

        checkEmpty();

    });

    function updateTime(){

        let hh=Math.floor(remaining/3600);
        let mm=Math.floor((remaining%3600)/60);
        let ss=remaining%60;

        time.innerText=
        `${String(hh).padStart(2,"0")} :
        ${String(mm).padStart(2,"0")} :
        ${String(ss).padStart(2,"0")}`;

    }

    function timerFinished(){

        timerDiv.classList.add("finished");

        label.innerHTML="<strong>Timer Is Up!</strong>";

        time.innerText="00 : 00 : 00";

        playBeep();

    }

}

function checkEmpty(){

    if(timerContainer.children.length===1){

        empty.style.display="block";

    }

}

function playBeep(){

    const context=new(window.AudioContext||window.webkitAudioContext)();

    const oscillator=context.createOscillator();

    oscillator.type="sine";

    oscillator.frequency.value=700;

    oscillator.connect(context.destination);

    oscillator.start();

    oscillator.stop(context.currentTime+1);

}