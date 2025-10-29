"use strict";

var express = require('express');

var path = require('path');

var app = express();
var port = 8000;
app.use('/static', express["static"]('static'));
app.use(express.urlencoded()); // Set template engine as Pug

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.get('/', function (req, res) {
  var params = {};
  res.status(200).render('home.pug', params);
});
app.get('/contact', function (req, res) {
  var params = {};
  res.status(200).render('contact.pug', params);
});
app.get('/about', function (req, res) {
  var params = {};
  res.status(200).render('about.pug', params);
});
app.get('/service', function (req, res) {
  var params = {};
  res.status(200).render('service.pug', params);
}); // Start server

app.listen(port, function () {
  console.log("The application started successfully on port ".concat(port));
});
//# sourceMappingURL=app.dev.js.map
