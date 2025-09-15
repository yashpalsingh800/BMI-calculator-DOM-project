const form=document.querySelector('form');
form.addEventListener('submit',function(e)
{
    e.preventDefault();

    const height=parseInt(document.querySelector('#height').value);
    const weight=parseInt(document.querySelector('#weight').value);
     const result=document.querySelector('#results')


    if(height===''|| height<0 ||isNaN(height))
    {
        result.innerHTML="please give a valid height";
    }
   else if(weight===''|| weight<0 ||isNaN(weight))
    {
        result.innerHTML="please give a valid weight";
    }
   const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
    result.innerHTML = `Your BMI is ${bmi}`;

    if(bmi<18.6)
    {
       result.innerHTML = `Your BMI is ${bmi} Under Weight`;
    
    }
  else if(bmi>18.6 && bmi<24.9)
  {
     result.innerHTML = `Your BMI is ${bmi}  Normal Range`;
  }
else if(bmi>24.9)
  {
     result.innerHTML = `Your BMI is ${bmi}  Overweight`;
  }


});