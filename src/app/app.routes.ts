import { Routes } from '@angular/router';
import { MayorComponent } from './domains/patients/pages/list/mayor/mayor.component';
import { BarriosunidosComponent } from './domains/patients/pages/list/barriosunidos/barriosunidos.component';
import { UnifiedComponent } from './domains/patients/pages/list/unified/unified.component';

export const routes: Routes = [
    {
       path: 'mayor',
       component: MayorComponent
    },
    {
        path: 'barriosunidos',
        component: BarriosunidosComponent
    },
    {
        path: 'unificado',
        component: UnifiedComponent
    },
    {
        path: '',
        redirectTo: 'unificado',
        pathMatch: 'full'
    }
];
