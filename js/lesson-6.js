/* === ЗАВДАННЯ 2 (SWAP ME) === */
const swapBtn = document.getElementById("swap-btn");
const leftInput = document.getElementById("left-swap-input");
const rightInput = document.getElementById("right-swap-input");

swapBtn.addEventListener("click", () => {
    const temp = leftInput.value;
    leftInput.value = rightInput.value;
    rightInput.value = temp;
});

/* === ЗАВДАННЯ 4 (Зменшити / Збільшити квадрат на 15px) === */
const box = document.getElementById("box");
const decreaseBtn = document.getElementById("decrease-btn");
const increaseBtn = document.getElementById("increase-btn");

let boxSize = 60;

decreaseBtn.addEventListener("click", () => {
    if (boxSize > 15) {
        boxSize -= 15;
        box.style.width = `${boxSize}px`;
        box.style.height = `${boxSize}px`;
    }
});

increaseBtn.addEventListener("click", () => {
    boxSize += 15;
    box.style.width = `${boxSize}px`;
    box.style.height = `${boxSize}px`;
});

/* === ЗАВДАННЯ 6 (Подвоїти значення у списку) === */
const doubleBtn = document.getElementById("double-btn");
const listItems = document.querySelectorAll(".listItem");

doubleBtn.addEventListener("click", () => {
    listItems.forEach(item => {
        item.textContent = Number(item.textContent) * 2;
    });
});

/* === ЗАВДАННЯ 7 (ul#categories) === */
const categoriesItems = document.querySelectorAll("#categories .item");
const runTask7Btn = document.getElementById("run-task7-btn");

function analyzeCategories() {
    console.log(`Number of categories: ${categoriesItems.length}`);
    categoriesItems.forEach(item => {
        const title = item.querySelector("h2").textContent;
        const elementsCount = item.querySelectorAll("ul li").length;
        console.log(`Category: ${title}`);
        console.log(`Elements: ${elementsCount}`);
    });
}

runTask7Btn.addEventListener("click", analyzeCategories);

/* === ЗАВДАННЯ 8 (form.login-form) === */
const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const { email, password } = event.currentTarget.elements;
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if (!emailValue || !passwordValue) {
        alert("All form fields must be filled in");
        return;
    }

    const formData = {
        email: emailValue,
        password: passwordValue
    };

    console.log("Login form data:", formData);
    event.currentTarget.reset();
});

/* === ЗАВДАННЯ 9 (Change color) === */
function getRandomHexColor() {
    return `#${Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0")}`;
}

const changeColorBtn = document.querySelector(".change-color");
const colorSpan = document.querySelector(".color");

changeColorBtn.addEventListener("click", () => {
    const newColor = getRandomHexColor();
    document.body.style.backgroundColor = newColor;
    colorSpan.textContent = newColor;
});

/* === ЗАВДАННЯ 10 (Create / Destroy boxes) === */
const controlsInput = document.querySelector("#controls input");
const createBtn = document.querySelector("[data-create]");
const destroyBtn = document.querySelector("[data-destroy]");
const boxesContainer = document.getElementById("boxes");

function createBoxes(amount) {
    boxesContainer.innerHTML = "";
    const fragment = document.createDocumentFragment();
    let size = 30;

    for (let i = 0; i < amount; i++) {
        const div = document.createElement("div");
        div.style.width = `${size}px`;
        div.style.height = `${size}px`;
        div.style.backgroundColor = getRandomHexColor();
        div.style.borderRadius = "4px";
        fragment.appendChild(div);
        size += 10;
    }

    boxesContainer.appendChild(fragment);
}

function destroyBoxes() {
    boxesContainer.innerHTML = "";
}

createBtn.addEventListener("click", () => {
    const amount = Number(controlsInput.value);
    if (amount >= 1 && amount <= 100 && Number.isInteger(amount)) {
        createBoxes(amount);
        controlsInput.value = "";
    } else {
        alert("Введіть ціле число від 1 до 100 включно!");
    }
});

destroyBtn.addEventListener("click", destroyBoxes);