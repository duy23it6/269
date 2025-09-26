import { useDispatch } from "react-redux";
import { register } from "../stores/userSlice";
import { useNavigate, Link } from "react-router-dom";
import { Form, Input, Button, message, Card, Typography } from "antd";

const { Title } = Typography;

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const onFinish = ({ email, password, confirmPassword }) => {
    if (password !== confirmPassword) {
      messageApi.error("Mật khẩu xác nhận không khớp!");
      return;
    }

    dispatch(register({ email, password }));
    messageApi.success("Đăng ký thành công!");
    setTimeout(() => {
    navigate("/login");
    }, 2000);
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
          maxWidth: 400,
          width: "100%",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          borderRadius: 12,
        }}
      >
        <Title level={2} style={{ textAlign: "center", marginBottom: 24 }}>
          Đăng ký
        </Title>

        <Form onFinish={onFinish} layout="vertical">
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email!" },
              { type: "email", message: "Email không hợp lệ!" },
            ]}
          >
            <Input placeholder="Nhập email" />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[
              { required: true, message: "Vui lòng nhập mật khẩu!" },
              {
                pattern: /^[A-Za-z0-9]{6,}$/,
                message: "Tối thiểu 6 ký tự!",
              },
            ]}
          >
            <Input.Password placeholder="Nhập mật khẩu" />
          </Form.Item>

          <Form.Item
            label="Xác nhận mật khẩu"
            name="confirmPassword"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Vui lòng nhập lại mật khẩu!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("Mật khẩu xác nhận không khớp!")
                  );
                },
              }),
            ]}
          >
            <Input.Password placeholder="Nhập lại mật khẩu" />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            style={{ marginTop: 10 }}
          >
            Đăng ký
          </Button>
        </Form>

        <p style={{ marginTop: 15, textAlign: "center" }}>
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </Card>
    </div>
  );
}
