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
 * 
 **/
const parent = React.createElement(
    "div", { id: "parent" }, [React.createElement(
        "div", { id: "child" }, [
        React.createElement
            ("h1", {}, "nested tag created"),
        React.createElement
            ("h2", {}, "h2 tag created siblings"),
        React.createElement
            ("h3", {}, "h3 tag created siblings")])],

    React.createElement(
        "div", { id: "child2" }, [
        React.createElement
            ("h1", {}, "nested tag created"),
        React.createElement
            ("h2", {}, "h2 tag created siblings"),
        React.createElement
            ("h3", {}, "h3 tag created siblings")
    ])


);
//HTML ke andr div ek container hai jisme react component render krna hai
// ye vo div get kr rahe jaha componnet render krna hai and react create kiya

const root = ReactDOM.createRoot(document.getElementById("root"));
//apne coponent ko render krwake us khali div me bejh dege
root.render(parent);
//root.render - is root.render ka mtlb mujhe id="root" wala div mill gaya hai ab jo bhi component(parent :is code mein) diya hai usko is div ke andr render kr do

