JSX -javascript extended syntax
JSX => Babel => Javascript (This happens internally)

Flow => 
index.html
Whatever the components we make will be rendered inside <div class="root"></div>
This script src is bound to main.jsx 

main.jsx 
The main.jsx accesses the root element of index.html and renders the app.jsx (which itself imports app.css)

Whatever the changes we do must be done in app.jsx

ReactJs =>
React components are JavaScript functions that return markup
React component names (names of functions) must always start with a capital letter, while HTML tags must be lowercase.
We can only return one parent element at a time 
return (
    <h1>P1</h1>
    <h2>P2</h2>
)
this is wrong 
If you want to return multiple tags , then enclose them inside a div

With named exports, you can export multiple values from a module, and you must import them using the same names.
With default export, a module can export only one default value, and you can import it using any name.

The Rules of JSX :
1. Return a single root element 
2. Close all the tags 
3. camelCase all most of the things! 

In React.js, fragments let you group multiple elements without adding extra nodes to the DOM. 
They help keep your HTML clean and avoid unnecessary wrapper <div> tags.
<div>
    <Title/>
    <Description/>
    <p>This is a paragraph</p>
</div>

Better way of writing this :
<>
    <Title/>
    <Description/>
    <p>This is a paragraph</p>
</>
Check in ctrl + shift + c 

JSX with Curly Braces : JavaScript logic or reference a dynamic property inside that markup
Strings are kept in inverted commas , numbers are enclosed in flower brackets