let noOfBox = 200;
let main = document.querySelector(".main");

let btn = document.querySelector(".btn");

for (let i = 1; i <= noOfBox; i++) {
    let innerbox = document.createElement("div");
    innerbox.style.height = "30px";
    innerbox.style.width = "30px";
    innerbox.style.backgroundColor = "blue";
    innerbox.style.color = "white";
    main.append(innerbox);
    innerbox.id = i;
    innerbox.innerHTML = i;
}

let prevElem;

btn.addEventListener("click", () => {
    if (prevElem) {
        prevElem.classList.remove("selected");
    }

    let random = Math.floor(Math.random() * noOfBox) + 1;
    let selectedBox = document.getElementById(random);
    selectedBox.classList.add("selected");
    prevElem = selectedBox;
}) 
let play = document.querySelector(".play");

play.addEventListener("click", () => {
    for (let i = 1; i <= noOfBox; i++) {
        setTimeout(() => {
            let sel = document.getElementById(i);
            sel.style.backgroundColor = "yellow";
        }

            , 10 * i);
    }

    let random = Math.floor(Math.random() * noOfBox) + 1;
    let selectedBox = document.getElementById(random);
    selectedBox.classList.add("selected");
    prevElem = selectedBox;
})