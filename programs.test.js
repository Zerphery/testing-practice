const { capitalize, reverse, calculator, caesarCipher } = require("./programs");
test("capitalize hello to Hello", () => {
  expect(capitalize("hello")).toBe("Hello");
});
test("reverse hello to olleh", () => {
  expect(reverse("hello")).toBe("olleh");
});
test("add 1+2 to be equal to 3", () => {
  expect(calculator.add(1, 2)).toBe(3);
});
test("add 2-1 to be equal to 1", () => {
  expect(calculator.subtract(2, 1)).toBe(1);
});
test("add 2*3 to be equal to 6", () => {
  expect(calculator.multiply(2, 3)).toBe(6);
});
test("add 6/2 to be equal to 3", () => {
  expect(calculator.divide(6, 2)).toBe(3);
});
test("convert xyz to abc", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});
test("convert HeLLo to KhOOr", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});
test("convert Hello, World! to Khoor, Zruog!", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
