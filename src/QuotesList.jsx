import {useState, useEffect} from 'react'

function QuotesList(){

const [quotes,setQuotes] = useState([])

  useEffect(()=>{
    fetch("https://dummyjson.com/quotes")
    .then((res) => res.json())
    .then((data)=>{
      setQuotes(data.quotes.slice(0,10));
    }).catch((error)=> console.log("Error fetching",error));
  
  },[]);

  const quotesAll = quotes.map((quote)=>{
    return(
    <h1 key={quote.id}>
        {quote.quote} &nbsp; -{quote.author}
    </h1>
    );
    
  })

return(<>
    <h1 style={{color:"red",fontSize:"50px"}}>
        QUOTES LIST
    </h1>
    {quotesAll}
    </>
    
);

}

export default QuotesList