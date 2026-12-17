
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { Cliente } from '../modelo/cliente';
import { CLIENTES } from '../mocks/mock-clientes';

@Injectable({
    providedIn: 'root'
})
export class ClientesService {

    private clientes: Cliente[] = CLIENTES;

    getClientes(): Observable<Cliente[]> {
        return of(this.clientes);
    }

    getCliente(id: number): Observable<Cliente | undefined> {
        const cliente = this.clientes.find(
            cliente => cliente.id === id
        );

        return of(cliente);
    }

    putCliente(cliente: Cliente): Observable<Cliente> {
        const posicionArray = this.clientes.findIndex(
            clienteRepositorio => clienteRepositorio.id === cliente.id
        );

        if (posicionArray !== -1) {
            this.clientes[posicionArray] = cliente;
        }

        return of(cliente);
    }

    deleteCliente(id: number): Observable<boolean> {
        const posicionArray = this.clientes.findIndex(
            cliente => cliente.id === id
        );

        if (posicionArray === -1) {
            return of(false);
        }

        this.clientes.splice(posicionArray, 1);

        return of(true);
    }
}
