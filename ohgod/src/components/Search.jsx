import { useState, useEffect } from 'react';
import "./Seacrh.css";
export default function Search() {
    const [query, setQuery] = useState(''); //как раз поиск пользователя
    const [results, setResults] = useState([]);
    const [groupResult, setGroupResult] = useState([])
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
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
            setResults([]);
            return;
        }
        //задержка
        const delayDebounceFn = setTimeout(async () => {
            setLoading(true);
            setError('');
            const token = sessionStorage.getItem('token');    
            try {
                const groups = await fetch(`http://localhost:5002/api/discussion/search?query=${encodeURIComponent(query)}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (!groups.ok) throw new Error('Ошибка поиска');
                const groupData = await groups.json();
                setGroupResult(groupData);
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
            {error && <div style={{ color: 'red', position: 'absolute', top: '45px' }}>{error}</div>}
            {results.length > 0 && (
                <ul style={{
                    position: 'absolute',
                    top: '45px',
                    left: 0,
                    right: 0,
                    background: 'white',
                    border: '1px solid #ccc',
                    borderRadius: '5px',
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    maxHeight: '200px',
                    overflowY: 'auto',
                    zIndex: 1000
                }}>
                    {results.map(user => (
                        <li 
                            key={user.id} 
                            style={{ padding: '10px', borderBottom: '1px solid #eee', cursor: 'pointer' }}
                            onClick={() => {
                                window.location.href = `/home/profile/${user.id}`;
                            }}
                        >
                            <strong>{user.fullname}</strong>
                            <div style={{ fontSize: '12px', color: '#888' }}>
                                {user.description}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            {groupResult.length > 0 && (
                <ul style={{
                    position: 'absolute',
                    top: '45px',
                    left: 0,
                    right: 0,
                    background: 'white',
                    border: '1px solid #ccc',
                    borderRadius: '5px',
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    maxHeight: '200px',
                    overflowY: 'auto',
                    zIndex: 1000
                }}>
                    {groupResult.map(discussion => (
                        <li 
                            key={discussion.id} 
                            style={{ padding: '10px', borderBottom: '1px solid #eee', cursor: 'pointer' }}
                            onClick={() => {
                                window.location.href = `/home/group/${discussion.id}`;
                            }}
                        >
                            <strong>{discussion.title}</strong>
                            <div style={{ fontSize: '12px', color: '#888' }}>
                                {discussion.description}
                            </div>
                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}