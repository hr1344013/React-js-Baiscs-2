// This is all the part of the hook 
import React, {useState} from 'react';


function colorChooser(){
    const[color,setColor] = useState("#FFFFFF");

    function handleColorChange(event){
        setColor(event.target.value);
    }
    return(
        <div className="color-picker-container">
            <h1>Color Picker</h1>
            <div className="color-display" style={{backgroundColor:color}}>
                <p>Selectes Color: {color}</p>
            </div>
            <label>select a color:</label>
            <input type="color" value={color} onChange={handleColorChange}/>
        </div>
    );
}

export default colorChooser