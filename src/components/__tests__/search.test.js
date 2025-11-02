import { render, screen, fireEvent } from "@testing-library/react"
import { BrowserRouter } from "react-router-dom"
import { act } from "react-dom/test-utils"
import Body from "../Body"
import Mock_Data from "../mocks/bodyData.json"
import "@testing-library/jest-dom"

global.fetch = jest.fn(() => {
    return Promise.resolve({ 
        json: () => { 
            return Promise.resolve(Mock_Data) 
        }
    })
})

it("Should Search Res List for pizza text Input", async () => {
    await act(async () => 
        render(
            <BrowserRouter>
                <Body />
            </BrowserRouter>
        )
    );

    const cardsbeforeSearch = screen.getAllByTestId("resCard")
    expect(cardsbeforeSearch.length).toBe(20)

    const searchBtn = screen.getByRole("button", {name : "search"})
    const searchInput = screen.getByTestId("searchInput")
    fireEvent.change(searchInput, {target : { value : "Hotspot"}})
    fireEvent.click(searchBtn)
    const cardsafterSearch = screen.getAllByTestId("resCard")
    expect(cardsafterSearch.length).toBe(1)
})