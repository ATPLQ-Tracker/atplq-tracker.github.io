# ATPLQ Tracker

Fortschritts-Tracker für die ATPLQ-Fragenpools (EASA 2020, Filter „Only Real Exam Questions“: Germany, Austro Control, Spain).

**App:** https://jannik209.github.io/atplq-tracker/

- Eigenes Konto (E-Mail + Passwort), Stand auf allen Geräten gleich
- Tests starten („In Arbeit“), abschließen oder abbrechen, Ergebnisse nachtragen
- Fortschritt pro Fach, Kapitel und Unterthema, Verlaufskurven für Study und Exam
- Countdown zu den Prüfungsterminen, Backup als JSON

Daten liegen in Google Firebase (Firestore, europe-west3). Zugriffsregeln: `firestore.rules` – jeder Nutzer sieht nur seine eigenen Daten.

Privates, nicht-kommerzielles Lernprojekt, nicht mit ATPLQ verbunden.
