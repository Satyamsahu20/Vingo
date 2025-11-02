import { render, screen } from "@testing-library/react"
import Contact from "../Contact"
import "@testing-library/jest-dom"

describe("Contact Us page test Cases", () => {
    // test("function will load heading in dom", () => {
    //     render(<Contact/>)
    //     const heading = screen.getByRole("heading");
    //     expect(heading).toBeInTheDocument()
    // })
    it("Should load heading in dom", () => {
        render(<Contact/>)
        const heading = screen.getByRole("heading");
        expect(heading).toBeInTheDocument()
    })
    
    it("Should load button inside Contact Component", () => {
        render(<Contact/>)
        const button = screen.getByRole("button");
        expect(button).toBeInTheDocument()
    })
    // test("button will load in Contact Component, () => {
    // render(<Contact/>)
    // const button = screen.getByRole("butn");
    // expect(button).toBeInTheDocument()
    // })
    it("Should load Submit text in Button inside Contact Component", () => {
        render(<Contact/>)
        const button = screen.getByText("Submit");
        expect(button).toBeInTheDocument()
    })
    
    it("Should load name inside placeholder", () => { 
        render(<Contact/>)
        const inputName = screen.getByPlaceholderText("name");
        expect(inputName).toBeInTheDocument()
    })
    
    it("should be 2 textBox of input", () => {
        render(<Contact/>)
        const inputBox = screen.getAllByRole("textbox");
        expect(inputBox.length).toBe(2)
    })
})
