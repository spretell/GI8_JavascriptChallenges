// - - - - - - - - - -
// very hard challenge
// - - - - - - - - - -

// create the person class
class Person {
  // constructor that takes name, job, age
  constructor(name, job, age) {
    // stores the person's name
    this.name = name;
    // stores the person's job
    this.job = job;
    // stores the person's age
    this.age = age;
  }

  // BONUS : method to introduct the person
  introduce() {
    console.log(`Hello, my name is ${this.name}, I am ${this.age} years old.`);
  }

  // method all person objects can use : prints out message
  exercise() {
    console.log("Running is fun! - said no one ever.");
  }

  // method all person objects can use : prints out job info
  fetchJob() {
    console.log(`${this.name} is a ${this.job}.`);
  }
}

// programmer class , inherits from Person
class Programmer extends Person {
  // constructor that takes name, job, age, and array of languages ( array created to add new languages later )
  constructor(name, job, age, languages = []) {
    // calls the parent constructor to set name, job, age
    super(name, job, age);
    // stores the array of languages
    this.languages = languages;
    // initializes busy status default to true
    this.busy = true;
  }

  // method to mark the programmer as not busy
  completeTask() {
    this.busy = false;
  }

  // method to mark the programmer as busy
  acceptNewTask() {
    this.busy = true;
  }

  // method to print availability on a new task based on busy status
  offerNewTask() {
    // if programmer is busy
    if (this.busy) {
      console.log(`${this.name} can't accept any new tasks right now.`);

      // if programmer is not busy
    } else {
      console.log(`${this.name} would love to take on a new responsibility.`);
    }
  }

  // method to add a new language to the programmer's array of languages
  learnLanguage(newLanguage) {
    // .push() to add the new language to the end of array
    this.languages.push(newLanguage);
  }

  // method to list all languages the programmer knows
  listLanguages() {
    // .join(', ') to turn array into a string separated by commas
    return this.languages.join(", ");
  }

  // calls listLanguages method
  listLanguage() {
    return this.listLanguages();
  }

  // BONUS : method to remove a language from the programmer's array of languages
  forgetLanguage(languageToForget) {
    // filter the languages array to exclude the specified language
    this.languages = this.languages.filter((lang) => lang !== languageToForget);
  }
}
// example variables and method calls :

// create person
const person1 = new Person("Harold", "Backend Engineer", 20);

// create programmers
const c1 = new Programmer("Liana", "DevOps", 35, ["HTML", "C#", "LUA"]);
const c2 = new Programmer("Edwin", "Janitor", 55, ["HTML", "SASS", "Ruby"]);
const c3 = new Programmer("Manny", "SysOps", 31, ["HTML", "CSS", "JS", "R"]);

// add new languages to programmers
c1.learnLanguage("CSS");
c2.learnLanguage("C++");
c3.learnLanguage("JAVA");

// list updated languages for each programmer
console.log(c1.listLanguage());
console.log(c2.listLanguage());
console.log(c3.listLanguage());

// log the created objects to verify
console.log(person1);
console.log(c1);
console.log(c2);
console.log(c3);

// use person methods
// BONUS : introduce method
person1.introduce();
person1.exercise();
person1.fetchJob();

// try the task methods for programmer c1
c1.offerNewTask();
// result : Liana can't accept any new tasks right now
c1.completeTask();
// sets busy status to false
c1.offerNewTask();
// result : Liana would love to take on a new responsibility

// BONUS : remove a language
c1.forgetLanguage("HTML");
console.log(c1.listLanguage());
// result : CSS, C#, LUA
