import { Link } from 'react-router-dom';
import "./Error404.css"
import cats from "./components/menu/cat404.jpg";
export default function NotFound() {
  const img = {
    cat: cats
  }
    return (
    <div className='Error404'>
      <h1>404</h1>
      <p>К сожалению, Страница не найдена</p>
      <img src={img.cat} alt="" style={{height: '400px', width: '400px', border: 'none', flexShrink: '0'}}/>
      <div/>
      <Link to="/home">Вернуться на главную</Link>
    </div>
  );
}