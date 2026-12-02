import DropMenu from "./components/menu/SideMenu";
import Constanta from "./components/mem";
import Layout from "./Layot";
import GroupBack from "./GroupBack";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./GroupBack.css";
const GroupStyle = () => {
    const [discussionData, setDiscussionData] = useState(null);
    const [error, setError] = useState('');
    const [Member, setMember] = useState([]);
    const [VisiblehMembers, setLengthMembers] = useState(false);
    const [VisibleAdmins, setLengthAdmins] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams();
    useEffect(() => {
        const fetchProfile = async () => {
            const token = sessionStorage.getItem('token');
            if (!token) {
                navigate('/', { replace: true });
                return;
            }
            try {
                const res = await fetch(`http://localhost:5002/api/discussions/${id}`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                const data = await res.json();
                if (!res.ok) {
                        setError(data.message || 'Ошибка загрузки группы');
                    return;
                }
                setDiscussionData(data);
                const resMembers = await fetch(`http://localhost:5002/api/discussions/${id}/members`, {
                    method: 'GET',
                    headers: {
                        'Authorization' : `Bearer ${token}`
                    }
                });
                const MembersData = await resMembers.json();
                if (!resMembers.ok) throw new Error ("Ошибка загрузки участников");
                const userPromises = MembersData.map(member =>
                    fetch(`http://localhost:5001/api/user/${member.userId}/public`, {
                        method: 'GET',
                        headers: { 'Authorization': `Bearer ${token}` }
                    })
                        .then(res => res.ok ? res.json() : null) // Если ошибка то null
                        .catch(() => null)
                );
                const usersData = await Promise.all(userPromises);
                const combinedMembers = MembersData.map(discussion_member => {
                    const userInfo = usersData.find(user => user !== null && String(user.id) === String(discussion_member.userId));
                    return{
                        ...discussion_member, 
                        fullname: userInfo.fullname
                    };
                });
                setMember(combinedMembers);
            }
                catch (err) {
                    setError('Сервер недоступен');
                }
            };
        fetchProfile();
    }, [id, navigate]);
    if (!discussionData && !error) {
        return <div style={{ textAlign: 'center', marginTop: '50px' }}>Загрузка...</div>;
    }
    if (error) {
        return <div style={{ color: 'red', textAlign: 'center', marginTop: '50px' }}>{error}</div>;
    }
    const Admins = Member.filter(discussion_member => discussion_member.role === 'ADMIN')
    const regularMembers = Member.filter(discussion_member => discussion_member.role === 'MEMBER')
    if(Admins.length > 4){
        setLengthAdmins(true);
    }
    if (regularMembers.length > 4){
        setLengthMembers(true);
    }
    const displayAdmins = Admins.slice(0, 4);
    const displayMembers = regularMembers.slice(0, 4);
        const memberHandler = () =>{
        navigate(`/home/group/${id}/members`)
    }
    const AdminsHandler = () => {
        navigate(`/home/group/${id}/admins`)
    }
    return (
        <Layout background={<GroupBack />}>
            <Constanta />
            <DropMenu />
            <div className="GroupInfo">
                <div className="MemberList">
                    <h2 className="MemberTitle">Список участников</h2>
                    <div className="FriendsList">
                       {displayMembers.map((discussion_member) => (
                            <div className="FriendItem" key={discussion_member.userId}>
                                <div className="FriendAvatar"></div>
                                <span className="FriendName">{discussion_member.fullname}</span>
                            </div>
                        ))}
                        {displayMembers.length === 0 && <p>Нет участников</p>}
                    </div>
                    {VisiblehMembers && (
                    <button className="FriendsDots"
                        type='button'
                        onClick={memberHandler}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>)}
                </div>
                <div className="AdminList">
                    <h2 className="MemberTitle">Администрация</h2>
                    <div className="FriendsList">
                        {displayAdmins.map((admin) => (
                            <div className="FriendItem" key={admin.userId}>
                                <div className="FriendAvatar"></div>
                                <span className="FriendName">{admin.fullname}</span>
                            </div>
                        ))}
                    </div>
                    {VisibleAdmins && (
                    <button className="FriendsDots"
                        type='button'
                        onClick={AdminsHandler}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>)}
                </div>
                <div className="MainInfoGroup">
                    <h1>{discussionData.title}</h1>
                    <textarea readOnly
                    className="inputGroup"
                    >{discussionData.description}
                    </textarea>
                </div>
            </div>
        </Layout>
    )
}
export default GroupStyle;