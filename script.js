//dom elements
const minusButton = document.querySelector("#decrement");
const plusButton = document.querySelector("#increment");
const countSpan = document.querySelector("#count");
const messageSpan = document.querySelector("#message");
const bonus = document.querySelector("#bonus");

let count = 0;

const messages = [
  "You're clicking like a pro!",
  "🔥 You're click is fire 🔥!",
  "Don't stop clicking!",
  "couple more clicks!",
  "Keep up the good work!",
  "yeah",
  "& again",
  "give it one more click!",
  "You're on a roll!",
  "It makes sense to click more",
  "🔥 Still fire 🔥",
];

//function to update the count
function updateCount() {
  countSpan.textContent = count;
}

//event listeners for buttons
minusButton.addEventListener("click", () => {
  if (count > 0) {
    count--;
    updateCount();
  }
});

plusButton.addEventListener("click", () => {
  if (count < 3) {
    document.getElementById("message").innerHTML =
      "This is just the beginning...";
  }
  const randomIndex = Math.floor(Math.random() * messages.length);
  messageSpan.textContent = messages[randomIndex];
  count++;
  updateCount();
});

bonus.addEventListener("click", () => {
  if (count < 2) {
    document.getElementById("message").innerHTML =
      "Nice try....straight for the bonus huh?<br>You need to click the plus button first!";
    bonus.style.display = "block";
  } else {
    const randomIndex = Math.floor(Math.random() * messages.length);
    messageSpan.textContent = messages[randomIndex];
    count += 5;
    updateCount();
  }
});

reset.addEventListener("click", () => {
  count = 0;
  updateCount();
  messageSpan.textContent = "";
});

//initial count display
updateCount();

document.getElementById("year").textContent = new Date().getFullYear();
