import Constanta from "./components/mem";
import DropMenu from "./components/menu/SideMenu";
import FriendBack from "./FriendBackend";
import Layout from "./Layot";
import "./Friends.css";
const Friends = () => {
    return (
        <Layout background={<FriendBack/>}>
            <Constanta />
             <DropMenu />
            <div className="FriendsHead"/>
            <div className="Friend-List">
                <h2 className="FriendTitle">Список друзей</h2>

                <div className="FriendList">
                    {[
                        { id: 1, name: "Вася Пупкин" },
                        { id: 2, name: "Вася Пупкин" },
                        { id: 3, name: "Вася Пупкин" },
                        { id: 4, name: "Вася Пупкин" },
                        { id: 5, name: "Вася Пупкин" },
                        { id: 6, name: "Вася Пупкин" },
                        { id: 7, name: "Вася Пупкин" },
                        { id: 8, name: "Вася Пупкин" },
                    ].map((friend) => (
                        <div className="FriendsItem" key={friend.id}>
                            <div className="FriendsAvatar"></div>
                            <span className="FriensdName">{friend.name}</span>
                        </div>
                    ))}
                </div>
                </div>
        </Layout>
    )
}
export default Friends;