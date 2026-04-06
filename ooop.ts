class User {
  constructor(public name: string, private age: number) {}

  getAge() {
    return this.age;
  }
}

const u = new User("Bindu", 30);