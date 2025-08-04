import { useState } from 'react';

import './ControlRoom.css'

const ControlRoom = () => {
  const currentYear = new Date().getFullYear();
  const [yearSelected, setYearSelected] = useState(1962);

  function handleYearChange(e) {
    setYearSelected(e.target.value);
  }

  return (
    <div className='control-container'>
      <h2>Ajuste o Ano da sua Viagem!</h2>
      <form>
        <div className="input-container">
          <div className="input-number">
            <span>Ano selecionado: </span>
            <input onChange={handleYearChange} type='number' value={yearSelected} min={1900} max={currentYear} />
          </div>
          <div className="time-slider">
            <span className="year-label">1900</span>
            <input onChange={handleYearChange} type="range" min={1900} max={currentYear} step={1} value={yearSelected} />
            <span className="year-label">{currentYear}</span>
          </div>
        </div>
        <button type='submit'>VIAJAR NO TEMPO!</button>
      </form>
    </div>
  )
}

export default ControlRoom