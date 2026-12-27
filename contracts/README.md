# Contratos de SE pay

Protecciones de las wallets multisig Safe (v1.4.1) de SE pay en Avalanche C-Chain.

| Contrato | Qué hace |
|---|---|
| `contracts/safe/SignerGuard.sol` | Guardia de la Safe: bloquea cualquier transacción normal que no lleve la firma del usuario. |
| `contracts/safe/DelayedRecovery.sol` | Módulo de la Safe: SE pay y el custodio pueden retirar sin el usuario solo a su dirección registrada y tras 48 horas cancelables; reemplazar la llave del usuario exige 7 días de aviso; cambiar la dirección de retiro exige la firma del usuario y 48 horas. |

## Cómo se configura cada Safe

Dueños: usuario, SE pay y custodio, con 2 de 3 firmas. Con la firma del usuario y de SE pay:

1. `DelayedRecovery.register(usuario, sepay, custodio, direccionDeRetiro)`
2. `Safe.enableModule(DelayedRecovery)`
3. `Safe.setGuard(SignerGuard)`

## Reglas de seguridad adicionales

- Una propuesta aprobada caduca si nadie la ejecuta en los 7 días siguientes al fin de la espera.
- Cada retiro guarda la dirección de retiro vigente al proponerlo. Si el usuario la cambia después, el retiro ya no se ejecuta y hay que proponerlo de nuevo.
- El token de un retiro no puede ser la propia Safe, el módulo ni una dirección sin código.
- La dirección de retiro no puede ser la propia Safe ni el módulo.
- El usuario cambia su propia llave al instante con `DelayedRecovery.changeUser(nuevaLlave)`, desde una transacción de la Safe firmada por él. Un `swapOwner` o `removeOwner` directo que saque al usuario se revierte, porque dejaría la Safe bloqueada.
- Al reemplazar una llave perdida se descarta cualquier cambio de dirección de retiro pendiente.

## Riesgos conocidos (por diseño)

- Si alguien roba la llave del usuario, puede cancelar una y otra vez los retiros y la rotación de llave. Los fondos no se pueden robar, pero sí congelar mientras el usuario y SE pay no firmen juntos.
- Si SE pay y el custodio se ponen de acuerdo, pueden reemplazar la llave del usuario tras 7 días. El usuario solo lo evita si cancela a tiempo, así que necesita alertas de los eventos `Proposed`.
- El módulo no permite cambiar SE pay ni el custodio después de registrar la Safe.

## Pruebas

Se prueban contra la Safe oficial 1.4.1 (`@safe-global/safe-contracts`).

```bash
npm install --legacy-peer-deps
npx hardhat test
```

Si no se puede descargar el compilador, instala `solc@0.8.24` desde npm y apunta Hardhat a su `soljson.js`.

## Estado

Sin auditoría externa todavía. No usar con fondos reales hasta completar la auditoría.
