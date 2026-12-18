
import React from "react";
import Cards from "../../Components/Cards";
import { useState, useEffect } from "react";
import axios from "axios";

function About() {

    const [data, setData] = useState(null);

    const baseUrl = "https://dattebayo-api.onrender.com";

    const fetchData = async () => {
        try {
            const apiResponse = await axios.get(`${baseUrl}/characters?page=1&limit=20`);

            console.log("Fetched Naruto data:", apiResponse);

            setData(apiResponse.data.characters);
        }
        catch(error) {
            console.error("Error fetching Naruto data:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>
            <h1>NARUTO CHARACTERS</h1>

            <div className="cards-container">
                {data?.map((character) => (
                    <div className="card" key={character.id}>
                        <img src={character.images?.[0]} alt={character.name} />
                        <h2>{character.name}</h2>
                    </div>
                ))}
            </div>
        </>
    );
}

export default About;