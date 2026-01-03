// import React,{Component} from "react";
// class Child extends Component{
//     constructor(props){
//         super(props)
//     }
//     render() {
//         return(
//          <div>
//          Valeur From parent: {this.props.valeurInput}
//         </div>
//         );
//     }

// }
// export default Child;

// TableComponent.js
import React from "react";

function TableComponent(props) {
  const { items } = props;

  return (
    <div>
      <h2>Table Component</h2>
      <table>
        <thead>
          <tr>
            <th>Produit</th>
            <th>Prix</th>
            <th>Quantité</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td>{item.produit}</td>
              <td>{item.prix}</td>
              <td>{item.quantite}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableComponent;
