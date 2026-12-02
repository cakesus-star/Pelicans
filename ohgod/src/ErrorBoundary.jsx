import React from 'react';
import "./Error404.css";
import cats500 from "./components/menu/cat500.jpg";
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Ошибка поймана:", error, errorInfo);
  }
  render() {
    const icons = {
        cat505: cats500
    }
    if (this.state.hasError) {
      return (
        <div className='Error404'>
          <h1>500</h1>
          <p>Что-то пошло не так. Мы уже работаем над этим.</p>
          <img src={icons.cat505} alt="" style={{height: '400px', width: '400px', border: 'none', flexShrink: '0'}}/>
          <div/>
          <button onClick={() => window.location.reload()}>Обновить</button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;