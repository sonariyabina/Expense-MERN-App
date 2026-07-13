import React, {useState,useEffect} from 'react'
import {Form ,Input ,message} from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import Spinner from '../components/Spinner';
import axios from 'axios'
import '../styles/LoginStyle.css';

  
const Register = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  //for handling form submission
const submitHandler = async (values) => {
 
  try{
     setLoading(true);
   await axios.post('https://expense-mern-app-liay.onrender.com/api/v1/user/register', values);
    message.success('Registration successful');
    setLoading(false);
    navigate('/login');
  }catch(error){
    setLoading(false);
    message.error('Registration failed');
  }
  finally{
    setLoading(false);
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

    {/* Left Side */}
    <div className="login-left">
      <img
        src="/wallet.jpg"
        alt="wallet"
        className="login-image"
      />

      <h1>Create Account </h1>

      <p>
        Join us and start managing your expenses efficiently.
      </p>
    </div>

    {/* Right Side */}
    <div className="login-right">
      <Form layout="vertical" onFinish={submitHandler}>

        <h2>Create your account</h2>

        <Form.Item label="Name" name="name">
          <Input placeholder="Enter Name" />
        </Form.Item>

        <Form.Item label="Email" name="email">
          <Input placeholder="Enter Email" />
        </Form.Item>

        <Form.Item label="Password" name="password">
          <Input.Password placeholder="Enter Password" />
        </Form.Item>

        <div className="login-options">
          <Link to="/login">
            Already have an account? Login
          </Link>
        </div>

        <button className="login-btn" type="submit">
          Register
        </button>

      </Form>
    </div>

  </div>
</div>
    </>
  )
}

export default Register
