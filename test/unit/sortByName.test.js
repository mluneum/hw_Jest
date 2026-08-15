const sorting = require("../../app");

describe("Books names test suite", () => {
  test("should sort books names in ascending order", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "Волшебник изумрудного города",
    ];

    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  test("should handle empty array", () => {
    const input = [];

    const expected = [];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  test("should handle single-element array", () => {
    const input = ["Мартин Иден"];

    const expected = ["Мартин Иден"];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  test("should correctly handle equal names", () => {
    const input = ["Война и мир", "Война и мир"];

    const expected = ["Война и мир", "Война и мир"];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  test("should handle already sorted array", () => {
    const input = ["А", "Б", "В"];

    const expected = ["А", "Б", "В"];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  test("should reverse-sorted array become sorted", () => {
    const input = ["В", "Б", "А"];

    const expected = ["А", "Б", "В"];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });
});
