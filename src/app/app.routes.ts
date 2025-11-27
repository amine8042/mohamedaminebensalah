import { Routes } from '@angular/router';
import { ConnexionComponent } from './connexion/connexion';
import { InscriptionComponent } from './inscription/inscription';
import { AccueilComponent } from './accueil/accueil';

export const routes: Routes = [
  { path: 'connexion', component: ConnexionComponent },
  { path: 'inscription', component: InscriptionComponent },
  { path: 'accueil', component: AccueilComponent },
  { path: '', redirectTo: '/connexion', pathMatch: 'full' }
];