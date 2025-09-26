import { useDispatch, useSelector } from "react-redux";
import { Button, Popconfirm, message } from "antd";
import { logout } from "../stores/userSlice";
import { useNavigate } from "react-router-dom";
import { FaReact } from "react-icons/fa6";
import "../App.css";

export default function Header() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const handleLogout = () => {
    dispatch(logout());
    messageApi.success("Đăng xuất thành công!");
    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <div className="header-bar">
      {contextHolder}
      <div className="header-left">
        <FaReact className="icon"/>
        <h2>Todo App</h2>
      </div>
      <div className="header-right">
        {currentUser && (
          <>
            <span className="header-user">Xin chào, {currentUser.email}</span>
            <Popconfirm
              title="Bạn có chắc muốn đăng xuất?"
              okText="Đăng xuất"
              cancelText="Hủy"
              onConfirm={handleLogout}
            >
              <Button type="primary" danger>
                Đăng xuất
              </Button>
            </Popconfirm>
          </>
        )}
      </div>
    </div>
  );
}
