// Q9. Shopping cart   [HARD | APPLY]
// Topics: Components, Props (including functions), State (arrays of objects),
//         Event handlers, Lists, Conditions in JSX
//
// TASK:
// 1. In ShoppingCart (the parent), make a state variable called cart that starts as [].
//    Each cart item looks like:  { id, name, price, qty }
// 2. Write these 3 functions in the parent:
//      addToCart(product)
//        - if the product is NOT in the cart, add { ...product, qty: 1 } to the end
//        - if it IS already in the cart, increase its qty by 1
//          (do not add a second row for the same product)
//      increaseQty(id) : qty + 1 for that item
//      decreaseQty(id) : qty - 1 for that item. If qty becomes 0,
//                        REMOVE the item from the cart.
// 3. Complete ProductItem. Props: product and onAdd.
//      Show:  <name> - ₹<price>  and a button "Add to cart" that calls props.onAdd()
//      (the "-" here is plain text in the output, keep it as it is)
// 4. Complete CartItem. Props: item, onIncrease, onDecrease.
//      Show an <li>:   <name> x <qty> = ₹<price * qty>
//      followed by a "+" button and a "-" button.
// 5. In the parent:
//      a) Render one ProductItem per product (key = product.id).
//      b) Under an <h3>Cart</h3>:
//           if cart is empty show a <p>:   Your cart is empty
//           otherwise render one CartItem per item inside a <ul> (key = item.id)
//      c) Calculate total (sum of price * qty of all items) and show:
//           <p>Total: ₹<total></p>
//      d) Delivery message in a <p>:
//           total is 500 or more : "Free delivery!"
//           total is above 0 but below 500 : "Add ₹<500 - total> more for free delivery"
//           cart is empty : no delivery message
//
// RULE: only the parent may use useState. Do not mutate the cart array or its objects.
//
// EXPECTED BEHAVIOUR:
//   Add "Headphones" twice : one row "Headphones x 2 = ₹600", "Free delivery!"
//   Add "Keychain" once to an empty cart : "Total: ₹50", "Add ₹450 more for free delivery"
//   Click "-" on a row with qty 1 : the row disappears

import { useState } from "react";

const products = [
  { id: 1, name: "Headphones", price: 300 },
  { id: 2, name: "Mouse", price: 250 },
  { id: 3, name: "Notebook", price: 80 },
  { id: 4, name: "Keychain", price: 50 },
];

function ProductItem(props) {
  // TODO
  return <p>Not done yet</p>;
}

function CartItem(props) {
  // TODO
  return <li>Not done yet</li>;
}

function ShoppingCart() {
  // TODO: create the cart state here

  // TODO: addToCart, increaseQty, decreaseQty

  // TODO: calculate total

  return (
    <div>
      {/* TODO: products */}
      <h3>Cart</h3>
      {/* TODO: empty message OR cart items, total, delivery message */}
    </div>
  );
}

export default ShoppingCart;
