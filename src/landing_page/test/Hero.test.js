// import React from 'react';
// import {render , screen }from "@testing-library/react";
// // import "@testing-library/jest-dom/extend-expect";
// import "@testing-library/jest-dom";

// // import Hero from "../landing_page/home/Hero";
// import Hero from "../home/Hero";

// describe("Hero Component", () =>{
//     test("renders hero image",() => {
//         render(<Hero/>);
//     const heroImage =screen.getByAltText("Hero Image");
//     expect(heroImage).toBeInTheDocument(); 
//     expect(heroImage).toHaveAttribute('src',"Media/images/homeHero.png"); 
//     })
// })
import React from 'react';
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import Hero from "../home/Hero";

describe("Hero Component", () => {

    test("renders hero image", () => {

        render(<Hero />);

        const heroImage = screen.getByAltText("Hero Image");

        expect(heroImage).toBeInTheDocument();

        expect(heroImage).toHaveAttribute(
            "src",
            expect.stringContaining("Media/homeHero.png")
        );

    });
    

});