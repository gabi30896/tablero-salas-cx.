import { Routes } from '@angular/router';

import { MayorComponent } from './domains/patients/pages/list/mayor/mayor.component';
import { BarriosunidosComponent } from './domains/patients/pages/list/barriosunidos/barriosunidos.component';


export const routes: Routes = [
    {
        path: 'mayor',
        component: MayorComponent
    },
    {
        path: 'barriosunidos',
        component: BarriosunidosComponent
    },
];
