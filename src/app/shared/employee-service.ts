import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class EmployeeService {
    http = inject(HttpClient)
    url = 'http://localhost:8000/api/employees'

    findAll() {
        return this.http.get(this.url) //http metódussal egyező név get
    }

    //az employee-service-ben ennyit kell csinálni:
    create(employee: any){
        return this.http.post(this.url, employee) //http metódussal egyező név post
    }
    // HTTP metódusok:
    //GET POST, PUT, DELETE

    //CRUD műveletek:
    //Create, Read, Update, Delete

    //HttpClient
    //...
}
