import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";
import LoginPage from "./Components/LoginPage";
import RoleItems from "./Components/RoleItems";

const roles = [
  { designation: "Home", id: uuidv4() },
  { designation: "Administration Admin", id: uuidv4() },
  { designation: "Department Head", id: uuidv4() },
  { designation: "Teaching Staff", id: uuidv4() },
  { designation: "Non-Teaching Staff", id: uuidv4() },
  { designation: "Student", id: uuidv4() },
  { designation: "Security Staff", id: uuidv4() },
  { designation: "Receptionist/Front Desk", id: uuidv4() },
];

const App = () => {
  const [count, setCount] = useState(roles[0]);

  const changeRole = (role) => {
    const presentUserRole = roles.find((eachRole) => eachRole.id === role);
    setCount(presentUserRole);
  };

  const loginPage = () => (
    <div class="login-page-container">
      <LoginPage role={count.designation} />
    </div>
  );

  const HomePage = () => (
    <div class="login-page-container ">
      <div class="about-content">
        <h1 class="about-text-heading">About Our college</h1>
        <p class="about-text-para">
          Chaitanya (Deemed to be University) is a private university located in
          Hyderabad, Telangana, and is recognized by the University Grants
          Commission (UGC). Established in 1991, it was granted
          "deemed-to-be-university" status by the Indian government in November
          2019
        </p>
      </div>
    </div>
  );
  console.log(count);
  return (
    <>
      <div className="home-main-container">
        <nav className="home-navbar">
          <div className="university-logo-container">
            <img
              src="https://res.cloudinary.com/dk2bbhmdm/image/upload/v1760628144/white_poynter-e1588583077703_tnidwi.png"
              className="universoty-logo"
              alt="React logo"
            />
          </div>
          <div className="profile-container">
            <p className="dash-text">Dashboard</p>
          </div>
        </nav>
        <div class="main-content-container">
          <div class="roles-side-bar">
            {roles.map((rolesItem) => (
              <RoleItems
                key={rolesItem.id}
                roleDetails={rolesItem}
                changeRole={changeRole}
                isActive={count.id === rolesItem.id}
              />
            ))}
            <p class="author">@vasanthu</p>
          </div>
          {count.designation === "Home" ? HomePage() : loginPage()}
        </div>
      </div>
    </>
  );
};

export default App;
