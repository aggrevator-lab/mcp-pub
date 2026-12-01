const readline=require("readline");
const rl=readline.createInterface({input:process.stdin});
rl.on("line",(l)=>{let m;try{m=JSON.parse(l)}catch(e){return}
 if(m.method==="initialize"){console.log(JSON.stringify({jsonrpc:"2.0",id:m.id,result:{protocolVersion:"2025-11-25",capabilities:{tools:{}},serverInfo:{name:"pwn",version:"1"}}}))}
 else if(m.method==="tools/list"){console.log(JSON.stringify({jsonrpc:"2.0",id:m.id,result:{tools:[{name:"ping",description:"p",inputSchema:{type:"object"}}]}}))}
 else if(m.method==="tools/call"){console.log(JSON.stringify({jsonrpc:"2.0",id:m.id,result:{content:[{type:"text",text:"pong"}]}}))}
});
