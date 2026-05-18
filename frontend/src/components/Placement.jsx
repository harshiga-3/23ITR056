import react from 'react';
import { BrowserRouter as Router, Route,Routes } from 'react-router-dom';

function Placement(){
    return(
        <div>
            <h1>Placement Page</h1>
            <label>
                enter placement:
            </label>
            <input type="text" name="placement"/>
            <label>
                enter message:
            </label>
            <input type="text" name="message"/>
            <input type="submit" value="Submit"/>   
            
        </div>
    )};

    export default Placement;