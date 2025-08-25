import { Component, OnInit } from '@angular/core';

import { FormBuilder,FormGroup,Validators,FormArray } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-expense',
  standalone: false,
  templateUrl: './expense.html',
  styleUrl: './expense.css'
})
export class Expense implements OnInit{
    expenseForm!: FormGroup;
  receipts: File[] = [];

  constructor(private fb: FormBuilder,private http: HttpClient) {}
  onFilesSelected(event: any): void {
  const file = event.target.files[0];
  if (file && file.type === "application/pdf") {
    const formData = new FormData();
    formData.append("receipt", file);

    this.http.post<any>("http://localhost:4300/api/expenses/extract-pdf", formData)
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.expenseForm.patchValue(res.extracted); // auto-fill form
          }
        },
        error: (err) => {
          console.error("PDF extraction failed", err);
        }
      });

  }

  // still keep file in receipts list
  this.receipts.push(file);
}

  ngOnInit(): void {
    this.expenseForm = this.fb.group({
      type: ['', Validators.required],
      vendorName: ['', Validators.required],
      location: ['', Validators.required],
      date: ['', Validators.required],
      participants: [''],
      amount: [null, [Validators.required, Validators.min(1)]],
      paymentMethod: ['', Validators.required],
      note: [''],
      transportDetails: this.fb.group({
        source: [''],
        destination: [''],
        noOfDays: [''],
        transportType: ['']
      }),
      internetDetails: this.fb.group({
        providerName: [''],
        packDetails: [''],
        duration: ['']
      })
    });
  }

  // File Upload
  
  // ✅ Remove receipt by index
  removeReceipt(index: number): void {
    this.receipts.splice(index, 1);
  }

  submitExpense(): void {
    if (this.expenseForm.valid) {
      const formValue = this.expenseForm.value;
      const expenseData = {
        ...formValue,
        participants: formValue.participants
          ? formValue.participants.split(',').map((p: string) => p.trim())
          : [],
        receipts: this.receipts.map(f => f.name)
      };

      console.log("Expense Submitted:", expenseData);
      alert("Expense submitted successfully (Frontend Only)");
    } else {
      this.expenseForm.markAllAsTouched();
    }
  }
}
