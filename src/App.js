import Typography from '@mui/material/Typography';
import './App.css';
import Sidebar from './components/Sidebar';
import Button from '@mui/material/Button';


function App() {
  return (
    <>
    <div className="App">
      <Sidebar />
      <Button variant="text">Text</Button>
<Button variant="contained">Contained</Button>
<Button variant="outlined">Outlined</Button>
<Typography variant='h1 mt={5}'>こんにちは</Typography>
   </div>
    </>
  );
}

export default App;
