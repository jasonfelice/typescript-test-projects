interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  active: boolean;
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
}

type Sort = 'asc' | 'desc';

type SortingRules<K> = {
    property: KeysOfType<K, number | string>;
    direction: Sort;
}


const employees: Employee[] = [
  { id: 1, name: "Jake", department: "Engineering", salary: 75000, active: true },
  { id: 2, name: "Sarah", department: "Marketing", salary: 55000, active: true },
  { id: 3, name: "Mike", department: "Engineering", salary: 90000, active: false },
  { id: 4, name: "Emma", department: "HR", salary: 48000, active: true },
  { id: 5, name: "David", department: "Engineering", salary: 82000, active: true }
];

const products: Product[] = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1200, inStock: true },
  { id: 2, name: "Mouse", category: "Accessories", price: 25, inStock: true },
  { id: 3, name: "Monitor", category: "Electronics", price: 350, inStock: false },
  { id: 4, name: "Keyboard", category: "Accessories", price: 75, inStock: true }
];