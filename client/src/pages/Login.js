import React, {useState, useEffect} from 'react'
import {Form,Input,message} from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import Spinner from '../components/Spinner';
import axios from 'axios'
import '../styles/LoginStyle.css';
const Login = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    //for handling form submission
const submitHandler = async (values) => {
    try{
        setLoading(true);
       const {data} = await axios.post('https://expense-mern-app-liay.onrender.com/api/v1/user/login', values);
       setLoading(false);
        message.success('Login successful');
        localStorage.setItem('user',JSON.stringify({...data.user,password:''}));
        navigate('/');
    }catch(error){
        setLoading(false);
        message.error('Login failed');
    }
  
};

//prevent login user
useEffect(() => {
  if(localStorage.getItem('user')){
    navigate('/');
  }
}, [navigate]);
  return (
    <>
   <div className="login-page">
  {loading && <Spinner />}

  <div className="login-container">

    <div className="login-left">
      <img
        src="/wallet.jpg"
        alt="wallet"
        className="login-image"
      />

      <h1>Welcome Back! 👋</h1>

      <p>
        Track your expenses and manage your money smartly.
      </p>
    </div>

    <div className="login-right">
      <Form layout="vertical" onFinish={submitHandler}>

        <h2>Login to your account</h2>

        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true }]}
        >
          <Input placeholder="Enter Email" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true }]}
        >
          <Input.Password placeholder="Enter Password" />
        </Form.Item>

        <div className="login-options">
          <Link to="/register">
            Don't have an account? Register
          </Link>
        </div>

        <button className="login-btn" type="submit">
          Login
        </button>

      </Form>
    </div>

  </div>
</div>
    </>
  )
};



export default Login
