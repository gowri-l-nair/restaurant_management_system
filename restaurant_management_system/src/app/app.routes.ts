import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },

    {
        path: 'login',
        loadComponent: () => 
            import('./components/login/login.component').then( m => m.LoginComponent)
    },
    
    {
        path: 'register',
        loadComponent: () =>
            import('./components/user-registration/user-registration.component').then( m => m.UserRegistrationComponent)
    },

    {
        path: 'profile',
        loadComponent: () => 
            import('./components/profile/profile.component').then( m => m.ProfileComponent)
    },


];
