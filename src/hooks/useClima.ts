import { useEffect, useState } from 'react';

export default function useClima() {
  const [clima, setClima] = useState({});

  useEffect(() => {
    async function traerInfoDeApi() {
      const respuesta = await fetch(
        'https://api.weatherapi.com/v1/current.json?key=bfb3b780b81a490cb14224558260406&q=London&aqi=no'
      );
      const datos = await respuesta.json();

      setClima({
        fecha: new Date().toLocaleDateString('es-AR'),
        ciudad: datos.location.name,
        humedad: datos.current.humidity,
        velocidadViento: datos.current.wind_kph,
        presionATM: datos.current.pressure_mb,
        temperatura: datos.current.temp_c,
        condicion: datos.current.condition.text,
      });
    }

    traerInfoDeApi();
  }, []);

  return { clima };
}
