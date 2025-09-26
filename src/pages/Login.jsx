import { useDispatch, useSelector } from "react-redux";
import { login } from "../stores/userSlice";
import { useNavigate, Link } from "react-router-dom";
import { Form, Input, Button, message, Card, Typography } from "antd";
import { MailOutlined, LockOutlined, LoginOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

export default function Login() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const onFinish = ({ email, password }) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      dispatch(login({ email, password }));
      messageApi.success("Đăng nhập thành công!");
      setTimeout(() => {
        navigate("/home");
      }, 2000);
    } else {
      messageApi.error("Email hoặc mật khẩu không đúng!");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      {contextHolder}
      <Card
        style={{
          width: 380,
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          borderRadius: 12,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <Title level={3} style={{ margin: 0 }}>
            Đăng nhập
          </Title>
          <Text type="secondary">Quản lý todo của riêng bạn</Text>
        </div>

        <Form onFinish={onFinish} layout="vertical">
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email!" },
              { type: "email", message: "Email không hợp lệ!" },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Nhập email" />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Nhập mật khẩu"
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            icon={<LoginOutlined />}
            style={{ borderRadius: 6 }}
          >
            Đăng nhập
          </Button>
        </Form>

        <p style={{ marginTop: 15, textAlign: "center" }}>
          Chưa có tài khoản?{" "}
          <Link to="/register" style={{ fontWeight: "bold" }}>
            Đăng ký ngay
          </Link>
        </p>
      </Card>
    </div>
  );
}
