package com.expense.expense_backend.Entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table (name="expenses")
public class Expense {
	@Id
	@GeneratedValue(strategy =GenerationType.IDENTITY)
	private  long id ;
    private String title ;
    private String description;
    private double amount;
   private String category;
   @Column(name="expense_date")
   private LocalDate date;

   public long  getId()
   {
	   return id;
   }
   
   public long setid(long id)
   {
	   return this.id=id;
   }
   
   
   public String  getTitle()
   {
	   return title;
   }
   
   public String settitle(String title)
   {
	   return this.title=title;
   }
   
   public String  getDescription()
   {
	   return description;
   }
   
   public String setdescription(String description)
   {
	   return this.description=description;
   }
   
   
   

   public double getAmount()
   {
	   return amount;
   }
   
   public double setamount(double amount)
   {
	   return this.amount=amount;
   }
   
   public String getCategory()
		   {
			   return category;
	   
   }

   public String setcategory(String category)
		   {
			   return this.category=category;
	   
   }
   
   
   public LocalDate getDate()
   {
	   return date;
   }
   

   public LocalDate setdate(LocalDate date)
   {
	   return this.date=date;
   }

   
}
