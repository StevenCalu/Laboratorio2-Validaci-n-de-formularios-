import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductForm } from './product-form/product-form';
import { FormComponent } from './form-component/form-component';

@Component({
  selector: 'app-root',
  imports: [ProductForm ,FormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-forms');
}
