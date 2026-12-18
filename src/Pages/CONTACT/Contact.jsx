
import React, { useState, useEffect } from "react";
import Cards from "../../Components/Cards";
import axios from "axios";

function Contact() {
    const [data, setData] = useState([]);

    const fetchData = async () => {
        try {
            const apiResponse = await axios.get(
                "https://rickandmortyapi.com/api/character"
            );

            console.log("Characters:", apiResponse.data.results);
            setData(apiResponse.data.results);
        }
        catch (error) {
            console.error("Error fetching characters:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>
            <h1>RICK AND MORTY CHARACTERS</h1>

            <Cards
                dragonballData={data}
                getImage={(character) => character.image}
                getName={(character) => character.name}
                getDetail={(character) => character.species}
            />
        </>
    );
}

export default Contact;









