# Two Types of export/imort

1> Default export/import
 -export : 
    export default Component;
 -import :
    import Component from "path"

2> Named export/import
 -export :
    export const Component;
 -import :
    import {Component} from "path"


# 2 Types of Routing in Web Apps 
  -Client Side Routing
  -Server Side Routing


# Types of Testing (Developer)
  -Unit Testing
  -Integration Testing
  -End to End Testing - e2e Testing


# Setting Up Testing in our App
  -Install React Testing Library
  -Install jest
  -Install babel Dependencies
  -Configure babel
  -Configure parcel config file to disable default babel transpilation
  -Jest - npx jest --init
  -Install jsdom Library
  -Install @babel/preset-react : to make jsx work in test Cases
  -Include @babel/preset-react : inside my babel config
  -Install @testing-library/jest-dom