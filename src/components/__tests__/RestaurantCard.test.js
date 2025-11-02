import { render, screen } from "@testing-library/react"
import ResCard from "../ResCard"
import MOCK_DATA from "../mocks/ResCardData.json"
import "@testing-library/jest-dom"

it("Should render Restaurant card with props data", () => {
    render(<ResCard restaurant={MOCK_DATA}/>)

    const name = screen.getByText("Manohar Dairy and Restaurant")

    expect(name).toBeInTheDocument()
})