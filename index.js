//CS55.13-W1

let myhttp = require("http");

let myserver = myhttp.createServer(
    function(myrequest, myresponse) {
        console.log(myrequest.url);
        let mytext;
        if (myrequest.url === '/hey'){
            mytext = "Well hello there";
        } else if (myrequest.url === '/heart'){
            mytext = "<3";
        } else if (myrequest.url === '/goodbye'){
            mytext = "Be safe out there";
        } else { mytext = "I don't know you!";
        }
        myresponse.writeHead(200,{ "Content-Type": "text/plain"});
        myresponse.end(mytext + "\n");
    }
);

myserver.listen(8080,"127.0.0.1");