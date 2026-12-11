import { Component } from '@angular/core';
import { Routes } from '@angular/router';

@Component({ selector: 'app-public', template: `<h1 id="page">PUBLIC-PAGE</h1>` })
export class Public {}

@Component({ selector: 'app-admin', template: `<h1 id="page">ADMIN-SECRET-PAGE (server-rendered)</h1>` })
export class Admin {}

@Component({ selector: 'app-report', template: `<h1 id="page">ADMIN-REPORT (prerendered)</h1>` })
export class Report {}

@Component({ selector: 'app-not-found', template: `<h1 id="page">NOT-FOUND</h1>` })
export class NotFound {}

export const routes: Routes = [
  { path: '', component: Public },
  { path: 'public', component: Public },
  { path: 'admin', component: Admin },
  { path: 'admin/report', component: Report },
  { path: '**', component: NotFound },
];
