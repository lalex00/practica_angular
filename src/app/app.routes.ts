import { Routes } from '@angular/router';
import { Punto1 } from './components/punto1/punto1';
import { Punto2 } from './components/punto2/punto2';

export const routes: Routes = [
    {'path': 'punto1', component: Punto1},
    {'path': 'punto2', component: Punto2}
];
