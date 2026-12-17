
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ClientesListadoComponent } from './componentes/clientes-listado/clientes-listado.component';
import { ClientesDetallesComponent } from './componentes/clientes-detalles/clientes-detalles.component';

const routes: Routes = [
  { path: '', redirectTo: 'clientes/listado', pathMatch: 'full' },

  {
    path: 'clientes/listado',
    component: ClientesListadoComponent
  },

  {
    path: 'clientes/detalles/:id',
    component: ClientesDetallesComponent
  },

  { path: '**', redirectTo: 'clientes/listado' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
