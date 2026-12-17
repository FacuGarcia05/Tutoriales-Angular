
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Cliente } from '../../modelo/cliente';
import { ClientesService } from '../../servicios/clientes.service';

@Component({
    selector: 'app-clientes-detalles',
    templateUrl: './clientes-detalles.component.html',
    styleUrls: ['./clientes-detalles.component.css']
})
export class ClientesDetallesComponent implements OnInit {

    cliente: Cliente = {
        id: 0,
        nombre: '',
        nif: ''
    };

    constructor(
        private clientesService: ClientesService,
        private router: Router,
        private ruta: ActivatedRoute
    ) { }

    ngOnInit(): void {
        const id = Number(
            this.ruta.snapshot.paramMap.get('id')
        );

        if (id) {
            this.clientesService
                .getCliente(id)
                .subscribe(clienteRecibido => {
                    if (clienteRecibido) {
                        this.cliente = clienteRecibido;
                    } else {
                        this.router.navigate(['/clientes/listado']);
                    }
                });
        }
    }

    guardar(
        id: number,
        nombre: string,
        nif: string
    ): void {

        const cliente: Cliente = {
            id: id,
            nombre: nombre,
            nif: nif
        };

        this.clientesService
            .putCliente(cliente)
            .subscribe(() => {
                this.router.navigate(['/clientes/listado']);
            });
    }
}
