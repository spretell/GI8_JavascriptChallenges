// - - - - - - - - - -
// easy challenge
// - - - - - - - - - -

// creating function exercise that takes exerciseName as parameter ; exerciseName is a string representing the name of the exercise of the day
function exercise(exerciseName) {
  // function inside exercise that creates and returns the message ; the inner function will close over exerciseName
  function createMessage() {
    // creates and sends the final message including the exerciseName
    return `Today's exercise: ${exerciseName}`;
  }

  // runs the inner function and results back out of the outer function
  return createMessage();
}

// example logs :
console.log(exercise("Running"));
// result : Today's exercise: Running

console.log(exercise("Swimming"));
// result : Today's exercise: Swimming

console.log(exercise("Dancing"));
// result : Today's exercise: Dancing

console.log(exercise("Fencing"));
// result : Today's exercise: Fencing
