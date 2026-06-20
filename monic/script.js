const messages = [
    "I want to tell you that I really like you.",
    "Every conversation with you became one of my favorite moments of the day.",
    "You brought happiness into ordinary days without even realizing it.",
    "I know things may not feel as sparky as before.",
    "But I never wanted you to doubt how much I appreciated having you in my life.",
    "If you'd give me a chance to pursue you romantically, I will to cherish and support you in every way I can.",
    "I dont care if i get hurt in the process, because I really want you",

];

let current = 0;

function typeWriter(text,index=0){

    const target=document.getElementById("typewriter");

    if(index===0){
        target.innerHTML="";
    }

    if(index<text.length){
        target.innerHTML+=text.charAt(index);

        setTimeout(()=>{
            typeWriter(text,index+1);
        },45);
    }
}

function nextMessage(){

    current++;

    if(current<messages.length){

        typeWriter(messages[current]);

    }else{

        document.getElementById("nextBtn").style.display="none";
        document.getElementById("finalMessage").style.display="block";
    }
}

typeWriter(messages[0]);

function toggleMusic(){

    const music=document.getElementById("bgMusic");
    const btn=document.getElementById("musicBtn");

    if(music.paused){
        music.play();
        btn.innerHTML="⏸ Pause";
    }else{
        music.pause();
        btn.innerHTML="▶ Play";
    }
}