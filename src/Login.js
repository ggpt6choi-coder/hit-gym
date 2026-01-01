import React, { useState, useEffect } from 'react';
import './Login.css';

import { database, ref, onValue } from './firebase.js';

const Login = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsubscribeUsers = onValue(ref(database, 'users/'), (snapshot) =>
      setUsers(snapshot.val() || [])
    );
    return () => unsubscribeUsers();
  }, []);

  const handleLogin = () => {
    // 로그인 로직을 여기에 추가
    if (name === '' || password === '') {
      setError('이름과 패스워드를 모두 입력해주세요.');
      return;
    }

    let isLoginSuccess = false;
    for (let i = 0; i < users.length; i++) {
      // 로그인 성공 시 처리
      if (users[i].name === name.trim() && users[i].password === password) {
        console.log('로그인 성공:', { name, password });
        isLoginSuccess = true;
        localStorage.setItem('loginUser', users[i].name);
        window.location.reload();
        break;
      }
    }
    if (!isLoginSuccess) {
      alert('이름 or 패스워드 정보가 틀립니다.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>로그인</h2>
        <div className="input-group">
          <label htmlFor="name">이름</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름을 입력하세요"
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">패스워드</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="패스워드를 입력하세요"
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleLogin} className="login-btn">
          로그인
        </button>
      </div>
    </div>
  );
};

export default Login;
