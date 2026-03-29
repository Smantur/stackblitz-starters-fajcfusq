import { Component } from '@angular/core';
interface MenuItem {
  name: string;
  description: string;
  price: number;
}
interface CartItem extends MenuItem {
  quantity: number;
}

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  cartItems: CartItem[] = [];
  addTocart(item: MenuItem) {
    const index = this.cartItems.findIndex(
      (cartItem) => cartItem.name === item.name
    );

    if (index > -1) {
      //for found case
      this.cartItems = this.cartItems.map((cartItem) =>
        cartItem.name === item.name
          ? { ...cartItem, quantity: cartItem.quantity+1 }
          : cartItem
      );
    } else {
      //for not found case
      this.cartItems = [...this.cartItems, { ...item, quantity: 1 }];
    }
  }
  deleteCartItem(item: MenuItem) {
    const cartItem = this.cartItems.find(
      (cartItem) => cartItem.name === item.name
    );
    if (cartItem) {
      this.cartItems.splice(
        this.cartItems.findIndex((cartItem) => cartItem.name === item.name),
        1
      );
      this.cartItems=this.cartItems.filter((cartItem)=>cartItem.name!==item.name)
    }
  }
  incrementQuantity(item: MenuItem) {
    this.cartItems = this.cartItems.map((cartItem) =>
      cartItem.name === item.name
        ? { ...cartItem, quantity: cartItem.quantity + 1 }
        : cartItem
    );
  }
  decrementQuantity(item: MenuItem) {
    this.cartItems = this.cartItems.map((cartItem) =>
      cartItem.name === item.name
        ? {
            ...cartItem,
            quantity:cartItem.quantity - 1,
          }
        : cartItem
    ).filter((cartItem)=>cartItem.quantity>0)
  }
  clearCart() {
    this.cartItems = [];
  }
}
