import { useState } from "react";
import { LOGO_URL } from "../../utils/constant";

const Header = () => {
  const [button, setButton] = useState("Login");
  // normal trika agr aise likhna toh jsx ke andr we can only use ternary condtn
  // const fun= ()=>{
  //   if(button=="login"){
  //     return setButton("logout")
  //   } else{
  //     setButton("login")
  //   }

  // }
  return (
    <div className="header">
      <div className="logo-container">
        <img className="logo" src={LOGO_URL} />
      </div>
      <div className="navbar">
        <ul>
          <li>About us</li>
          <li>Conatct us</li>
          <li>Home</li>
          <li>Cart</li>
          <button
            className="btn"
            onClick={() => {
              // const button="logout"
              // inside jsx we can onbly write expression (statement not allowed, if else for these are statements)
              button==="Login"?setButton("Logout"):setButton("Login")

              // setButton("logout");
            }}
          >
            {button}
          </button>
        </ul>
      </div>
    </div>
  );
};
export default Header;
