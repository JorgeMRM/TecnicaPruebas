import { esMayorDeEdad } from '../domain/mayor-edad';

describe('esMayorDeEdad', () => {
  it('retorna true si edad >= 18', () => {
    expect(esMayorDeEdad(18)).toBe(true);
    expect(esMayorDeEdad(25)).toBe(true);
  });

  it('retorna false si 0 <= edad < 18', () => {
    expect(esMayorDeEdad(0)).toBe(false);
    expect(esMayorDeEdad(18)).toBe(false);
  });

  it('lanza Error en entradas inválidas (negativos, NaN, null, undefined, string)', () => {
    expect(() => esMayorDeEdad(-1)).toThrow('Edad inválida');
    expect(() => esMayorDeEdad(-100)).toThrow('Edad inválida');

    // Estos casts solo son para simular entradas malas en runtime
    expect(() => esMayorDeEdad(NaN as unknown as number)).toThrow();
    expect(() => esMayorDeEdad(undefined as unknown as number)).toThrow();
    expect(() => esMayorDeEdad(null as unknown as number)).toThrow();
    expect(() => esMayorDeEdad('18' as unknown as number)).toThrow();
  });
});
