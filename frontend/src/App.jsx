import react from 'react';
import { BrowserRouter as Router, Route ,Routes} from 'react-router-dom';
import Event from './components/Event';
import Result from './components/Result';
import Placement from './components/Placement';
import Home from './components/Home';
import { useEffect, useState } from 'react';
import './App.css';

function App(){
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetch('/api/evaluation-service/notifications')
      .then(response => response.json())
      .then(data => setNotifications(data))
      .catch(error => console.error( error));
  }, []);
  return(
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route  path="/event" element={<Event />} />
          <Route path="/result" element={<Result />} />
          <Route path="/placement" element={<Placement />} />
        </Routes>
      </Router>
      <h2>Notifications:</h2>
      <ul>
        {notifications.map(notification => (
          <li key={notification.id}>
            <strong>Type:</strong> {notification.type} <br />
            <strong>Message:</strong> {notification.message}
          </li>
        ))}
      </ul> 

    </div>
  )
}

export default App;