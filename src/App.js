
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import Signup from './Components/Signup';
import Signin from './Components/Signin';
import Adddrugs from './Components/Adddrugs';
import Getdrugs from './Components/Getdrugs';
import MpesaPayment from './Components/MpesaPayment';
import Footer from './Components/Footer';



function App() {
  return (
    
    <div className='image'>
      <img src='src/Components/paulos-ai-generated-8845752_1920.jpg' alt=''/>
      <Router>
    <div className="App">
      <div className='appheader'>
        <h1>WELCOME TO GOOD LIFE PHARMARCY</h1>
        <nav>
          <Link to='/signup' className='btn btn-outline-warning ms-2'>Signup</Link>
          <Link to='/signin' className='btn btn-outline-warning ms-2'>Signin</Link>
          <Link to='/adddrugs' className='btn btn-outline-warning ms-2'>Adddrugs</Link>
          <Link to='/' className='btn btn-outline-warning ms-2'>Getdrugs</Link>
         


          
          </nav>
          <Routes>
            <Route path ='/signup' element={<Signup/>}/>
            <Route path ='/signin' element={<Signin/>}/>
            <Route path ='/adddrugs' element={<Adddrugs/>}/>
            <Route path ='/' element={<Getdrugs/>}/>
            <Route path ='/makepayment' element={<MpesaPayment/>}/>
            <Route path ='/Footer' element={<Footer/>}/>

         


            


            



          </Routes>
      </div>
    </div>
    </Router>
    </div>
  );
}

export default App;
