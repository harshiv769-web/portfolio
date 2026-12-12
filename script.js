let color = "purple";
const pi = 3.14;


color = "azure"
pi = 3;

function greetUser() {
    console.log("Hello, hacker!");
}

greetUser();


let answer = "yes";

if (answer === "yes") {
    console.log("Let's build!");
} else {
    console.log("Maybe later");

}

for (let i = 0; i < 5; i++) {
    console.log(i);
}

let lives = 3;
while (lives > 0) {
    console.log("You have " + lives + " lives left.");
    lives--;
}

let n = 0;
do {
    console.log(n);
    n++;
} while (n < 3);

document.getElementById("message").innerHTML = "Changed!";

const title = document.getElementById("message");
title.style.color = "red";
title.style.fontSize = "40px";
title.style.backgroundColor = "yellow";


function sayHi() {
    document.getElementById("greeting").innerHTML = "Hi there!";
}
