import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { Spin } from "antd";
import TodoList from "../components/TodoList";
import Header from "../components/Header";

export default function Home() {
  const { currentUser, loading } = useSelector((state) => state.user);

  if (loading) return <Spin size="large" style={{ display: "block", margin: "100px auto" }} />;

  if (!currentUser) return <Navigate to="/login" />;

  return (
    <div className="home-container">
      <Header />
      <TodoList />
    </div>
  );
}
