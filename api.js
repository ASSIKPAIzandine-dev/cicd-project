import express from "express"

const server = express()
const PORT = 3000

server.get('/', (req, res) => {
    res.send("ci cd apps");

})
server.listen(PORT, () => {
    console.log(`server started on : http://127.0.0.1:${PORT}`);

})
