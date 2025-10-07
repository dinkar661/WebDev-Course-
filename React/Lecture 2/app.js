//React.createElement(tag,style,children)
const element=React.createElement("h1",{id:"first",className:"Dinkar",style:{backgroundColor:"blue",fontSize:"30px",color:"pink"}},"Hello Coder Army");   //React.createElement(tag,style,children)
const element2=React.createElement("h2",{id:"second",className:"Dinkar",style:{backgroundColor:"black",fontSize:"25px",color:"pink"}},"Bahut maja aaya mujhe");   //React.createElement(tag,style,children)

const div1=React.createElement("div",{},[element,element2]);
// ReactDOM.render(element,document.getElementById('root'));

const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
//React root container: is
// Reactroot.render(element);                                                   //for render 
// Reactroot.render(element2);

Reactroot.render(div1);


//JSX

