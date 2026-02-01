const { expect } = require("chai");
const calculator = require("../calculator");

describe("Calculator Test Cases", () => {

  it("ADDITION PASS: add(5,2) should return 7", () => {
    expect(calculator.add(5, 2)).to.equal(7);
  });

  it("ADDITION FAIL: add(5,2) should return 8", () => {
    expect(calculator.add(5, 2)).to.equal(8);
  });

  it("SUBTRACTION PASS: sub(5,2) should return 3", () => {
    expect(calculator.sub(5, 2)).to.equal(3);
  });

  it("SUBTRACTION FAIL: sub(5,2) should return 5", () => {
    expect(calculator.sub(5, 2)).to.equal(5);
  });

  it("MULTIPLICATION PASS: mul(5,2) should return 10", () => {
    expect(calculator.mul(5, 2)).to.equal(10);
  });

  it("MULTIPLICATION FAIL: mul(5,2) should return 12", () => {
    expect(calculator.mul(5, 2)).to.equal(12);
  });

  it("DIVISION PASS: div(10,2) should return 5", () => {
    expect(calculator.div(10, 2)).to.equal(5);
  });

  it("DIVISION FAIL: div(10,2) should return 2", () => {
    expect(calculator.div(10, 2)).to.equal(2);
  });

});
