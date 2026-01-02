let gameStartFlag = false;
let answer = [];
let startArray = [];
let firstBottle = null;

document.querySelector("#number").addEventListener("input", (e) => {
  document.querySelector("#display").textContent = e.target.value;
});

document.querySelector("#start-button").addEventListener("click", (e) => {
  if(gameStartFlag) {
    e.target.textContent = "Start";
    reset();
  } else {
    gameStartFlag = true;
    e.target.textContent = "Reset";
    createAnswer(document.querySelector("#number").value);
    setBottles();
  }
});

function reset() {
  document.querySelector(".game-input").innerHTML = "";
  document.querySelector(".answer").innerHTML = "";
  gameStartFlag = false;
  answer = [];
  startArray = [];
  document.querySelector(".hints").textContent = "";
}

function createAnswer(n) {
  for(let i = 0; i < n; i++) {
    answer.push(i + 1);
    startArray.push(i + 1);
  }
  answer = shuffleArray(answer);
  startArray = shuffleArray(startArray);
}

function setBottles() {
  let gameInput = document.querySelector(".game-input");
  let answers = document.querySelector(".answer");
  for(let i = 0; i < answer.length; i++) {
    gameInput.appendChild(newInputBottle(startArray[i]));
  }
  for(let i = 0; i < answer.length; i++) {
    answers.appendChild(newAnswerBottle());
  }
  check();
}

function newInputBottle(i) {
  let b = document.createElement("div");
  b.className = "input-bottle";
  b.id = "c" + i;
  addListener(b);
  return b;
}

function newAnswerBottle() {
  let b = document.createElement("div");
  b.className = "answer-bottle";
  return b;
}

function shuffleArray(array) {
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}

function addListener(b) {
  b.addEventListener("click", (e) => {
    if(!firstBottle) {
      firstBottle = b;
      b.classList.add("selected");
    } else {
      let t = b.id;
      b.id = firstBottle.id;
      firstBottle.id = t;
      firstBottle.classList.remove("selected");
      firstBottle = null;
      check();
    }
  });
}

function check() {
  let input = document.querySelector(".game-input").children;
  let c = 0;
  for(let i = 0; i < answer.length; i++) {
    if(input[i].id.substring(1) == answer[i])
    c++;
  }
  document.querySelector(".hints").textContent = `${c} correct!`;
}