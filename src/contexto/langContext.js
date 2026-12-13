import React, { useState, useEffect } from 'react';
import MensajesIngles from './../idiomas/inglés.json';
import MensajesEspañol from './../idiomas/español.json';
import {IntlProvider} from 'react-intl';

const langContext = React.createContext();

const configuracionGeneradorPorDefecto =
  JSON.parse(localStorage.getItem('configuracionGenerador')) || {
    numeroDeCaracteres: 14,
    simbolos: true,
    numeros: true,
    mayusculas: true,
};

// Primera visita: español si el idioma preferido del navegador es cualquier
// variante del español; si no, inglés. Si la persona eligió una bandera, manda eso.
const detectarIdioma = () => {
	const guardado = localStorage.getItem('lang');

	if(guardado === 'es-AR' || guardado === 'en-US'){
		return guardado;
	}

	const preferido = (navigator.languages && navigator.languages[0]) || navigator.language || '';
	return /^es\b/i.test(preferido) ? 'es-AR' : 'en-US';
}

const LangProvider = ({children}) => {
	const [configuracionGenerador, setConfiguracionGenerador] = useState(configuracionGeneradorPorDefecto);

	const cambiarConfiguracionGenerador = (nuevaConfiguracion) => {
		const nuevaConfiguracionGenerador = {...configuracionGenerador, ...nuevaConfiguracion};
		setConfiguracionGenerador(nuevaConfiguracionGenerador);
		localStorage.setItem('configuracionGenerador', JSON.stringify(nuevaConfiguracionGenerador));
	};	  

	const localePorDefecto = detectarIdioma();
	const mensajesPorDefecto = localePorDefecto === 'es-AR' ? MensajesEspañol : MensajesIngles;

	const [mensajes, establecerMensajes] = useState(mensajesPorDefecto);
	const [locale, establecerLocale] = useState(localePorDefecto);

	useEffect(() => {
		document.documentElement.lang = locale;
	}, [locale]);

	const establecerLenguaje = (lenguaje) => {
		switch (lenguaje){
			case 'es-AR':
				establecerMensajes(MensajesEspañol);
				establecerLocale('es-AR');
				localStorage.setItem('lang', 'es-AR');
				break;
			case 'en-US':
				establecerMensajes(MensajesIngles);
				establecerLocale('en-US');
				localStorage.setItem('lang', 'en-US');
				break;
			default:
				establecerMensajes(MensajesIngles);
				establecerLocale('en-US');
				localStorage.setItem('lang', 'en-US');
		}
	}

	return (
		<langContext.Provider value={{
		  establecerLenguaje: establecerLenguaje,
		  configuracionGenerador: configuracionGenerador,
		  setConfiguracionGenerador: setConfiguracionGenerador,
		  cambiarConfiguracionGenerador: cambiarConfiguracionGenerador
		}}>
		  <IntlProvider locale={locale} messages={mensajes}>
			{children}
		  </IntlProvider>
		</langContext.Provider>
	  );
	  
}
 
export {LangProvider, langContext};