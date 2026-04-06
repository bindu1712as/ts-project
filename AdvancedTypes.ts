function printId(id: number | string) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  }
}

type A = { a: number };
type B = { b: string };

type C = A & B;