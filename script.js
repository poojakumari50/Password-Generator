const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateButton");
const allcheckBox = document.querySelectorAll("input[type=checkbox]");

let password = "";
let passwordLength = 10;
let checkCount = 0;
const symbols = '`~!@#$%^&*(){}_-+=:;"<>,./? ';
// set strength circle color to grey
setIndicator("#ccc")

handleSlider();

// set passwordLength
function handleSlider() {
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
}

function setIndicator(color) {
    indicator.style.backgroundColor = color;
}
function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

function generateRandomNumber() {
    return getRndInteger(0, 9);
}
function genrateLowerCase() {
    return String.fromCharCode(getRndInteger(97, 123));
}
function genrateUpperCase() {
    return String.fromCharCode(getRndInteger(65, 91));
}
function genrateSymbol() {
    randNum = getRndInteger(0, symbols.length);
    return symbols.charAt(randNum);
}

function calcStrength() {
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;
    if (uppercaseCheck.checked) hasUpper = true;
    if (lowercaseCheck.checked) hasLower = true;
    if (numbersCheck.checked) hasNum = true;
    if (symbolCheck.checked) hassym = true;

    if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
        setIndicator("#0f0");
    } else if (
        (hasLower || hasUpper) &&
        (hasNum || hasSym) &&
        passwordLength >= 6
    ) {
        setIndicator("#ff0");

    } else {
        setIndicator("#f00");
    }

}
async function copyContent() {
    try {
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = "copied";
    }
    catch (e) {
        copyMsg.innerText = "failed";
    }
    copyMsg.classList.add("active");

    setTimeout(() => {
        copyMsg.classList.remove("active");
    }, 2000);
}

function handleCheckBoxChange() {
    checkCount = 0;
    allcheckBox.forEach((checkbox) => {
        if (checkbox.checked)
            checkCount++;
    });

    //special Condition
    if (passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }
}

function shufflePassword(array) {
    for (let i = Array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    let str = "";
    array.forEach((el) => (str += el));
    return str;

}

allcheckBox.forEach((checkbox) => {
    checkbox.addEventListener('change', handleCheckBoxChange);
})

inputSlider.addEventListener('input', (e) => {
    passwordLength = e.target.value;
    handleSlider();
})

copyBtn.addEventListener('click', () => {
    if (passwordDisplay.value)
        copyContent();
})

generateBtn.addEventListener('click', () => {
    // none of the checkbox are selected

    if (checkCount <= 0) {
        return;
    }
    //special calcStrength 
    if (passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }


    // let's start to find new password

    //remove old password
    password = "";
    // lets put the stuff mention by checkbox;
    // if(uppercaseCheck.checked ){
    //     password+=genrateUpperCase();
    // }

    // if(lowercaseCheck.checked ){
    //     password+=genrateLowerCase();
    // }

    // if(numbersCheck.checked ){
    //     password+=generateRandomNumber();
    // }

    // if(symbolCheck.checked ){
    //     password+=genrateSymbol();
    // }

    let funcArr = [];
    if (uppercaseCheck.checked) {
        funcArr.push(genrateUpperCase);
    }

    if (lowercaseCheck.checked) {
        funcArr.push(genrateLowerCase);
    }

    if (numbersCheck.checked) {
        funcArr.push(generateRandomNumber);
    }

    if (symbolCheck.checked) {
        funcArr.push(genrateSymbol);
    }

    //compulsory Addition

    for (let index = 0; index < funcArr.length; index++) {
        password = funcArr[index]();
    }

    //remaining Addition
    for (let index = 0; index < passwordLength - funcArr.length; index++) {
        let randIndex = getRndInteger(0, funcArr.length);
        password += funcArr[randIndex]();

    }
    // shuffle the passwordDisplay
    password = shufflePassword(Array.from(password));

    //show in UI
    passwordDisplay.value = password;

    //calculate strength
    calcStrength();
})