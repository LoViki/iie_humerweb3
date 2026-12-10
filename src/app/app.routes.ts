 
/*
* File: app.routes.ts
* Author: Lovas Viktor
* Copyright: 2026, Lovas Viktor
* Group: Szoft II-E
* Date: 2026-12-10
* Github: https://github.com/LoViki/
* Licenc: MIT
*/ 



import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { EmployeeComponent } from './employee-component/employee-component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'home', component: HomeComponent},
    {path: 'about', component: AboutComponent},
    {path: 'employee', component: EmployeeComponent},
];
