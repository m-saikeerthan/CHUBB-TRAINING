import { Injectable, signal, computed } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  searchQuery = signal<string>('');

  private productsData: Product[] = [
    {
      id: 1,
      name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
      category: 'Electronics',
      price: 24990,
      originalPrice: 34990,
      rating: 4.8,
      reviews: 4320,
      image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80',
      badge: 'Best Seller',
    },
    {
      id: 2,
      name: 'Apple MacBook Air M3 (13-inch, 16GB RAM, 512GB SSD)',
      category: 'Laptops',
      price: 114900,
      originalPrice: 134900,
      rating: 4.9,
      reviews: 1890,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80',
      badge: 'Top Rated',
    },
    {
      id: 3,
      name: 'Nike Air Max 270 Running Sneakers',
      category: 'Fashion',
      price: 8995,
      originalPrice: 12995,
      rating: 4.5,
      reviews: 950,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
      badge: 'Deal of the Day',
    },
    {
      id: 4,
      name: 'Samsung Galaxy Watch 6 Classic LTE (47mm)',
      category: 'Wearables',
      price: 21999,
      originalPrice: 36999,
      rating: 4.6,
      reviews: 1240,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    },
    {
      id: 5,
      name: 'Keychron K2 Mechanical Wireless Keyboard',
      category: 'Accessories',
      price: 7499,
      originalPrice: 9999,
      rating: 4.7,
      reviews: 760,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80',
    },
    {
      id: 6,
      name: 'Nespresso Vertuo Next Coffee & Espresso Maker',
      category: 'Home & Kitchen',
      price: 14500,
      originalPrice: 19900,
      rating: 4.4,
      reviews: 530,
      image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&q=80',
      badge: 'Limited Deal',
    },
  ];

  products = signal<Product[]>(this.productsData);
  cart = signal<CartItem[]>([]);

  cartCount = computed(() =>
    this.cart().reduce((total, item) => total + item.quantity, 0)
  );

  cartTotal = computed(() =>
    this.cart().reduce((total, item) => total + item.product.price * item.quantity, 0)
  );

  addToCart(product: Product) {
    this.cart.update((items) => {
      const existing = items.find((i) => i.product.id === product.id);
      if (existing) {
        return items.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  updateQuantity(productId: number, delta: number) {
    this.cart.update((items) =>
      items
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  clearCart() {
    this.cart.set([]);
  }
}