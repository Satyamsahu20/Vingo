import { sum } from "../sum"

test("Funtion will calculate sum of two numbers", () => {
    const result = sum(3, 4)

    // Assertion 
    expect(result).toBe(7) // Pass
    // expect(result).toBe(5) // Fail
})