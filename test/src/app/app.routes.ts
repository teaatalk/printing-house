import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Client } from './client/client';
import { Printer } from './printer/printer';
import { Admin } from './admin/admin';
import { Index } from './index';
import { AdminLogin } from './admin-login/admin-login';
import { AdminUpdate } from './admin-update/admin-update';
import { PrinterProfile } from './printer-profile/printer-profile';
import { PrinterProducts } from './printer-products/printer-products';
import { PrinterNewProduct } from './printer-new-product/printer-new-product';
import { IndexProductDetails } from './index-product-details/index-product-details';
import { guestGuard } from './guards/guest.guard';
import { ClientProfile } from './client-profile/client-profile';
import { ClientSearch } from './client-search/client-search';
import { ClientProductDetails } from './client-product-details/client-product-details';
import { ClientPrrepareProduct } from './client-prrepare-product/client-prrepare-product';
import { ClientCart } from './client-cart/client-cart';
import { ClientProcurement } from './client-procurement/client-procurement';
import { PrinterBids } from './printer-bids/printer-bids';
import { PrinterOrders } from './printer-orders/printer-orders';
import { AdminRequests } from './admin-requests/admin-requests';
import { AdminUsers } from './admin-users/admin-users';
import { AdminCategories } from './admin-categories/admin-categories';
import { ClientArchive } from './client-archive/client-archive';


export const routes: Routes = [
    {path:'', component:Index, canActivate: [guestGuard]},
    {path:'product-details', component:IndexProductDetails, canActivate: [guestGuard]},
    {path:'login', component:Login, canActivate: [guestGuard]},
    {path:'register',component:Register, canActivate: [guestGuard]},
    {path:'client', component:Client,
        children:[
            {path: 'profile-edit', component:ClientProfile},
            {path: 'search', component:ClientSearch},
            {path:'product-details', component:ClientProductDetails},
            {path: 'product-prepare', component:ClientPrrepareProduct},
            {path:'cart', component:ClientCart},
            {path:'procurements', component:ClientProcurement},
            {path:'archive', component:ClientArchive},
        ]
    },
    {path:'printer', component:Printer,
        children:[
            {path: 'profile-edit', component:PrinterProfile},
            {path: 'products', component:PrinterProducts},
            {path: 'new-product', component:PrinterNewProduct},
            {path: 'update-quantity', component:PrinterProducts, data:{quantityMode:true}},
            {path: 'bids', component:PrinterBids},
            {path: 'orders', component:PrinterOrders},
        ]
    },
    {path:'admin-login', component:AdminLogin, canActivate: [guestGuard]},
    {path:'admin', component:Admin,
        children:[
            {path: '', redirectTo:'requests', pathMatch:'full'},
            {path: 'requests', component:AdminRequests},
            {path: 'users', component:AdminUsers},
            {path:'admin-update/:username', component:AdminUpdate},
            {path: 'categories', component:AdminCategories},
        ]
    },
    

    
];
