class Animal {
    name = "anima";
}
class Dog extends Animal {
    bark = () => {console.log("Bark")}
}

type Producer<T> = () => T;

let animalProducer: Producer<Animal> = () => new Animal(); // Expects name and addtional properties
let dogProducer: Producer<Dog> = () => new Dog(); // Expects name and bark properties

// animalProducer = dogProducer; // OK

// dogProducer = animalProducer // Not OK - Cannot turn dog into an uncertain Animal



type Consumer<T> = (value: T) => void;

let animalConsumer: Consumer<Animal> = (value) => console.log(value.name); // Expects Animal {name, ...properties}
let dogConsumer: Consumer<Dog> = (value) => {value.bark()}; // Expects Dog {name, bark}

dogConsumer = animalConsumer; // OK cuz dogConsumer has name

animalConsumer = dogConsumer; // Not Ok cuz animalConsumer don't have bark() but the error will go away if you add Bark property on animal