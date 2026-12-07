import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./GroupCreating.css";

export default function CreateGroup({ onClose }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const isValidGroup = title.trim() && description.trim();
  const handleSubmit = async (e) => {
    e.preventDefault(); // останавливаем перезагрузку страницы
    
    if (!isValidGroup || loading) return;

    setError(null);
    setLoading(true);

    // достаем данные пользователя
    const token = sessionStorage.getItem('token');
    const storedUserString = sessionStorage.getItem('user');
    let currentUserId = null;
    
    if (storedUserString) {
      const currentUser = JSON.parse(storedUserString);
      currentUserId = currentUser.id;
    }

    if (!currentUserId) {
      setError("Вы не авторизованы");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5002/api/discussions', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          creatorId: currentUserId
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        // вытаскиваем ошибку из Spring Boot (там может быть массив ошибок)
        let msg = errorData.message || errorData.error || 'Ошибка при создании группы';
        
        // Если Spring вернул ошибки валидации для конкретных полей (Map)
        if (errorData.errors) {
           msg = Object.values(errorData.errors).join(', ');
        }
        throw new Error(msg);
      }

      const createdGroupData = await response.json();
      
      // перекидываем на страницу созданной группы
      navigate(`/home/group/${createdGroupData.id}`);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const titleHandler = (e) => {
    setTitle(e.target.value)
    if(e.target.value.length < 2){
      setError("Слишком короткое название")
    }
    else if (e.target.value.length > 100){
      setError("Слишком длинное название")
    }
    else{
      setError("");
    }
  }
  const DescriptHandler = (e) => {
    setDescription(e.target.value)
    if(e.target.value > 150){
      setError("Слишком длинное описание")
    }
  }
  return (
    <div className="overlay">
      <h2>Создание группы</h2>
      <form onSubmit={handleSubmit}>
        <label className="label">
          <input
            className="input"
            value={title}
            onChange={titleHandler}
            placeholder="Название"
            autoFocus/>
        </label>
        <div />
        <label className="label">
          <textarea
            className="input"
            value={description}
            onChange={DescriptHandler}
            placeholder="О чём эта группа?"
            style={{height: '140px', resize: 'none'}}
            rows={3}/>
        </label>
        <div className="error-container">
        {error && <span>{error}</span>}
        </div>
        <div className='activate'>
          <button type="button" onClick={onClose} className='buttobs' disabled={loading}>
            Отмена
          </button>
          <button type="submit" disabled={!isValidGroup || loading} className='buttobs'>
            {loading? "Создание..." : "Создать"}
          </button>
        </div>
      </form>
    </div>
  );
}