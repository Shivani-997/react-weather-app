import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let[city,setCity]=useState("");
    let[error,setError]=useState(false);
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="7af963f3783e7d5f9ed99411f9f08a97";

    let getWeatherInfo=async()=>{
        try{
            let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse=await response.json();
        
        let result={
            city:city,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
        }

        console.log(result);
        return result;

        }catch(err) {
            throw err;
            
        }
        
    };
    

    let handleChange=(evt)=>{
        setCity(evt.target.value);
    }

    let handleSubmit = async (evt)=>{
        try{
        evt.preventDefault();
        console.log(city);
        setCity("");
        let newInfo=await getWeatherInfo();
        updateInfo(newInfo);

        }catch(err){
         setError(true);

        }        
    };
    return(
        <div>
        <form onSubmit={handleSubmit}>
            <TextField id="City"
             label="City Name"
             variant="outlined"
             required
             value={city}
             onChange={handleChange}
              />
            <br />
            <Button variant="contained" type="submit">
            Search
            </Button>
            {error && <p style={{color:"red"}}>No such place exist!</p>}

        </form>
        </div>
    )
}