import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customers',
  imports: [],
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers implements OnInit{
  customers : any;

  constructor(private http:HttpClient, private router:Router){}

  ngOnInit(): void {
    this.http.get("http://localhost:8888/customer-service/api/customers").subscribe({
      next : data =>{
        this.customers = (data as any)._embedded.customers;
      },
      error :  err => {
        console.error(err);
        
      }
    });
  }

  getOrders(c:any){
    this.router.navigateByUrl("/orders/"+c.id)
  }

}
