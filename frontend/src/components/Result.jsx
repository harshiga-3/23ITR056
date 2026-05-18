import react from 'react';
import { BrowserRouter as Router, Route,Routes } from 'react-router-dom';

function Result(props){
    return(
        <div>
            <h1>result page</h1>
            <form>
                <label>
                    enter result:
                </label>
                <input type="text" name="result" />
             
                <label>enter message:</label>
                <input type="text" name="message" />
                   <input type="submit" value="Submit" />
            </form>
        </div>
    )};

    export default Result;