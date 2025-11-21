import { Routes } from '@angular/router';
import { Products } from './components/products/products';
import { Customers } from './components/customers/customers';
import { Orders } from './components/orders/orders';
import { OrderDetails } from './components/order-details/order-details';

export const routes: Routes = [
    {
        path : "products", component : Products
    },
    {
        path : "customers", component : Customers
    },
    {
        path : "orders/:customerId", component : Orders
    },
    {
        path : "details/:orderId", component : OrderDetails
    }
];
