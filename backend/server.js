import express from 'express';
import cors from 'cors';

const app = express();
const PORT  = 3000;

let quotes = [];
let id = 1;

app.use(cors());
app.use(express.json());

app.get('/',(req,res) => {
    res.send('Hello')
});

app.get('/api/quotes',(req,res) => {
    res.json(quotes);
});

app.post('/api/quotes',(req,res) => {
    const {text} = req.body;
    
    const newQuotes = {id:id++,text};

    quotes.push(newQuotes);

    res.status(201).json(newQuotes);
});

app.put('/api/quotes/:id',(req,res) => {

    const quotesId = parseInt(req.params.id);

    const {text} = req.body;

    const quote = quotes.find(q => q.id === quotesId);

    if(quote){
        quote.text = text;
        res.json(quote);
    }else{
        res.status(404).json({error : `Quote not found`});
    }
});

app.delete('/api/quotes/:id',(req,res) => {
    const quotesId = parent(req.params.id);
    quotes = quotes.filter(q => q.id !== quotesId);
    res.status(204).end();
})




app.listen(PORT , () => console.log(`server is running on http://localhost:${PORT}`));