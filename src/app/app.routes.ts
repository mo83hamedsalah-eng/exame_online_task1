import { Routes } from '@angular/router';
import { AuthLayout } from './feature/auth/auth-layout/auth-layout';

import { Login } from './feature/auth/auth-layout/login/login';
import { Register } from './feature/auth/auth-layout/register/register';
import { ForgotPassword } from './feature/auth/auth-layout/forgot-password/forgot-password';



export const routes: Routes = [
{path:'',redirectTo:"login",pathMatch:"full"},
    
    {path:'',component:AuthLayout,children:[

{path:'register',component:Register,title:"register page"},
{path:'login',component:Login,title:"login Page"},
{path:'forgotPassword',component:ForgotPassword,title:"forgotpassword Page"}
    ]},
];
