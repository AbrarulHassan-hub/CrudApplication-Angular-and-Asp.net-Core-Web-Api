import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {

  @ViewChild('myModal') model: ElementRef | undefined;

  productForm: FormGroup = new FormGroup({});
  productList: Product[] = [];
  productservice = inject(ProductService);

  isEditMode: boolean = false;  // <-- important for Add/Edit distinction

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.setFormState();
    this.getProduct();
  }

  // -------------------------------
  // Modal functions
  // -------------------------------

  // Opens modal without changing form state
  openModal() {
    const modalProduct = document.getElementById("myModal");
    if (modalProduct) {
      modalProduct.style.display = 'block';
    }
  }

  // Close modal
  closeModal() {
    if (this.model) {
      this.model.nativeElement.style.display = 'none';
    }
  }

  // -------------------------------
  // Add Product
  // -------------------------------
addProduct() {
  this.isEditMode = false;
  this.productForm.reset();
  this.productForm.patchValue({ productId: 0 }); 
  this.openModal();
}

  // -------------------------------
  // Edit Product
  // -------------------------------
  onEditMod(product: Product) {
    this.isEditMode = true;  // Edit mode
    this.openModal();
    this.productForm.patchValue({
      productId: product.productId,
      productName: product.productName,
      productPrice: product.productPrice,
      productDescription: product.productDescription,
      productCategory: product.productCategory,
      IsExpire: product.isExpire,
      DateTime: product.dateTime ? new Date(product.dateTime).toISOString().slice(0,16) : ''
    });
  }

  // -------------------------------
  // Form setup
  // -------------------------------
  setFormState() {
    this.productForm = this.fb.group({
      productId: [0],
      productName: ['', Validators.required],
      productPrice: ['', Validators.required],
      productDescription: ['', Validators.required],
      productCategory: ['', Validators.required],
      IsExpire: [false],
      DateTime: ['', Validators.required],
    });
  }

  // -------------------------------
  // CRUD Operations
  // -------------------------------
  formValues: any;

  onSubmit() {
    if (this.productForm.invalid) {
      alert("Please fill all fields");
      return;
    }
    if(this.productForm.value.productId == 0)
      {
        this.formValues = this.productForm.value;

        this.productservice.addProduct(this.formValues).subscribe((res) => {
      alert("Product saved successfully");
      this.getProduct();
      this.productForm.reset();
      this.closeModal();
    })}
      else{
        this.formValues = this.productForm.value;
        this.productservice.updateEmployee(this.formValues).subscribe((res)=>{
          alert("Employee Updated Successfully");
          this.getProduct();
          this.productForm.reset();
          this.closeModal();
        })
      }
    
  }

  getProduct() {
    this.productservice.getallProduct().subscribe((res) => {
      this.productList = res;
    });
  }

  deleteProduct(productId: any) {
    this.productservice.deleteProduct(productId).subscribe((res) => {
      alert("Product deleted successfully");
      this.getProduct();
    });
  }

}