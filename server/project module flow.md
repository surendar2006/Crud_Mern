project module flow

on page load(app.js)
react js - app.js(mount)
--> useEffect() -> load();
--> axios(localhost:4000) -request
--> express js receiving request
--> mongoose call - db connect - find()
<-- mongodb return documents(arrays)
<-- express arrays - json send as response
<-- json coming back to app.js
<-- setpeople calls and stores in people(res data)
<-- takes people and using map function data distributed to table

Module 1
add button(create)
In React UI 
User Fill Forms - click"Create"
-> onSubmit() - Calls addperson
-> Separate state - forms,setforms - Saved
-> addperson - validate - POST request to localhost:4000 - URL(name:age)

In Express JS
->POST Handler receives request with name and age
-> Calls mongoose and create
<- MongoDB stores the value in DB(DOC) to Express
<- Express shares to Client

Back to React JS
-> Response received from Express
-> setpeople state call old array + new array

Module 2

Edit mode
-> User clicks on Edit button - onClick - startEdit(p)
-> stateEdit - values function params pass
-> editID - state call -save

Save - Update Mode
In ReactJS
-> saveEdit - id pass
-> PUT request - axios
-> ID url parameter request

In Express JS
-> PUT handler request receive
-> Update happens through Moongose
-> findByIdAndUpdate
-> Updates {new:true} response - App.JS

Back to react JS
<- After response -setPeople
<- Old data-p.id===id,if equal
