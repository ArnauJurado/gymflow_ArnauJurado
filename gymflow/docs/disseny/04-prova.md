# Prova d'usabilitat — Setmana 11

1. **L'usuari ha pogut fer la tasca? Quant ha trigat?**
   - Sí, l'usuari ha pogut completar la tasca («Apunta't a la classe de Spinning de dimarts») sense ajuda i de manera força intuïtiva. Ha trigat aproximadament **22 segons** des que ha iniciat el flux a la pantalla d'Inici fins a veure el missatge de confirmació de la reserva.

2. **Quina puntuació SUS ha donat?**
   - **Respostes (de l'1 al 5):** 4, 2, 5, 1, 4, 2, 4, 1, 5, 2.
   - **Càlcul:**
     - Senars (resposta − 1): (4−1) + (5−1) + (4−1) + (4−1) + (5−1) = 3 + 4 + 3 + 3 + 4 = 17
     - Parells (5 − resposta): (5−2) + (5−1) + (5−2) + (5−1) + (5−2) = 3 + 4 + 3 + 4 + 3 = 17
     - Total: (17 + 17) × 2,5 = **85 / 100**.
   - **Interpretació:** Una puntuació de 85 indica una usabilitat **excel·lent** (molt per sobre de la mitjana de referència, que és 68).

3. **Quin problema ha trobat (i quina heurística incompleix) i com l'he arreglat?**
   - **Problema detectat:** En el primer intent, l'usuari ha dubtat un segon en arribar al Calendari perquè ha vist un petit desajust visual entre la data seleccionada a la capçalera i la confirmació del missatge final, cosa que li ha generat inseguretat sobre si estava reservant la classe correcta.
   - **Heurística de Nielsen incomplerta:** *Visibilitat de l'estat del sistema* (l'usuari ha de saber en tot moment què està reservant i en quin punt es troba).
   - **Solució aplicada a Figma:** He unificat les dades reals (dia, hora i sala) entre la targeta de Spinning, el diàleg de confirmació i el missatge emergent (*snackbar*) de reserva feta, i he comprovat que el contrast de la barra superior (`onPrimary` sobre `primary`) facilités la lectura.