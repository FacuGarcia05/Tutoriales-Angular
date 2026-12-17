
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

import { ClientesListadoComponent } from './componentes/clientes-listado/clientes-listado.component';

import { ClientesDetallesComponent } from './componentes/clientes-detalles/clientes-detalles.component';

import { AppRoutingModule } from './app.routing.module';

@NgModule({
  declarations: [
    AppComponent,
    ClientesListadoComponent,
    ClientesDetallesComponent
  ],

  imports: [
    BrowserModule,
    AppRoutingModule
  ],

  providers: [],

  bootstrap: [
    AppComponent
  ]
})
export class AppModule { }
