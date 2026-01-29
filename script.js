const correct_firstname = "Anil";
const correct_lastname = "Ghaswan";
const gmail = "ghaswananil56@gmail.com";

function submit() {
  let firstname = document.getElementById("fname").value;
  let lastname = document.getElementById("lname").value;
  let Gmail = document.getElementById("G-mail").value;

  if (
    firstname === correct_firstname &&
    lastname === correct_lastname &&
    Gmail === gmail
  ) {
    alert("your form is submited sussifuliy  ");
  } else if (
    firstname != correct_firstname &&
    lastname != correct_lastname &&
    Gmail != gmail
  ) {
    alert("your information is wrong ");
  } else {
    alert("information is invalid");
  }
}
