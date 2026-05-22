
function calculate(op) {
    try {
        let num1 = parseFloat(document.getElementById("num1").value);
        let num2 = parseFloat(document.getElementById("num2").value);

        if (isNaN(num1) || isNaN(num2)) throw "Zadej platná čísla!";

        let result;

        switch (op) {
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '*': result = num1 * num2; break;
            case '/':
                if (num2 === 0) throw "Nelze dělit nulou!";
                result = num1 / num2;
                break;
        }

        showResult(result);
        saveToHistory(`${num1} ${op} ${num2} = ${result}`);

    } catch (error) {
        alert(error);
    }
}

function sqrt() {
    let num = parseFloat(document.getElementById("num1").value);
    if (isNaN(num)) return alert("Zadej číslo!");
    let result = Math.sqrt(num);

    showResult(result);
    saveToHistory(`√${num} = ${result}`);
}

function power() {
    let num = parseFloat(document.getElementById("num1").value);
    if (isNaN(num)) return alert("Zadej číslo!");
    let result = Math.pow(num, 2);

    showResult(result);
    saveToHistory(`${num}² = ${result}`);
}

function showResult(res) {
    document.getElementById("result").innerText = "Výsledek: " + res;
}


function saveToHistory(text) {
    let history = JSON.parse(localStorage.getItem("history")) || [];
    history.push(text);
    localStorage.setItem("history", JSON.stringify(history));
}

function loadHistory() {
    let list = document.getElementById("historyList");
    if (!list) return;

    let history = JSON.parse(localStorage.getItem("history")) || [];

    list.innerHTML = "";
    history.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

function clearHistory() {
    localStorage.removeItem("history");
    location.reload();
}


function toggleTheme() {
    document.body.classList.toggle("dark");
}


const factors = {
    "cm": 0.01,
    "m": 1,
    "km": 1000,
    "palec(inch)": 0.0254,
    "stopa(foot)": 0.3048,
    "jard(yard)": 0.9144,
    "mile(mile)": 1609.344
};

function convertUnits() {
    let value = parseFloat(document.getElementById("value").value);
    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;

    if (isNaN(value)) {
        alert("Zadej číslo!");
        return;
    }

    let meters = value * factors[from];
    let result = meters / factors[to];

    document.getElementById("convertResult").innerText = "Výsledek: " + result;

    saveToHistory(`${value} ${from} → ${result} ${to}`);
}

function clearConverter() {
    document.getElementById("value").value = "";
    document.getElementById("convertResult").innerText = "Výsledek:";
}

window.onload = loadHistory;