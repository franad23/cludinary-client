import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'

const allowedFileTypes = ['image/png', 'image/webp', 'image/jpg', 'image/gif']

function App() {
  const [error, setError] = useState('');
const handleOnChange = async (e) => {
  const file = e.target.files[0];

  if (!file) return;

  if (!file.type) return;

  if (!allowedFileTypes.includes(file.type)) {
    setError("Tipo de archivo incorrecto!");
    return;
  }

  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await axios.post(
      "http://localhost:3000/api/",
      formData
    );

    console.log(res.data);
  } catch (error) {
    console.log(error);
  }
};
  return (
    <>
      <section id="center">
        <input type="file" onChange={(e) => handleOnChange(e)} onClick={() => setError('')}/>
        {
          error && <p className='errorMessage'>{error}</p>
        }
      </section>
    </>
  )
}

export default App
