import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page.not.found/page.not.found.component';
import { WelcomeComponent } from './website/welcome/welcome.component';
import { FaqComponent } from './website/faq/faq.component';
import { AboutComponent } from './website/about/about.component';
import { TemsComponent } from './website/tems/tems.component';
import { PrivacyComponent } from './website/privacy/privacy.component';
import { ContactComponent } from './website/contact/contact.component';

export const routes: Routes = [
    // {
    //     // canActivate:[authGuard],
    //     path: 'app',
    //     component: AdminComponent,
    //     children: [
    //         {
    //             // canActivate:[authGuard],
    //             path: '', component: DashboardComponent,
    //             title: 'home'
    //         },
            
                
    //     ]
    // },
    {
        path: "",
        redirectTo: "/welcom",
        pathMatch: 'full'
    },
    {
        path: "welcom",
        component: WelcomeComponent
    },


    // Authentication
    // {
    //     path: 'login',
    //     component: LoginComponent,
    //     title: 'login',
    // },
    // {
    //     path: 'verify-otp',
    //     component: VerifyOtpComponent,
    //     title:'register'
    // },
    // {
    //     path: 'register',
    //     component: RegisterComponent,
    //     title:'register'
    // },
{
    path: "contact",
    component: ContactComponent
}
    ,
    {
        path: "privacy-policy",
        component: PrivacyComponent,
        title: 'privacy-policy' 
    },
    {
        path: "terms",
        component: TemsComponent,
        title: 'terms'
    },

    {
        path: "about",
        component: AboutComponent,     
        title: 'about'
    },

    {
        path: "faq",
        component: FaqComponent,
        title: 'faq'
    },
    {
        path: 'page-not-found',
        component: PageNotFoundComponent,
        title: 'page-not-found'
    },
    {
        path: '**',
        redirectTo: '/page-not-found'
    }
];
