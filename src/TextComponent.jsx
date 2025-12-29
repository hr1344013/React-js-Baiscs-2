//Understanding the updation of the array of objects in state
import React, {useState} from 'react';
function TextComponent(){
    const [cars,setCars] = useState([]);
    const [carYear , setCarYear] = useState(new Date().getFullYear());
    const [carModel , setCarModel] = useState("");
    const [carMake, setCarMake] = useState("")
    function handleAddCar(){
        const newCar = {year: carYear,
                       make: carMake,
                       model: carModel};
        setCars(cars => [...cars, newCar]);               
        
        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");
    
    }
    function handleRemoveCar(index){
        setCars(cars => cars.filter((_, i) => i !== index));
    }
    function handleModelChange(event){
        setCarModel(event.target.value);
    }
    function handleYearChange(event){
        setCarYear(event.target.value);
    }

    function handleMakeChange(event){
        setCarMake(event.target.value);
    }

    return(
        <div>
            <h2>List of car objects</h2>
            <ul>
                {cars.map((cars, index) => 
                    <li key={index} onClick={() => handleRemoveCar(index)}>{cars.year} {cars.make} {cars.model}</li>
                )}
            </ul>
            <input type = "number" value={carYear} onChange={handleYearChange}/><br/>
            <input type = "text" value={carMake} onChange={handleMakeChange} placeholder="Enter the car make"/><br/>
            <input type = "text" value ={carModel} onChange={handleModelChange} placeholder="Enter car model"/><br/>
            <button onClick={handleAddCar}>Add Car</button>
       </div>
    );
}

export default TextComponent