import Constanta from "./components/mem";
import DropMenu from "./components/menu/SideMenu";
import FriendBack from "./FriendBackend";
import Layout from "./Layot";
import "./Friends.css";
const GroupListsUser = () => {
    return (
        <Layout background={<FriendBack/>}>
            <Constanta />
             <DropMenu />
            <div className="FriendsHead"/>
            <div className="Friend-List">
                <h2 className="FriendTitle">Список групп</h2>

                <div className="FriendList">
                    {[
                        { id: 101, name: "Группа 1" },
                        { id: 102, name: "Группа 2" },
                        { id: 103, name: "Группа 3" },
                        { id: 104, name: "Группа 4" },
                        { id: 105, name: "Группа 5" },
                        { id: 106, name: "Группа 6" },
                        { id: 107, name: "Группа 7" },
                        { id: 108, name: "Группа 8" },
                    ].map((group) => (
                        <div className="FriendsItem" key={group.id}>
                            <div className="FriendsAvatar"></div>
                            <span className="FriensdName">{group.name}</span>
                        </div>
                    ))}
                </div>
                </div>
        </Layout>
    )
}
export default GroupListsUser;