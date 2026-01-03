// FormComponent.js
import React, { Component } from "react";

class FormComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      produit: "",
      prix: "",
      quantite: "",
    };
  }

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { produit, prix, quantite } = this.state;
    if (produit && prix && quantite) {
      this.props.onAddItem({
        produit,
        prix: parseFloat(prix),
        quantite: parseInt(quantite),
      });
      this.setState({ produit: "", prix: "", quantite: "" });
    }
  };

  render() {
    return (
      <div>
        <h2>Form Component</h2>
        <form onSubmit={this.handleSubmit}>
          <label>
            Produit:
            <input
              type="text"
              name="produit"
              value={this.state.produit}
              onChange={this.handleInputChange}
            />
          </label>
          <br />
          <label>
            Prix:
            <input
              type="text"
              name="prix"
              value={this.state.prix}
              onChange={this.handleInputChange}
            />
          </label>
          <br />
          <label>
            Quantité:
            <input
              type="text"
              name="quantite"
              value={this.state.quantite}
              onChange={this.handleInputChange}
            />
          </label>
          <br />
          <button type="submit">Ajouter</button>
        </form>
      </div>
    );
  }
}

export default FormComponent;
