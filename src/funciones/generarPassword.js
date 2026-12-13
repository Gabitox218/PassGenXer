const caracteres = {
	numeros: '0123456789',
	simbolos: '!@#$%^&*()_-+={[}];:<,>.?/',
	mayusculas: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
	minusculas: 'abcdefghijklmnopqrstuvwxyz'
};

// Número al azar entre 0 y max - 1, con el generador criptográfico del navegador.
// Se descartan los valores del tramo final incompleto para que todos los
// caracteres tengan exactamente la misma probabilidad de salir.
const azarSeguro = (max) => {
	const limite = Math.floor(2 ** 32 / max) * max;
	const valor = new Uint32Array(1);

	do {
		window.crypto.getRandomValues(valor);
	} while (valor[0] >= limite);

	return valor[0] % max;
};

const generarPassword = (configuracion) => {
	const grupos = [caracteres.minusculas];

	['numeros', 'simbolos', 'mayusculas'].forEach((tipo) => {
		if (configuracion[tipo] === true) {
			grupos.push(caracteres[tipo]);
		}
	});

	const disponibles = grupos.join('');
	const largo = configuracion.numeroDeCaracteres;
	const incluyeTodos = (password) =>
		grupos.every((grupo) => [...password].some((caracter) => grupo.includes(caracter)));

	let password;

	// Si falta alguno de los tipos elegidos, se genera otra contraseña completa.
	do {
		password = '';
		for (let i = 0; i < largo; i++) {
			password += disponibles[azarSeguro(disponibles.length)];
		}
	} while (largo >= grupos.length && !incluyeTodos(password));

	return password;
};

export default generarPassword;
