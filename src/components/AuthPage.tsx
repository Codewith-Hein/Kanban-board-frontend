import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, message, Segmented, Typography } from "antd";
import React, { useState } from "react";
import { getErrorMessage } from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";

const { Title, Text } = Typography;

type AuthMode = "login" | "register";

const AuthPage: React.FC = () => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  const handleModeChange = (value: AuthMode) => {
    setMode(value);
    form.resetFields();
  };

  const handleSubmit = async (values: Record<string, string>) => {
    try {
      setSubmitting(true);
      if (mode === "login") {
        await login({
          usernameOrEmail: values.usernameOrEmail.trim(),
          password: values.password,
        });
        message.success("Welcome back!");
      } else {
        await register({
          username: values.username.trim(),
          email: values.email.trim(),
          displayName: values.displayName.trim(),
          password: values.password,
        });
        message.success("Account created successfully!");
      }
    } catch (error) {
      message.error(
        getErrorMessage(
          error,
          mode === "login" ? "Failed to sign in" : "Failed to create account",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fafafa",
        padding: 24,
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: 420,
          borderRadius: 12,
          border: "1px solid #e5e5e5",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)",
        }}
        styles={{ body: { padding: 32 } }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: 24,
            gap: 8,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              background: "#0a0a0a",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="1.5" y="2" width="3.5" height="12" rx="1" fill="currentColor" />
              <rect x="6.25" y="2" width="3.5" height="8.5" rx="1" fill="currentColor" />
              <rect x="11" y="2" width="3.5" height="10.5" rx="1" fill="currentColor" />
            </svg>
          </div>
          <Title level={4} style={{ margin: 0, color: "#0a0a0a" }}>
            Kanban Workspace
          </Title>
          <Text style={{ color: "#737373", fontSize: 13 }}>
            {mode === "login"
              ? "Sign in to access your boards"
              : "Create an account to get started"}
          </Text>
        </div>

        <Segmented
          block
          value={mode}
          onChange={(val) => handleModeChange(val as AuthMode)}
          options={[
            { label: "Sign In", value: "login" },
            { label: "Register", value: "register" },
          ]}
          style={{ marginBottom: 20 }}
        />

        <Form form={form} layout="vertical" onFinish={handleSubmit} requiredMark={false}>
          {mode === "login" ? (
            <Form.Item
              name="usernameOrEmail"
              label="Username or Email"
              rules={[{ required: true, message: "Please enter your username or email" }]}
            >
              <Input
                prefix={<UserOutlined style={{ color: "#a3a3a3" }} />}
                placeholder="username or email"
                autoComplete="username"
              />
            </Form.Item>
          ) : (
            <>
              <Form.Item
                name="displayName"
                label="Display Name"
                rules={[{ required: true, message: "Please enter your display name" }]}
              >
                <Input placeholder="e.g. Alice Johnson" />
              </Form.Item>
              <Form.Item
                name="username"
                label="Username"
                rules={[
                  { required: true, message: "Please enter a username" },
                  { min: 3, message: "Username must be at least 3 characters" },
                ]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: "#a3a3a3" }} />}
                  placeholder="alice"
                  autoComplete="username"
                />
              </Form.Item>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: "Please enter your email" },
                  { type: "email", message: "Please enter a valid email" },
                ]}
              >
                <Input
                  prefix={<MailOutlined style={{ color: "#a3a3a3" }} />}
                  placeholder="alice@example.com"
                  autoComplete="email"
                />
              </Form.Item>
            </>
          )}

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: "Please enter your password" },
              ...(mode === "register"
                ? [{ min: 6, message: "Password must be at least 6 characters" }]
                : []),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: "#a3a3a3" }} />}
              placeholder="••••••••"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            loading={submitting}
            style={{ marginTop: 4 }}
          >
            {mode === "login" ? "Sign In" : "Create Account"}
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default AuthPage;
