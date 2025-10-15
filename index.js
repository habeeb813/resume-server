// 1.import json server
const JSONServer = require('json-server')

// 2.create server for running json file
const rBuilderServer = JSONServer.create()

//3. create middleware
const middleware =JSONServer.defaults()

// 4. import db.json file
const router = JSONServer.router("db.json")

// 5.define port to run the server
const PORT =3000 || process.env.PORT

// 6.use middleware
rBuilderServer.use(middleware)

// 7.use router
rBuilderServer.use(router)

// 8.tell server to listen for client request
rBuilderServer.listen(PORT,()=>{
    console.log(`resume builder started at port number ${PORT}`);
    
})