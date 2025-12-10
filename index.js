  let numberdevice = document.getElementById("numberdevice");
  let hourtime = document.getElementById("hourtime");
  let end = document.getElementById("end"); 
  let start = document.getElementById("start");
  let water = document.getElementById("water");
  let drink = document.getElementById("drink");
  let ships = document.getElementById("ships");
  let sweets = document.getElementById("sweets");
  let pricetotal = document.getElementById("pricetotal");
  let btn1 = document.getElementById("btn1");
  let form = document.getElementById("form");
  let tbody = document.getElementById("tbody");
  let ahd = document.getElementById("ahd");
  let waad = document.getElementById("waad");
  let z = document.querySelectorAll(".z");
  let table1 = document.getElementById("table1");
  let result = document.getElementById("result");
  let mood = "اضافة";
  let values ;



  let arraydata  ;
  if(localStorage.product != null)
  {
    arraydata =JSON.parse(localStorage.product)
  }
  else
  {
  arraydata = [];
  }
  btn1.onclick=function()
  {
    let objectdata =
    {
      numberdevice : numberdevice.value ,
      start: start.value ,
      end: end.value ,
      water: water.value ,
      drink: drink.value ,
      ships: ships.value ,
      sweets: sweets.value ,
      pricetotal:pricetotal.innerHTML,


    }

    if(mood === "اضافة")
    {
      arraydata.push(objectdata)
      localStorage.setItem("product",JSON.stringify(arraydata));
    }
    else
    {
      arraydata[values]=objectdata;
      btn1.innerHTML = "اضافة"

    }
    total();
    cleandata();
    showdata();
    calcTotalAll();
  }
  //add price products and hour evryday

  let pricehours =parseFloat(window.prompt("ادخل سعر الساعه "))  ;  
  let pricewater = parseFloat(window.prompt("ادخل سعر المياة"));
  let pricedrink = parseFloat(window.prompt("ادخل سعر المشروبات"));
  let priceships = parseFloat(window.prompt("ادخل سر الشبسي"));
  let pricesweets= parseFloat(window.prompt("ادخل سعر الحلويات"));
  function total()
  {
      // let pricehours = 10 ;  
      // let pricewater = 10;
      // let pricedrink = 10;
      // let priceships = 10;
      // let pricesweets= 10;
      let result3 = 0;
      let result4 = 0;
      let result5 = 0;
      let result6 = 0;

      if(start.value && end.value )
      {
          let starttime = start.value.split(":"); // 12:20  >>>  12*60 + 20  == 740 // تحويل من نص لى مصفوفه // split وظيفه
          let endtime = end.value.split(":");    // 3:45    >>>  3*60  + 45  == 225

          // تحويل  من ساعات الى دقائق 
          let startminets = parseInt(starttime[0]) * 60  + parseInt(starttime[1]);
          let endminets   =parseInt(endtime[0])  *  60 + parseInt(endtime[1]);

          let diff = endminets - startminets ;
          let result1 = diff / 60 ;
          let result2 = result1 * pricehours ;
          result2  = Math.abs(result2)
          result1  = Math.abs(result1)
          // style hourtime
          hourtime.innerHTML = result1 + "      :  الوقت المستهلك   ";
          hourtime.style.color ="#00E5FF";
          hourtime.style.fontSize ="20px";
          hourtime.style.display ="flex";
          hourtime.style.justifyContent ="center";
          hourtime.style.marginLeft ="20%";
          hourtime.style.marginRight ="20%";
          hourtime.style.marginTop ="5%";
          hourtime.style.border ="1px solid red";
          hourtime.style.borderRadius ="2%";
          hourtime.style.padding ="2%";
          hourtime.style.boxShadow ="0px 0 40px red";
          form.style.paddingBottom = "43%";
          table1.style.marginTop ="7%"

          // result products
        if(water.value)
      {
          result3 = water.value * pricewater ;
          console.log(result3);
      }

        if(drink.value)
      {
          result4 = drink.value * pricedrink ;
      }

        if(ships.value)
      {
          result5 = ships.value * priceships ;
      }

        if(sweets.value)
      {
          result6 = sweets.value * pricesweets ;
      }

          if (start.value != '')
      {
          let result = +result3 + +result4 + +result5 + +result6;
          let totalend = result + result2
          // style pricetotal
          pricetotal.innerHTML =parseInt(totalend)  +  ": الحساب ";
          pricetotal.style.color ="#00E5FF";
          pricetotal.style.fontSize ="20px";
          pricetotal.style.display ="flex";
          pricetotal.style.justifyContent ="center";
          pricetotal.style.marginLeft ="20%";
          pricetotal.style.marginRight ="20%";
          pricetotal.style.marginTop ="5%";
          pricetotal.style.border ="1px solid red";
          pricetotal.style.borderRadius ="2%";
          pricetotal.style.padding ="2%";
          pricetotal.style.boxShadow ="0px 0 40px red";
      }
      }
  }

  function cleandata()
  {
    numberdevice.value = '';
    start.value = '';
    end.value = '';
    water.value = '';
    drink.value = '';
    ships.value = '';
    sweets.value = '';
    pricetotal.innerHTML='';
    hourtime.innerHTML='';
    pricetotal.style.display="none"
    hourtime.style.display="none"
    form.style.paddingBottom = "2%";    
    table1.style.marginTop ="0"
  }

  function showdata()
  {
    let table='' ;
    for (let i = 0; i < arraydata.length; i++) 
    {
      table +=
      `
                          <tr >
                          <td>${i + 1 }</td>
                          <td id="waad">${arraydata[i].numberdevice}</td>
                          <td id="waad">${arraydata[i].start}--</td>
                          <td id="waad">${arraydata[i].end}</td>
                          <td id="waad">${arraydata[i].water}</td>
                          <td id="waad">${arraydata[i].drink}</td>
                          <td id="waad">${arraydata[i].sweets}</td>
                          <td id="waad">${arraydata[i].ships}</td>
                          <td class="z" style="background-color: rgba(255, 0, 0, 0.321);">${arraydata[i].pricetotal}</td>
                          <td><button onclick="updatedata(${i})" id="update">التعديل</button></td>
                          <td><button onclick="deletedata(${i})" id="delete">الحذف</button></td>
                          </tr>
                          
                          `
                        
                          }
                            tbody.innerHTML=table
  }
  showdata();

  function deletedata(i)
  {

    arraydata.splice(i,1);
    localStorage=JSON.stringify(arraydata)
    showdata();
     calcTotalAll();
  }

  function updatedata(i)
  {
    numberdevice.value = arraydata[i].numberdevice;
    start.value = arraydata[i].start;
    end.value = arraydata[i].end;
    water.value = arraydata[i].water;
    drink.value = arraydata[i].drink;
    ships.value = arraydata[i].ships;
    sweets.value = arraydata[i].sweets;
    btn1.innerHTML = "التعديل";
    btn1.style.backgroundColor ="forestgreen";
    btn1.style.color ="white";
    mood = "التعديل"
    values = i ;
    showdata();
     calcTotalAll();
  }

 function calcTotalAll() {
    let z = document.querySelectorAll(".z");
    let total = 0;

    for (let i = 0; i < z.length; i++) {
        // ناخذ الرقم فقط قبل ":"
        let num = parseInt(z[i].innerText) || 0;
        total += num;
    }

    result.innerHTML = "المجموع الكلي: " + total;
  }
 calcTotalAll();