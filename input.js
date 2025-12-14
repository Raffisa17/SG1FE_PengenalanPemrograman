const input = require('prompt-sync')({sigint: true});

const sapa = "Hallo "
const nama = input("Masukkan nama Anda: ");
const lahir = Number(input("Masukkan tahun lahir Anda: "))
const umur = 2025 - lahir

console.log(sapa + nama + "!") 
console.log(`halo ${nama}, ${umur}! Selamat datang!`)

const a = 5;
const b = 10;
console.log(a+b, toString());
