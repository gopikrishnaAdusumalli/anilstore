

import { BrowserRouter,Routes,Route} from 'react-router-dom';


import Home from './components/Home'


import About from './components/About'


import Services from './components/Services';


import Headers from './components/Headers';

import Contact from './components/Contact';


import './App.css';


function App() {

  return (
    <BrowserRouter>

     <Headers />

      <Routes>
        <Route path = "/" element = {<Home />} />
        <Route path = "/home" element = {<Home />} />
        <Route path = "/about" element = {<About />} />
        <Route path = "/services" element = {<Services />} />
        <Route path = '/contact' element = {<Contact />} />

      </Routes>

    </BrowserRouter>


  );
}

export default App;
