class User {
  constructor(
    public name: string,
    public age: number
  ) {}
}

class Product {
  constructor(
    public title: string,
    public price: number
  ) {}
}

class Vehicle {
  constructor(
    public brand: string,
    public year: number
  ) {}
}

function createInstance<T, Args extends unknown[]>(func: { new (...args: Args): T }, ...args: Args): T {
  return new func(...args);
}

const user = createInstance(User, "John", 25);
const product = createInstance(Product, "Laptop", 1200);
const vehicle = createInstance(Vehicle, "Toyota", 2024);

createInstance(User, 25, "John"); // Error