const grid = document.getElementById("grid");
const output = document.getElementById("output");
const statusText = document.getElementById("status");

let cells = [];
let weights = new Array(25).fill(0);
let bias = 0;
let trained = false;
for (let i = 0; i < 25; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.value = "0";

    cell.addEventListener("click", function () {
        if (cell.dataset.value === "0") {
            cell.dataset.value = "1";
            cell.style.backgroundColor = "black";
        } else {
            cell.dataset.value = "0";
            cell.style.backgroundColor = "white";
        }
    });

    grid.appendChild(cell);
    cells.push(cell);
}

function getGridValues() {
    let values = [];
    for (let i = 0; i < cells.length; i++) {
        values.push(parseInt(cells[i].dataset.value));
    }
    return values;
}

function clearGrid() {
    for (let i = 0; i < cells.length; i++) {
        cells[i].dataset.value = "0";
        cells[i].style.backgroundColor = "white";
    }
    output.textContent = "";
}

function activation(sum) {
    if (sum >= 0) {
        return 1;
    } else {
        return 0;
    }
}

function predict(inputs) {
    let sum = bias;
    for (let i = 0; i < inputs.length; i++) {
        sum += inputs[i] * weights[i];
    }
    return activation(sum);
}

function trainPerceptron(trainingData, epochs, learningRate) {
    for (let e = 0; e < epochs; e++) {
        for (let i = 0; i < trainingData.length; i++) {
            let inputs = trainingData[i].inputs;
            let target = trainingData[i].label;

            let guess = predict(inputs);
            let error = target - guess;

            for (let j = 0; j < weights.length; j++) {
                weights[j] = weights[j] + learningRate * error * inputs[j];
            }

            bias = bias + learningRate * error;
        }
    }
}

function makeVariations(basePattern, label, count) {
    let data = [];

    for (let i = 0; i < count; i++) {
        let copy = [...basePattern];
        let changes = (i % 2) + 1;

        for (let j = 0; j < changes; j++) {
            let index = (i * 3 + j * 7) % 25;
            copy[index] = copy[index] === 1 ? 0 : 1;
        }

        data.push({ inputs: copy, label: label });
    }

    return data;
}

function trainModel() {
    const baseL1 = [
        1,0,0,0,0,
        1,0,0,0,0,
        1,0,0,0,0,
        1,0,0,0,0,
        1,1,1,1,0
    ];

    const baseL2 = [
        0,1,0,0,0,
        0,1,0,0,0,
        0,1,0,0,0,
        0,1,0,0,0,
        0,1,1,1,1
    ];

    const baseL3 = [
        1,0,0,0,0,
        1,0,0,0,0,
        1,0,0,0,0,
        1,1,0,0,0,
        1,1,1,1,0
    ];

    const baseL4 = [
        1,0,0,0,0,
        1,0,0,0,0,
        1,0,0,0,0,
        1,0,0,0,0,
        1,1,0,0,0
    ];

    const baseL5 = [
        0,1,0,0,0,
        0,1,0,0,0,
        0,1,0,0,0,
        0,1,0,0,0,
        1,1,1,1,0
    ];

    const baseT1 = [
        1,1,1,1,1,
        0,0,1,0,0,
        0,0,1,0,0,
        0,0,1,0,0,
        0,0,1,0,0
    ];

    const baseT2 = [
        0,1,1,1,0,
        0,0,1,0,0,
        0,0,1,0,0,
        0,0,1,0,0,
        0,0,1,0,0
    ];

    const baseT3 = [
        1,1,1,1,0,
        0,1,0,0,0,
        0,1,0,0,0,
        0,1,0,0,0,
        0,1,0,0,0
    ];

    const baseT4 = [
        1,1,1,0,1,
        0,0,1,0,0,
        0,0,1,0,0,
        0,0,1,0,0,
        0,0,1,0,0
    ];

    const baseT5 = [
        1,1,1,1,1,
        0,1,0,0,0,
        0,1,0,0,0,
        0,1,0,0,0,
        0,1,0,0,0
    ];

    let trainingData = [];

    trainingData = trainingData.concat(makeVariations(baseL1, 0, 10));
    trainingData = trainingData.concat(makeVariations(baseL2, 0, 10));
    trainingData = trainingData.concat(makeVariations(baseL3, 0, 10));
    trainingData = trainingData.concat(makeVariations(baseL4, 0, 10));
    trainingData = trainingData.concat(makeVariations(baseL5, 0, 10));

    trainingData = trainingData.concat(makeVariations(baseT1, 1, 10));
    trainingData = trainingData.concat(makeVariations(baseT2, 1, 10));
    trainingData = trainingData.concat(makeVariations(baseT3, 1, 10));
    trainingData = trainingData.concat(makeVariations(baseT4, 1, 10));
    trainingData = trainingData.concat(makeVariations(baseT5, 1, 10));

    weights = new Array(25).fill(0);
    bias = 0;

    trainPerceptron(trainingData, 30, 1);
    trained = true;
    statusText.textContent = "trained successfully.";
}

function predictLetter() {
    if (!trained) {
        output.textContent = "train the model first.";
        return;
    }

    let inputs = getGridValues();
    let result = predict(inputs);

    if (result === 0) {
        output.textContent = "Prediction: L";
    } else {
        output.textContent = "Prediction: T";
    }
}