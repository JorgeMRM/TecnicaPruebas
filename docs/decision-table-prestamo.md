# Tabla de decisiones — `puedeAprobarPrestamo`

## Condiciones
1. Si la persona que solicita el préstamo es un estudiante el préstamo NO será aprobado aunque este no tenga deudas sin pagar.
2. Si la persona que solicita el préstamo es un empleado/trabajador el préstamo será aprobado aunque este si tenga deudas sin pagar.
3. Si la persona que solicita el préstamo es un retirado el préstamo será aprobado si este no presenta deudas sin pagar.
4. Si la persona que solicita el préstamo es un retirado el préstamo NO será aprobado si este presenta deudas sin pagar.

**Leyenda:** V = verdadero (la condición aplica), F = falso.  
**Deudas sin pagar:** V ≡ `tieneDeudas = true`; F ≡ `tieneDeudas = false`.

| Condición              | 1 | 2 | 3 | 4 | 5 | 6 |
|------------------------|---|---|---|---|---|---|
| Estudiante             | V | V | F | F | F | F |
| Retirado               | F | F | V | V | F | F |
| Empleado (Trabajador)  | F | F | F | F | V | V |
| Deudas sin pagar       | V | F | V | F | V | F |
| **Aprobación de préstamo** | **F** | **F** | **F** | **V** | **V** | **V** |

## Casos (1..6)
1) Estudiante con deudas → **No**  
2) Estudiante sin deudas → **No**  
3) Retirado con deudas → **No**  
4) Retirado sin deudas → **Sí**  
5) Empleado con deudas → **Sí**  
6) Empleado sin deudas → **Sí**
