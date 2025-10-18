import "./index.css";

const LoginPage = (props) => {
  const { role } = props;

  console.log(role);

  return (
    <div class="login-container">
      <h1 className="login-heading">Login Page - {role}</h1>
      <div class="login-input-container">
        <label className="login-label" for="username">User Name</label>
        <input required type="text" placeholder="Username" className="login-input" id="username"/>
      </div>
      <div class="login-input-container">
        <label className="login-label" id="password">Password</label>
        <input required type="password" placeholder="Password" className="login-input" id="password"/>
      </div>
      <button className="login-button">Login</button>
    </div>
  );
};

export default LoginPage;
