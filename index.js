function getValues() {
    const num1 = document.getElementById("num1").value;
    const num2 = document.getElementById("num2").value;

    if (num1 === "" || num2 === "") {
        alert("Please enter both numbers");
        return null;
    }

    return {
        n1: Number(num1),
        n2: Number(num2)
    };
}

function add() {
    const values = getValues();
    if (!values) return;
    document.getElementById("output").textContent = values.n1 + values.n2;
}

function sub() {
    const values = getValues();
    if (!values) return;
    document.getElementById("output").textContent = values.n1 - values.n2;
}

function mul() {
    const values = getValues();
    if (!values) return;
    document.getElementById("output").textContent = values.n1 * values.n2;
}

function div() {
    const values = getValues();
    if (!values) return;

    if (values.n2 === 0) {
        alert("Cannot divide by zero");
        return;
    }

    document.getElementById("output").textContent = values.n1 / values.n2;
}
