import { useState, useEffect } from 'react';
import "./Seacrh.css";
export default function Search() {
    const [query, setQuery] = useState(''); //как раз поиск пользователя
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [groupResults, setGroupResults] = useState([]);
    useEffect(() => {
        // Если поле пустое - чистим и отдыхаем
        if (query.trim().length < 1) {
            setResults([]);
            return;
        }
        //задержка
        const delayDebounceFn = setTimeout(async () => {
            setLoading(true);
            setError('');
            const token = sessionStorage.getItem('token');    
            try {
                const res = await fetch(`http://localhost:5001/api/users/search?query=${encodeURIComponent(query)}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (!res.ok) throw new Error('Ошибка поиска');
                const data = await res.json();
                setResults(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }, 500); //ждем 0.5 секунд
        // Очистка таймера
        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    useEffect(() => {
        // Если поле пустое - чистим и отдыхаем
        if (query.trim().length < 1) {
            setGroupResults([]);
            return;
        }
        //задержка
        const delayDebounceFn = setTimeout(async () => {
            setLoading(true);
            setError('');
            const token = sessionStorage.getItem('token');    
            try {
                const groups = await fetch(`http://localhost:5002/api/discussions/search?query=${encodeURIComponent(query)}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (!groups.ok) throw new Error('Ошибка поиска');
                const groupData = await groups.json();
                setGroupResults(groupData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }, 500); //ждем 0.5 секунд
        // Очистка таймера
        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    return (
        <div className='SearchHolder'>
            <input
                className='InputSearch'
                type="text"
                placeholder="Поиск"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <div className="SearchImg"/>
            {loading && <div style={{ position: 'absolute', top: '45px' }}>Поиск...</div>}
            {error && <div classNamee="error-text">{error}</div>}
            {results.length > 0 && (
                <ul className='listings'>
                    {results.map(user => (
                        <li 
                            key={user.id} 
                            style={{ padding: '10px', borderBottom: '1px solid #AADAF0', cursor: 'pointer' }}
                            onClick={() => {
                                window.location.href = `/home/profile/${user.id}`;
                            }}
                        >
                            <strong className='textstyle' style={{fontSize: '18px'}}>{user.fullname}</strong>
                            <div className='textsyle' style={{ fontSize: '12px', color: '#A6A4A4'}}>
                                {user.description}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            {groupResults.length > 0 && (
                <ul className='listings'>
                    {groupResults.map(discussion => (
                        <li 
                            key={discussion.id} 
                            style={{ padding: '10px', borderBottom: '1px solid #AADAF0', cursor: 'pointer' }}
                            onClick={() => {
                                window.location.href = `/home/group/${discussion.id}`;
                            }}
                        >
                            <strong className='textstyle' style={{fontSize: '18px'}}>{discussion.title}</strong>
                            <div className='textsyle' style={{ fontSize: '12px', color: '#A6A4A4'}}>
                                {discussion.description}
                            </div>
                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}