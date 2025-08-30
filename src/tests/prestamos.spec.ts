import { Persona, puedeAprobarPrestamo } from '../domain/prestamo'; // Ajusta la ruta según tu estructura de proyecto

describe('puedeAprobarPrestamo', () => {

  // Estudiante
  it('no se aprueba aunque tenga deudas por ser estudiante', () => {
    const persona: Persona = { edad: 20, ocupacion: 'estudiante', tieneDeudas: true };
    expect(puedeAprobarPrestamo(persona)).toBe(false); 
  });

  it('no aprueba aunque no tenga deudas por ser estudiante', () => {
    const persona: Persona = { edad: 20, ocupacion: 'estudiante', tieneDeudas: false };
    expect(puedeAprobarPrestamo(persona)).toBe(false); 
  });

// Empleado
it('aprueba préstamo a empleado con deudas', () => {
  const persona: Persona = { edad: 30, ocupacion: 'empleado', tieneDeudas: true };
  expect(puedeAprobarPrestamo(persona)).toBe(true);
});

it('aprueba préstamo a empleado sin deudas', () => {
  const persona: Persona = { edad: 30, ocupacion: 'empleado', tieneDeudas: false };
  expect(puedeAprobarPrestamo(persona)).toBe(true);
});

  // Retirado
  it('no aprueba préstamo a retirado con deudas', () => {
    const persona: Persona = { edad: 65, ocupacion: 'retirado', tieneDeudas: true };
    expect(puedeAprobarPrestamo(persona)).toBe(false); 
  });

  it('aprueba préstamo a retirado sin deudas', () => {
    const persona: Persona = { edad: 65, ocupacion: 'retirado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(persona)).toBe(true); 
  });

  // Caso con ocupación inválida (hacemos un cast)
  it('no aprueba préstamo con ocupación inválida', () => {
    const persona: Persona = { edad: 30, ocupacion: 'otro' as 'estudiante', tieneDeudas: false };  
    expect(puedeAprobarPrestamo(persona)).toBe(false); 
  });
});