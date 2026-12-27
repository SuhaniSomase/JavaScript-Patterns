function printSquare(n){
for(i=1;i<=n; i++)
{
    line=''
    for(j=1;j<=n;j++)
    {
           line+=" *"
    }
    console.log(line)
}
}
printSquare(5)

 console.log("----------------------")
function printTriangle(n){
for(let i=1;i<=n; i++)
{
    line=''

    for(let j=1;j<=i;j++)
    {
           line+=" *"
    }
    console.log(line)
}
}
printTriangle(5)


 console.log("----------------------")
function printInvertTriangle(n){
for(let i=n;i>=1; i--)
{
    line=''

    for(let j=1;j<=i;j++)
    {
           line+=" *"
    }
    console.log(line)
}
}
printInvertTriangle(5)


 console.log("----------------------")
function pyramid(n) {
    for (let i = 1; i <= n; i++) {
        let line = "";
 
        for (let j = 1; j <=n-i; j++) {
            line += " ";
        }
        for(let k=1;k<=i;k++)
        {
            line += " *";
        }
 
        console.log(line);
    }
}
 
pyramid(5);

console.log("----------------------")
function diamond(n) {
    for (let i = 1; i <= n; i++) {
        let line = "";
 
        for (let j = 1; j <=n-i; j++) {
            line += " ";
        }
        for(let k=1;k<=i;k++)
        {
            line += " *";
        }
 
        console.log(line);
    }
 
 
       for (let i = n-1; i >= 1; i--) {
        let line = "";
 
        for (let j = 1; j <=n-i; j++) {
            line += " ";
        }
        for(let k=1;k<=i;k++)
        {
            line += " *";
        }
 
        console.log(line);
    }
 
}
 
diamond(4);

console.log("----------------------")
 function printNumberPyramid(n) {
    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= 2 * i - 1; j++) {
            row = row + i;
        }

        console.log(row);
    }
}

printNumberPyramid(4);

console.log("----------------------")
function printPascalsTriangle(n) {
    for (let i = 0; i < n; i++) {
        let num = 1;
        let row = "";

        for (let j = 0; j <= i; j++) {
            row = row + num + " ";
            num = num * (i - j) / (j + 1);
        }

        console.log(row);
    }
}

printPascalsTriangle(5);


console.log("----------------------")
function printHollowSquare(n) {
    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n; j++) {
            if (i == 1 || i == n || j == 1 || j == n) {
                row = row + "* ";
            }
            else {
                row = row + "  ";
            }
        }

        console.log(row);
    }
}

printHollowSquare(5);


console.log("----------------------")
function printDiamond(n) {

    for (let i = n; i >= 1; i--) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {
            row = row + " ";
        }

        for (let j = 1; j <= 2 * i - 1; j++) {
            row = row + "*";
        }

        console.log(row);
    }

    for (let i = 2; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {
            row = row + " ";
        }

        for (let j = 1; j <= 2 * i - 1; j++) {
            row = row + "*";
        }

        console.log(row);
    }
}

printDiamond(4);