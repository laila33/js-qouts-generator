let btn=document.querySelector('#newquoute');
let quoute=document.querySelector('.quots');
let person=document.querySelector('.person');


const quotes = [
  {
    quote: "The best way to predict the future is to create it.",
    person: "Peter Drucker"
  },
  {
    quote: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    person: "Winston Churchill"
  },
  {
    quote: "Do what you can, with what you have, where you are.",
    person: "Theodore Roosevelt"
  },
  {
    quote: "In the middle of every difficulty lies opportunity.",
    person: "Albert Einstein"
  },
  {
    quote: "Happiness depends upon ourselves.",
    person: "Aristotle"
  },
  {
    quote: "Don’t count the days, make the days count.",
    person: "Muhammad Ali"
  },
  {
    quote: "The secret of getting ahead is getting started.",
    person: "Mark Twain"
  },
  {
    quote: "It always seems impossible until it’s done.",
    person: "Nelson Mandela"
  },
  {
    quote: "Dream big and dare to fail.",
    person: "Norman Vaughan"
  },
  {
    quote: "Act as if what you do makes a difference. It does.",
    person: "William James"
  }
];

btn.addEventListener('click',function(){
  let random =Math.floor(Math.random()*10);
  quoute.innerText = quotes[random].quote;
  person.innerText= quotes[random].person;

})
