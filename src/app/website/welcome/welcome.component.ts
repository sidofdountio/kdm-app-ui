import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { TestimonialComponent } from "../testimonial/testimonial.component";
import { FaqComponent } from "../faq/faq.component";
import { AuthorComponent } from "../author/author.component";

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, TestimonialComponent, FaqComponent, AuthorComponent],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})


export class WelcomeComponent implements OnInit {
 
 constructor() { }
 
  ngOnInit(): void {
    
  }

}
