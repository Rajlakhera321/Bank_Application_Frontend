import { useState } from "react";

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  return (
    <main className="font-roboto flex flex-col w-screen h-screen justify-center items-center bg-gradient-to-b from-gray-300 to-gray-500">
      <section>
        <h1>I-BANK</h1>
        <form>
          <p>Login to your account</p>

          <div>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" value={user.email} />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" value={user.password} />
          </div>
        </form>
      </section>
    </main>
  );
};

export default Login;
