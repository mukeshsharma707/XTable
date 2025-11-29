import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'

function App() {
  const [count, setCount] = useState([]);
  const alldata=[

    { date: "2022-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-02", views: 150, article: "Article 2" },

    { date: "2023-09-02", views: 120, article: "Article 3" },

    { date: "2020-09-03", views: 200, article: "Article 4" }

]


useEffect(()=>{
setCount(alldata);
},[])

const sortByDate=()=>{
 const sorted = [...count].sort(
    (a, b) => new Date(b.date) - new Date(a.date))
    setCount(sorted);
}

const sortByViews=()=>{
const sorted=[...count].sort((a,b)=>(b.views)-(a.views))
setCount(sorted);
}
console.log('data is here',count);

  return (
    <>
      <h1>Date and Views Table</h1>
      <button style={{marginRight:'5px'}} onClick={sortByDate}>Sort by Date</button><button onClick={sortByViews}> Sort by Views</button>
      <table>
        <thead>
          <tr><th>Date</th><th>Views</th><th>Article</th></tr>
        </thead>
        <tbody>
          {
            count.map((item,index)=>
            <tr key={index}><td>{item.date}</td>
            <td>{item.views}</td>
            <td>{item.article}</td>
            </tr>
          )
          }
        </tbody>
      </table>

          </>
  )
}

export default App
