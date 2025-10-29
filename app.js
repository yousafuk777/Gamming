const express = require('express');
const path = require('path');
const app = express();
const port = 8000;

app.use('/static', express.static('static'));
app.use(express.urlencoded())
// Set template engine as Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res)=>{
  const params ={}
  res.status(200).render('home.pug', params);

});

app.get('/contact', (req, res)=>{
  const params ={}
  res.status(200).render('contact.pug', params);

});

app.get('/about', (req, res)=>{
  const params ={}
  res.status(200).render('about.pug', params);

});

app.get('/service', (req, res)=>{
  const params ={}
  res.status(200).render('service.pug', params);

});



// Start server
app.listen(port, () => {
    console.log(`The application started successfully on port ${port}`);
});
