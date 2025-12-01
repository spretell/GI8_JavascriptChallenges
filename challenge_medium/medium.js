// - - - - - - - - - -
// medium challenge
// - - - - - - - - - -

// creating function sharePizza that takes totalSlices (x = slices of pizza) and numPeople (y = each person) as parameters
function sharePizza(totalSlices, numPeople) {
  // calculates how many slices each person gets by dividing total pizza slices by the number of people
  const slicesPerPerson = totalSlices / numPeople;

  // creating empty variable to later store the final formatted amount (either whole number or rounded decimal)
  let displayAmount;

  // checks if slicesPerPerson is a whole number
  if (Number.isInteger(slicesPerPerson)) {
    // if whole number , assign as is directly to displayAmount
    displayAmount = slicesPerPerson;
  } else {
    // if not whole number , round to 2 decimal places using toFixed and assign to displayAmount
    displayAmount = slicesPerPerson.toFixed(2);
  }

  // returns the final message including formatted amount and sends it back when the function is called
  return `Each person gets ${displayAmount} slices of pizza; from our ${totalSlices} slice pizza`;
}

// example logs :
console.log(sharePizza(8, 2));
// Each person gets 4 slices of pizza; from our 8 slice pizza

console.log(sharePizza(8, 3));
// Each person gets 2.67 slices of pizza; from our 8 slice pizza

console.log(sharePizza(21, 20));
// Each person gets 1.05 slices of pizza; from our 21 slice pizza

console.log(sharePizza(10, 3));
// Each person gets 3.33 slices of pizza; from our 10 slice pizza
