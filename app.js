const displayer = document.querySelector(".userInputs");
const prevInputs_And_Results = document.querySelector(".prevInput_and_results");

let userInputsArray = ["0"];
let indexUserInputs = 0;
// let negativeNbr = false;

const inputButtons = [...document.querySelectorAll("button")];
inputButtons.forEach((button) =>
  button.addEventListener("click", handleBtnClick)
);

function handleBtnClick(e) {
  let userInput = e.target.dataset.value;

  // si le nombre est déjà decimal, on empêche la saisie d'un autre point
  if (userInput === "." && userInputsArray[indexUserInputs].includes(".")) {
    return;
  }

  // saisie utilisateur => ajout ou effacement des caractères
  if (e.target.dataset.type === "number") {
    if (userInputsArray[indexUserInputs] === "0") {
      userInputsArray[indexUserInputs] = userInput;
    } else {
      userInputsArray[indexUserInputs] += userInput;
    }
  }
  // Delete
  if (e.target.dataset.type === "clear") {
    // effacement complet
    if (userInput === "C") {
      userInputsArray = ["0"];
      indexUserInputs = 0;
    } else {
      // suppression caractère précédant
      userInputsArray[indexUserInputs].length > 1
        ? (userInputsArray[indexUserInputs] = userInputsArray[
            indexUserInputs
          ].slice(0, -1))
        : // suppression index vide
        userInputsArray.length > 1
        ? (userInputsArray.pop(), indexUserInputs--)
        : (userInputsArray = ["0"]);
    }
  }

  // création d'un nouvel index dans le tableau dès que l'on entre un opérateur
  if (e.target.dataset.type === "operation") {
    userInputsArray.push(userInput);
    indexUserInputs++;
  }

  // affichage
  display();

  // envoi vers le calcul du résultat
  if (e.target.dataset.type === "getResults") {
    const symbols = /(\/|x|\-|\+){1,}/g;

    let resultInputArray;
    // création d'une chaîne de caractère avec tous les index du tableau
    let concatExpression = "";
    for (i = 0; i < userInputsArray.length; i++) {
      concatExpression += userInputsArray[i];
    }
    // séparation des nombres et des opérateurs
    resultInputArray = concatExpression.split(symbols);
    evaluation(resultInputArray);
  }
}

function display(previous = "") {
  displayer.textContent = "";
  userInputsArray.forEach((input) => {
    displayer.textContent += input;
  });
  // Si 2 opérateurs se suivent, on remplace le précédant par le dernier saisi
  const dblSymbols = /(\/|x|\-|\+){2,}/g;
  if (displayer.textContent.match(dblSymbols)) {
    userInputsArray.splice(-2, 1);
    indexUserInputs--;
    display();
  }

  prevInputs_And_Results.textContent = previous;
}

// résultat

function evaluation(resultInputArray) {
  console.log(resultInputArray);
  // Multiplication ou division, de la gauche vers la droite
  let firstIndexToOperate = resultInputArray.findIndex(
    (el) => el === "x" || el === "/"
  );
  if (firstIndexToOperate != -1) {
    if (resultInputArray[firstIndexToOperate] === "x") {
      // Multiplication
      const result =
        Number(resultInputArray[firstIndexToOperate - 1]) *
        Number(resultInputArray[firstIndexToOperate + 1]);
      resultInputArray.splice([firstIndexToOperate - 1], 3, result);
      evaluation(resultInputArray);
      return;
    } else {
      // Division
      const result =
        Number(resultInputArray[firstIndexToOperate - 1]) /
        Number(resultInputArray[firstIndexToOperate + 1]);
      resultInputArray.splice([firstIndexToOperate - 1], 3, result);
      evaluation(resultInputArray);
      return;
    }
  }

  // Addition ou soustraction, de la gauche vers la droite
  let lastIndexToOperate = resultInputArray.findIndex(
    (el) => el === "+" || el === "-"
  );
  if (lastIndexToOperate != -1) {
    if (resultInputArray[lastIndexToOperate] === "+") {
      // Addition
      const result =
        Number(resultInputArray[lastIndexToOperate - 1]) +
        Number(resultInputArray[lastIndexToOperate + 1]);
      resultInputArray.splice([lastIndexToOperate - 1], 3, result);
      evaluation(resultInputArray);
      return;
    } else {
      // Soustraction
      const result =
        Number(resultInputArray[lastIndexToOperate - 1]) -
        Number(resultInputArray[lastIndexToOperate + 1]);
      resultInputArray.splice([lastIndexToOperate - 1], 3, result);
      evaluation(resultInputArray);
      return;
    }
  }

  let previous = "";
  for (i = 0; i < userInputsArray.length; i++) {
    previous += userInputsArray[i];
  }
  userInputsArray = resultInputArray;
  indexUserInputs = 0;
  display(previous + " =");
}

// const regexp = /(\/|x|\-|\+){1,}/g;
// const str = "5+8+9-9/8";
// console.log(Array.from(str.matchAll(regexp), (m) => m[0]));

// arr = "2+54---78";
// const symbol = /(\/|x|\-|\+){1,}/g;
// console.log(arr.split(symbol));
