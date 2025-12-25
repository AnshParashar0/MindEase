/* GIVE discount  based on age ,gender for metro ticket,
   -Females get 50% off
   -Kids uder 5 years  of age FREE
   -kids up to  8 years have half ticket
   -people over 65 years of age only pay 30% of ticket
   -in case of multiple discounts max discount max discount will apply. */

   let age = 25;
   let gender = 'Female';
   let discount;
   if ( age < 5)  {
    discount = 100;
   } else if 
   (gender === 'Female' || age <=8  ){
    discount = 50;;
   }
//    else if (age <= 8) {
//     discount = 50;
//    }
   else if ( age > 65) {
    discount = 30;
   }
   else {
    discount = 0;
   }

   console.log  (` youfinal discount  is  ${ discount}`);



//  terminal coomand cd  is defined only ones theen it already gets  loaction of it then only to tell the name of  file


   /* 
PS C:\Users\ASUS\Desktop\frontend code> cd "js/01- if selse -boolean"
 >> node "practice set1.js"
 youfinal discount  is  50
PS C:\Users\ASUS\Desktop\frontend code\js\01- if selse     -boolean> node "practice set1.js"            
 youfinal discount  is  50
 */ 




