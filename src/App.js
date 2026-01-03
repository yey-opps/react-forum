// // import logo from './logo.svg';
// import './App.css';

// // function App() {
// //   return (
// //     <div >
// //       nom : <input type='text' />
// //       Prénom : <input type='text' />
// //       groupe : <select>
// //         <option>dev</option>
// //         <option>orga</option>
// //         <option>eco</option>
// //       </select>

// //       module : <select>
// //         <option>javascript</option>
// //         <option>react</option>
// //         <option>python</option>
// //       </select>
      
// //       module : <input type='text' />
// //       note : <input type='text' />

// //       <button>ajouter</button>
      
// //     </div>
// //   );
// // }

// // export default App;

// //---------------------------------------ex1

// // import React, {Component} from "react";
// // import Child from "./Child.js"

// // class TpProps extends Component{
// //   constructor (props){
// //     super(props)
// //     this.state ={
// //       name:"",
// //       inputValue : "",
// //     }

// //     const changing = (e) =>{
// //       this.setState({ inputValue: e.target.value });
// //     }

// //     const clicking = () =>{
// //       this.setState({ name: this.state.inputValue }); // Set name based on inputValue

// //     }

// //   }


// //   render(){
// //     return(
// //       <div>
// //         <input type="text" placeholder="name" name="SEND" onChange={this.changing} />
// //         <input type="button" value="Send" onClick={this.clicking}/>
// //         <child valueName={this.state.input}/><br/>
      
// //       </div>
// //     )
// //   }

// // }

// // export default TpProps;


// // ex2 



// // ---------------------------------ex3

// // FormComponent.js
// import React, { Component } from "react";
// import TableComponent from "./Child";
// import TotalPriceComponent from "./Child2";
// import FormComponent from "./Child3";

// class App extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       produit: "",
//       prix: "",
//       quantite: "",
//     };
//   }

//   handleInputChange = (e) => {
//     const { name, value } = e.target;
//     this.setState({ [name]: value });
//   };

//   handleSubmit = (e) => {
//     e.preventDefault();
//     const { produit, prix, quantite } = this.state;
//     if (produit && prix && quantite) {
//       this.props.onAddItem({
//         produit,
//         prix: parseFloat(prix),
//         quantite: parseInt(quantite),
//       });
//       this.setState({ produit: "", prix: "", quantite: "" });
//     }
//   };

//   render() {
//     return (
//       <div>
//         <h2>Form Component</h2>
//         <form onSubmit={this.handleSubmit}>
//           <label>
//             Produit:
//             <input
//               type="text"
//               name="produit"
//               value={this.state.produit}
//               onChange={this.handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Prix:
//             <input
//               type="text"
//               name="prix"
//               value={this.state.prix}
//               onChange={this.handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Quantité:
//             <input
//               type="text"
//               name="quantite"
//               value={this.state.quantite}
//               onChange={this.handleInputChange}
//             />
//           </label>
//           <br />
//           <button type="submit">Ajouter</button>
//         </form>
//       </div>
//     );
//   }
// }

// export default App;


