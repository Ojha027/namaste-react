import React from "react";
import ReactDOM from "react-dom/client";

/** we wanna create NESTED ELEMENT
 *  1st tag =    <div id="parent">
 *    2nd tag=   <div id="child">
 *      3rd tag=  <h1>NESTED ELEMENT CREATION</h1>
 *                <h2>im h2 tag</h2>// creating siblings
 * //we will create with the help of arr
 *                  </div>
 *                 < /div>
 *
 *      <div id="child2">
 *      3  <h1>NESTED ELEMENT CREATION</h1>
 *                <h2>im h2 tag</h2>//
 * /
 *                  </div>
 *                 < /div>
 * CREATING MULTIPLE CHILD
 * React.createelement=> is object=>after render dom converts it into html elemenet
 **/
// const parent = React.createElement(
//   "h1",
//   { id: "heading" },
//   "Namaste React🚀❤️",
// );
const name="shivam";
//at the end fxnl component ek fxnn hi to hai jiske andr jsx hai
const Title = ()=>(
  
    
    
    <h1 className="root" tabIndex={1}>
      Hello jS😒🚀
    </h1> 
    
    
  )
;
//iske andr fxn call krliye kyuki { hm js likhte hai kuch bhi kr skte hai}
const HeadingComponent = () =>{
 return (
    <div>
      {/* teen tarike hai ek fxnl component ko dusre ke andr render krwane ka ya call krne ka  listed below*/}
      {/* {Title()} 
      <Title></Title>
      <Title/> */}
      <Title></Title>
      <h1>Functional component</h1>
      
    </div>
 )
  
};

// REACT COMPONENT: normal js fxn which return JSX
// title component ko render krwaya heading ke andr: like this=> :<( write component name ) />



//HTML ke andr div ek container hai jisme react component render krna hai
// ye vo div get kr rahe jaha componnet render krna hai and react create kiya

const root = ReactDOM.createRoot(document.getElementById("root"));
//apne coponent ko render krwake us khali div me bejh dege
//root.render(jsxHeading); // use to render react element
//HOW TO RENDER COMPONENT
root.render(<HeadingComponent />);

//root.render - is root.render ka mtlb mujhe id="root" wala div mill gaya hai ab jo bhi component(parent :is code mein) diya hai usko is div ke andr render kr do
