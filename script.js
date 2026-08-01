const terminal = document.getElementById("terminal");
const openBtn = document.getElementById("openBtn");

const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");

const acceptBtn = document.getElementById("acceptBtn");
const screen3 = document.getElementById("screen3");

terminal.innerHTML = `
> Establishing secure connection...<br>
> Connecting to Earth-616...<br>
> Receiving incoming transmission...
`;

openBtn.addEventListener("click", function(){

    screen1.classList.add("hidden");

    screen2.classList.remove("hidden");

});

acceptBtn.addEventListener("click", function(){

    screen2.classList.add("hidden");

    screen3.classList.remove("hidden");

});

const screen5 = document.getElementById("screen5");
const screen6 = document.getElementById("screen6");

yesBtn.addEventListener("click", function(){

    screen3.classList.add("hidden");

    screen5.classList.remove("hidden");

    setTimeout(function(){

        screen5.classList.add("hidden");

        screen6.classList.remove("hidden");

    },2500);

});