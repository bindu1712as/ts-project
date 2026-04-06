function identity<T>(value: T): T {
  return value;
}

let result = identity<string>("Hello");

interface ApiResponse<T> {
  data: T;
  status: number;
}

const response: ApiResponse<string> = {
  data: "Success",
  status: 200
};