
/*
* File: employee-component.ts
* Author: Lovas Viktor
* Copyright: 2026, Lovas Viktor
* Group: Szoft II-E
* Date: 2026-12-10
* Github: https://github.com/LoViki/
* Licenc: MIT
*/ 


import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../shared/employee-service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule], //reaktív űrlapot használunk, mert az a jobb (nem sabélonvetzéreltet, pedig az egyszerűbb)
  selector: 'app-employee-component',
  styleUrl: './employee-component.css',
  templateUrl: './employee-component.html',
})
export class EmployeeComponent {
  employeeService = inject(EmployeeService)
  builder = inject(FormBuilder)

  employeelist = signal<any[]>([])

  isModalVisible = false // hogy ne jelenjen meg a táblázat felett, de a Dolgozók alá teszünk egy hozzásadás gombot

  employeeForm = this.builder.group({
    name: [''],
    city: [''],
    salary: [''],
    positionId: ['']
  })


  ngOnInit() {
    this.getEmployees()
  }
  getEmployees() {
    this.employeeService.findAll().subscribe({
      next: (res:any) => {
        console.log(res.data)
        this.employeelist.set(res.data)
      },
      error: () => {}
    })
  }

  save(){
    this.createEmployee()
  }

  createEmployee(){
    console.log("Működik...")
    console.log(this.employeeForm.value)
  }

  showModal(){
    this.isModalVisible = true
  }

  hideModal(){
    this.isModalVisible = false
  }


}
