export type Ocupacion = 'estudiante' | 'empleado' | 'retirado';

export interface Persona {
  edad: number;
  ocupacion: Ocupacion;
  tieneDeudas: boolean;
}

export function puedeAprobarPrestamo(persona: Persona): boolean {
  // Si la persona es estudiante, no se aprueba el préstamo
  if (persona.ocupacion === 'estudiante') {
    return false;
  }

  // Si la persona es empleado, siempre se aprueba el préstamo
  if (persona.ocupacion === 'empleado') {
    return true;
  }

  // 3. Si la persona es retirado → SÍ se aprueba si no presenta deudas.
  if(persona.ocupacion === 'retirado' && !persona.tieneDeudas ){
    return true
  }

  if(persona.ocupacion === 'retirado' && persona.tieneDeudas ){
    return false
  }

  
    return false
}