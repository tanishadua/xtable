import "./App.css";
import { useState } from "react";
function App() {
  const data = [
    { id: 1, date: "2022-09-01", views: 100, article: "Article 1" },

    { id: 2, date: "2023-09-01", views: 100, article: "Article 1" },

    { id: 3, date: "2023-09-02", views: 150, article: "Article 2" },

    { id: 4, date: "2023-09-02", views: 120, article: "Article 3" },

    { id: 5, date: "2020-09-03", views: 200, article: "Article 4" },
  ];
  const [tableData, setTableData] = useState(data);

  const handleSortByDate = () => {
    setTableData(
      [...tableData].sort((item1, item2) => {
        if (item1.date && item2.date) {
          const d1 = new Date(item1.date);
          const d2 = new Date(item2.date);
          if (d1.getTime() === d2.getTime()) {
            if (item1.views && item2.views) {
              return item2.views - item1.views;
            }
          }
          return d2 - d1
        }
        return 0; //maintain the same order if dates are missing
      })
    );
  };

  const handleSortByViews = () => {
    setTableData([...tableData].sort((item1,item2)=> {
      if(item1.views && item2.views){
        if(item1.views === item2.views){
          const d1 = new Date(item1.date)
          const d2 = new Date(item2.date)
          return d2 - d1
        }else{
          return item2.views- item1.views
        }
      }
      return 0;
    }))
  };
  return (
    <div className="App">
      <h1>Date and Views Table</h1>
      <div>
        <button onClick={handleSortByDate}>Sort by Date</button>
        <button onClick={handleSortByViews}>Sort by Views</button>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Views</th>
              <th>Article</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.views}</td>
                <td>{item.article}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
