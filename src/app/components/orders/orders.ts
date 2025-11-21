import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders',
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit{


  orders : any;
  customerId! : number

  constructor(private http:HttpClient, private router:Router, route: ActivatedRoute){
    this.customerId = route.snapshot.params['customerId'];
  }

  ngOnInit(): void {
    this.http.get("http://localhost:8888/billing-service/bills/customer/"+ this.customerId ).subscribe({
      next : data =>{
        this.orders = (data as any);
      },
      error :  err => {
        console.error(err);
        
      }
    });
  }

  getOrderDetails(order: any) {
    this.router.navigateByUrl("/details/"+order.id)
}


}
