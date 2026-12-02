import Constanta from "./components/mem";
import DropMenu from "./components/menu/SideMenu";
import HomeBack from "./HomeBackground";
import Layout from "./Layot";
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Home = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState('');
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
                    // Если сервер вернул 403 (чужой профиль) или 401 (плохой токен)
                    if (res.status === 403) {
                        setError('Доступ запрещен. Вы пытаетесь зайти в чужой профиль.');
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

                // Если всё отлично — сохраняем данные
                setUserData(data);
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


    return(
        <Layout background={<HomeBack />}>
        <div>
            <Constanta />
            <DropMenu />
        </div>
    </Layout>
    );
}

export default Home;