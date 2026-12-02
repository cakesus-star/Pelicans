import Constanta from "./components/mem";
import DropMenu from "./components/menu/SideMenu";
import "./Settings.css";
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from "react-router-dom";

const Settings = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState('');
    const [FormData, setFormdata] = useState({fullname: '', description: ''});
    const [Editing, setEditing] = useState(false);
    const [Saving, setSaving] = useState(false);
        useEffect(() => {
        const fetchProfile = async () => {
            const token = sessionStorage.getItem('token');   
            if (!token) {
                navigate('/', { replace: true });
                return;
            }

            try {
                // Делаем запрос к серверу, передавая токен
                const res = await fetch(`http://localhost:5001/api/user/${id}`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                const data = await res.json();

                if (!res.ok) {
                    if (res.status === 403) {
                        setError('Доступ запрещен. Это чужой профиль.');
                        // Через 2 секунды кидаем на его страницу
                        setTimeout(() => {
                            const storedUser = JSON.parse(sessionStorage.getItem('user'));
                            navigate(`/home/${storedUser.id}`, { replace: true });
                        }, 2000);
                    } else {
                        sessionStorage.clear();
                        navigate('/', { replace: true });
                    }
                    return;
                }

                // Сохранение данных
                setUserData(data);
                setFormdata({fullname: data.fullname, description: data.description})
            } catch (err) {
                setError('Ошибка сервера');
            }
        };

        fetchProfile();
    }, [id, navigate]);

    if (error) {
        return <div style={{ color: 'red', textAlign: 'center', marginTop: '50px' }}>{error}</div>;
    }

    if (!userData) {
        return <div style={{ textAlign: 'center', marginTop: '50px' }}>Загрузка...</div>;
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormdata(prev => ({ ...prev, [name]: value }))
    };
        const handleSave = async () => {
        setSaving(true);
        const token = sessionStorage.getItem('token');
        try {
            const res = await fetch(`http://localhost:5001/api/user/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    fullname: FormData.fullname,
                    description: FormData.description
                })
            });
            if (!res.ok) throw new Error('Ошибка сохранения');
            setUserData(prev => ({
                ...prev,
                fullname: FormData.fullname,
                description: FormData.description
            }));
            setEditing(false);
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };
    const handleCancel = () => {
        setFormdata({
            fullname: userData.fullname || '',
            description: userData.description || ''
        });
        setEditing(false);
    };
    return (
        <div className="backSettings">
            <div className="SettingBack">
                <div>
                    <Constanta />
                    <DropMenu />
                    <div className="Container">
                        <div className="input-group-set">
                            <button
                                className="Pen"
                                type='button'
                                onClick={() => setEditing(true)}
                                disabled={Editing} />
                            <input
                                type="text"
                                name="fullname"
                                value={FormData.fullname}
                                onChange={handleChange}
                                placeholder="Имя и Фамилия"
                                disabled={!Editing} />
                        </div>
                        <div className="textarea-group-set">
                            <button
                                className="Pen"
                                type='button'
                                onClick={() => setEditing(true)}
                                disabled={Editing} />
                            <textarea
                                disabled={!Editing}
                                name="description"
                                value={FormData.description}
                                onChange={handleChange}
                                placeholder="О себе" />
                        </div>
                        {Editing && (
                        <div className="buttons-row">
                            <button className="btn btn-save" onClick={handleSave}>
                                {Saving? "Сохранение..." : "Сохранить"}
                            </button>
                            <button className="btn btn-cancel" onClick={handleCancel}>
                                Отменить
                            </button>
                        </div>
                        )}
                    </div>
                    <div className="Choiceset">
                        <button className="beb">Изменить информацию о себе</button>
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Settings;