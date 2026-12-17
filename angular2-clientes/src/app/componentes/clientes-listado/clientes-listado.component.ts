
import { Component, OnInit } from '@angular/core';

import { Cliente } from '../../modelo/cliente';
import { ClientesService } from '../../servicios/clientes.service';

@Component({
  selector: 'app-clientes-listado',
  templateUrl: './clientes-listado.component.html',
  styleUrls: ['./clientes-listado.component.css']
})
export class ClientesListadoComponent implements OnInit {

  clientes: Cliente[] = [];

  constructor(
    private clientesService: ClientesService
  ) {}

  ngOnInit(): void {
    this.clientesService
      .getClientes()
      .subscribe((clientesRecibidos: Cliente[]) => {
        this.clientes = clientesRecibidos;
      });
  }

  deleteClient(cliente: Cliente): void {
    this.clientesService
      .deleteCliente(cliente.id)
      .subscribe(eliminado => {
        if (eliminado) {
          this.clientes = this.clientes.filter(
            c => c.id !== cliente.id
          );
        }
      });
  }
}
