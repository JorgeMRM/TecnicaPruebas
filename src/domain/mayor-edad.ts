export function esMayorDeEdad(edad: number): boolean {
  // Validaciones de runtime (TS se borra al compilar, por eso conviene validar)
  if (typeof edad !== 'number' || Number.isNaN(edad) || edad < 0) {
    throw new Error('Edad inválida');
  }
  return edad >= 18;
}
