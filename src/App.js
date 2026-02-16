import logo from './logo.svg';
import './App.css';
import {Route, Routes} from 'react-router-dom'
import ProductsPage from './pages/ProductsPage/ProductsPage'
import ProductDetailPage from './pages/ProductDetailsPage/ProductDetailPage'



function App() {
  return (
    <Routes>
        <Route path='/' element={<ProductsPage />}/>
        <Route path='/products/:id' element={<ProductDetailPage />} />
    </Routes>
  );
}

export default App;
