import React from "react";
import Cards from "../../Components/Cards";
import { useState, useEffect } from "react";
import axios from "axios";

function Home () {
    const [data, setData] = useState(null)
    const baseUrl = "https://dragonball-api.com/api"

    const fetchData = async () => {
        try{
            const apiResponse = await axios.get(`${baseUrl}/characters`);
            console.log("Fetche data:", apiResponse)
            setData(apiResponse.data.items)
        }
        catch(error) {
            console.error("Error fetching data:", error)
        }
    }
    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
          <h1> DRAGON BALLS </h1>
        {/* <Greetings pageTitle ="Home" name= "YANA MAE DOLLETE"/> */}
        
        <Cards dragonballData={data}/>
         
        </>
        
    )
}
export default Home;