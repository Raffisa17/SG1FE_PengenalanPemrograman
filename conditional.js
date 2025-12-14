const input = require('prompt-sync')({sigint: true});

const nilai = Number(input("Masukkan nilai Anda (0-100): "));

if (nilai >= 75 && nilai <= 100){
    console.log("Grade Anda: A");
} else {
    console.log("Remidi");
}