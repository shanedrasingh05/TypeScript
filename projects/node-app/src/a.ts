interface Person {
    name: string
    age: number
    greet(phase: string): void
}

class Employee implements Person{
    name: string;
    age: number;
    constructor(name: string, age: number){
        this.name = name
        this.age = age
    }
    greet(phase: string): void {
        console.log(`${phase} ${this.name}`)
    }
}

const employee = new Employee("Shanedra", 23)
employee.greet("Hello")