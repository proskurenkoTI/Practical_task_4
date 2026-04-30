import './CSS/App.css';
import cars from './data.js';
import Table from './components/Table.js';

function App() {
  return (
    <div className="App">
      <h3>Самые высокие здания и сооружения</h3>
      <Table data={cars} amountRows="10"/>
    </div>
  );
}

export default App;