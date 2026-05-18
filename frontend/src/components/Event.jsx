import react from 'react';
import { BrowserRouter as Router, Route,Routes } from 'react-router-dom';

function Event(){
    return(
        <div>
            <h1>Event Page</h1>
            <label>
                enter event:
            </label>
            <input type="text" name="event"/>
            <label>
                enter message:
            </label>
            <input type="text" name="message"/>
            <input type="submit" value="Submit"/>
        </div>
    )
}

export default Event;