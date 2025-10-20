import React from 'react';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

function Login() {
  const handleGoogleLogin = async () => {
    const auth = getAuth();
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      // 로그인 성공 시 추가 처리
      window.location.href = '/';
    } catch (error) {
      alert('로그인 실패: ' + error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="font-headline text-2xl font-bold mb-6">AI 간편장부 로그인</h1>
      <button
        className="px-6 py-3 bg-primary-500 text-white rounded-lg shadow font-bold hover:bg-primary-600 transition"
        onClick={handleGoogleLogin}
      >
        Google 계정으로 로그인
      </button>
    </div>
  );
}

export default Login;
