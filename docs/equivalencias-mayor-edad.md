## Clases de equivalencia — `esMayorDeEdad(edad: number): boolean`

**Contrato de errores:** si `edad` es negativa, `NaN`, `null`, `undefined` o no numérica → **throw Error('Edad inválida')**.

**Particiones (clases) y salida esperada:**
- **Inválida (negativa):** `(-∞, 0)` → **throw Error**
- **Inválida (no numérico/ausente):** `NaN`, `null`, `undefined`, cadenas → **throw Error**
- **Válida menor de edad:** `[0, 18)` → **false**
- **Válida mayor de edad:** `[18, +∞)` → **true**

**Fronteras analizadas:** `0`, `17`, `18`.

**Casos representativos:**
| # | Clase                            | edad        | Esperado     |
|--:|----------------------------------|-------------|--------------|
| 1 | Inválida (negativa)              | -1          | throw Error  |
| 2 | Inválida (negativa)              | -100        | throw Error  |
| 3 | Válida <18 — **frontera**        | 0           | false        |
| 4 | Válida <18 — **frontera**        | 17          | false        |
| 5 | Válida ≥18 — **frontera**        | 18          | true         |
| 6 | Válida ≥18                       | 100         | true         |
| 7 | Inválida (no numérico/NaN)       | NaN         | throw Error  |
| 8 | Inválida (no numérico/ausente)   | null        | throw Error  |
| 9 | Inválida (no numérico/ausente)   | undefined   | throw Error  |
|10 | Inválida (tipo incorrecto)       | "18" (str)  | throw Error  |
