import React from 'react';
import {Button, Form, Input, message} from 'antd';
import {useNavigate} from 'umi';
import axios from 'axios';
import styles from './login.less';

export default function LoginPage() {
    const navigate = useNavigate();

    const onFinish = async (values: { username: string; password: string }) => {
        try {
            const res = await axios.post('/api/login', values);
            if (res.data.success) {
                message.success('登录成功！');
                // 保存 token 或用户信息
                localStorage.setItem('token', res.data.token);
                navigate('/'); // 登录成功跳首页
            } else {
                message.error(res.data.message || '登录失败');
            }
        } catch (error) {
            console.error(error);
            message.error('网络异常，请重试');
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.formBox}>
                <h1 className={styles.title}>登录</h1>
                <Form
                    name="login"
                    layout="vertical"
                    onFinish={onFinish}
                    initialValues={{username: '', password: ''}}
                >
                    <Form.Item
                        label="用户名"
                        name="username"
                        rules={[{required: true, message: '请输入用户名'}]}
                    >
                        <Input placeholder="Username"/>
                    </Form.Item>

                    <Form.Item
                        label="密码"
                        name="password"
                        rules={[{required: true, message: '请输入密码'}]}
                    >
                        <Input.Password placeholder="Password"/>
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            登录
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
}
