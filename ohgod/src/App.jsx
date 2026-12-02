import Login from "./Login";
import Home from "./Home";
import Setting from './Settings';
import Friends from "./Friends";
import Profile from "./Profile";
import GroupListsUser from "./GroupListsUser";
import { Routes, Route } from 'react-router-dom';
import Popular from "./Popular";
import NotFound from "./Error404"
import GroupStyle from "./Group";
import AdminList from "./AdminList";
import Members from "./MembersList";
import ProtectedRoute from "./ProtectedRoute";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />}></Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/home/:id" element={<Home />}></Route>
        <Route path="/home/profile/settings/:id" element={<Setting />}></Route>
        <Route path="/home/profile/friends/:id" element={<Friends />}></Route>
        <Route path="/home/profile/:id" element={<Profile />}></Route>
        <Route path="/home/popular/:id" element={<Popular />}></Route>
        <Route path="/home/profile/groupList/:id" element={<GroupListsUser />}></Route>
        <Route path="/home/group/:id" element={<GroupStyle />}></Route>
        <Route path="/home/group/admins/:id" element={<AdminList />}></Route>
        <Route path="/home/group/members/:id" element={<Members />}></Route>

        <Route path="*" element={<NotFound />}></Route>
      </Route>

    </Routes>
  )
  }

export default App;