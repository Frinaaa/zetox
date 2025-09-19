const mongoose = require('mongoose')

mongoose.connect('mongodb+srv://Frinapv:frina123@drishti.xnviz2q.mongodb.net/zetox?retryWrites=true&w=majority&appName=drishti')
    .then(() => console.log('connected'))
    .catch((err)=> console.log(err))