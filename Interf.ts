interface User {
  name: string;
  age: number;
}

interface Employee extends User {
  empId: number;
}

type Status = "success" | "failure";