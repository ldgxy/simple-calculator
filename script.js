function calculate(operation) {
    let first = document.getElementById("a").value;
    let second = document.getElementById("b").value;
    let result = document.getElementById("result");

    if (first === "" || second === "") {
        result.textContent = "Введите оба числа";
        return;
    }

    let a = Number(first);
    let b = Number(second);
    let answer;

    if (operation === "+") {
        answer = a + b;
    } else if (operation === "-") {
        answer = a - b;
    } else if (operation === "*") {
        answer = a * b;
    } else {
        if (b === 0) {
            result.textContent = "На ноль делить нельзя";
            return;
        }
        answer = a / b;
    }

    result.textContent = "Результат: " + answer;
}
