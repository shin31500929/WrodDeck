import { signInWithPopup } from 'firebase/auth';
import React from 'react';
import { auth, provider } from './firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

const Home = () => {
    const [user] = useAuthState(auth);
  return (
    <div>
      {user ? (
        <>
          <UserInfo />
          <SignOutButton />
        </>
      ) : (
        <SignInButton />
      )}
    </div>
  );
}

export default Home

//グーグルボタンでサインイン
function SignInButton() {
    const SignInWithGoogle = () => {
        //firebaseを使ってグーグルでサインインする
        signInWithPopup(auth, provider)
    };

    return (
      <button onClick={SignInWithGoogle}>
        <p>グーグルでサインイン</p>
      </button>
    );
};

//グーグルボタンでサインアウト
function SignOutButton() {
    return (
      <button onClick={() => auth.signOut()}>
        <p>サインアウト</p>
      </button>
    );
};

//グーグルボタンでサインアウト
function UserInfo() {
    return (
        <div className="userInfo">
            <img src={auth.currentUser.photoURL} alt="" />
            <p>{auth.currentUser.displayName}</p>
        </div>
    );
};