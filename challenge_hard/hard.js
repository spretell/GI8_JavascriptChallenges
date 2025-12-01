// - - - - - - - - - -
// hard challenge
// - - - - - - - - - -

// creating function to create a patient with private PII data ; takes in name and ssn as parameters
function createPatient(name, ssn) {
  // create an object to hold PII that can not be accessed directly
  const PII = {
    name: name,
    ssn: ssn,
  };

  // name becomes accessible via public function getName()
  return {
    getName: function () {
      // returns only the name from the private PII object ; full PII not exposed
      return PII.name;
    },
  };
}

// create new patient for example usage ; pass in a name and ssn
const patient2 = createPatient("John", "123-45-6789");

// example logs :

// failed ; trying to access private PII data directly
console.log(patient2.name);
// result : Undefined
console.log(patient2.ssn);
// result : Undefined

// successful ; accessing name via public function
console.log(patient2.getName());
// result : John
