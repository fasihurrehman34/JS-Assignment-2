function start() {
    var a = 10  
    
    document.write("<h3>Result</h3>")
    document.write("The value of a is: " + a + "<br>")

    document.write(".................................<br><br>")

    a = ++a
    document.write("The value of ++a is: " + a + "<br>")
    document.write("Now the value of a is: " + a + "<br>")

    document.write("<br>")
    document.write("<br>")

    a = a++
    document.write("The value of a++ is: " + a + "<br>")
    document.write("Now the value of a is: " + ++a + "<br>")

    document.write("<br>")
    document.write("<br>")

    a = --a
    document.write("The value of --a is: " + a + "<br>")
    document.write("Now the value of a is: " + a + "<br>")

    document.write("<br>")
    document.write("<br>")

    a = a--
    document.write("The value of a-- is: " + a + "<br>")
    document.write("Now the value of a is: " + --a + "<br>")
    
}

function second() {
    var a = 2
    var b = 1

    document.write("a is :" + a + "<br>")
    document.write("b is :" + b + "<br>")

    document.write("<h3>The Result is</h3>")
    document.write(".................................<br><br>")

    document.write("<br>")
    document.write("<br>")

    document.write("The value of " + "<b> --a : </b>" + "<br>")
    document.write("Result is: " + "<b>" + --a + "</b>" + "<br>")


    document.write("<br>")
    document.write("<br>")


    var result = --a - --b
    document.write("The value of "+ "<b> --a - --b : </b>" + "<br>")
    document.write("Result is: " + "<b>" + result + "</b>" + "<br>")


    document.write("<br>")
    document.write("<br>")
    
    var result2 = --a - --b + ++b
    document.write("The value of "+ "<b> --a - --b + ++b : </b> " + "<br>")
    document.write("Result is: " + "<b>" + result2 + "</b>" + "<br>")


    document.write("<br>")
    document.write("<br>")

    var result3 = --a - --b + ++b + b--
    document.write("The value of "+ "<b> --a - --b + ++b + b-- : </b>" + "<br>")
    document.write("Result is: " + "<b>" + result3 + "</b>" + "<br>")

}

function third() {
    var name = prompt("Enter Your Name?")
    alert("Welcome!  " + name)
}

function forth() {
    var num = prompt("Input a Number?")

    if(num === "" || num === null){
        num = 5;
    } else{
        num = Number(num);
    }


    onet = num * 1;
    twot = num * 2;
    threet = num * 3;
    fourt = num * 4;
    fivet = num * 5 ;
    sixt = num * 6;
    sevent = num * 7;
    eightt = num * 8;
    ninet = num * 9;
    tent = num * 10;

    document.write("<h2> Table Of " + num + " is </h2> <br>")
    document.write( num + " x 1 = " + onet + "<br>" )
    document.write( num + " x 2 = " + twot + "<br>" )
    document.write( num + " x 3 = " + threet + "<br>" )
    document.write( num + " x 4 = " + fourt + "<br>" )
    document.write( num + " x 5 = " + fivet + "<br>" )
    document.write( num + " x 6 = " + sixt + "<br>" )
    document.write( num + " x 7 = " + sevent + "<br>" )
    document.write( num + " x 8 = " + eightt + "<br>" )
    document.write( num + " x 9 = " + ninet + "<br>" )
    document.write( num + " x 10= " + tent + "<br>" )
}

function five() {
    var subject1 = prompt("Enter Your First Subject Name?");
    var subject2 = prompt("Enter Your Second Subject Name?");
    var subject3 = prompt("Enter Your Third Subject Name?");
    
    var obt1 = + prompt('Enter Your First Subject Number?');
    var obt2 = + prompt('Enter Your Second Subject Number?');
    var obt3 = + prompt('Enter Your Third Subject Number?');

    var total = 100;
    var total_all = 300;

    
    
    var perc1= (obt1 * 100) / total
    var perc2= (obt2 * 100) / total
    var perc3= (obt3 * 100) / total
    
    document.write("<table border='1' cellpadding='8'>")
    document.write("<tr> <th>Subject</th> <th>Total Marks</th> <th>Obtained Marks</th> <th>Percentage</th> </tr>")
    
    document.write("<tr> <td>" + subject1 + "</td> <td>100</td>  <td>" + obt1 + "</td> <td>" + perc1 +"% </td> </tr>")
    document.write("<tr> <td>" + subject2 + "</td> <td>100</td>  <td>" + obt2 + "</td> <td>" + perc2 +"% </td> </tr>")
    document.write("<tr> <td>" + subject3 + "</td> <td>100</td>  <td>" + obt3 + "</td> <td>" + perc3 +"% </td> </tr>")
    
    document.write("</table>")
    
    var obtainTotal = (obt1 + obt2 + obt3); 
    var totalperc = (obtainTotal * 100)/ total_all

    document.write("<br> <h3> Total Marks Obtain: " +  obtainTotal + "<br></h3>" )
    document.write("<h3> Percentage: " +  totalperc + "% </h3>" )

}