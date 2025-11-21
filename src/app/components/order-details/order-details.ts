import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-details',
  imports: [CommonModule],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css',
})
export class OrderDetails {
  orderDetails : any;
  orderId! : number

  constructor(private http:HttpClient, private router:Router, route: ActivatedRoute){
    this.orderId = route.snapshot.params['orderId'];
  }

  ngOnInit(): void {
    this.http.get("http://localhost:8888/billing-service/bills/"+this.orderId ).subscribe({
      next : data =>{
        this.orderDetails = (data as any);
      },
      error :  err => {
        console.error(err);
        
      }
    });
  }

}
