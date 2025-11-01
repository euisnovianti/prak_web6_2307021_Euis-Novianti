// menghitung luas segitiga
function hitung() {
  let alas = document.getElementById("alas").value;
  let tinggi = document.getElementById("tinggi").value;

  if (alas === "" || tinggi === "") {
    alert("Masukkan nilai alas dan tinggi =");
    return;
  }

  let luas = 0.5 * alas * tinggi;
  document.getElementById("hasil luas segitiga").innerText = "Luas Segitiga: " + luas;
}

// menampilkan bilangan ganjil 1-20 di console
function tampilkanBilanganGanjil() {
  console.log(" Bilangan Ganjil = ");
  for (let i = 1; i <= 20; i += 2) {
    console.log(i);
  } alert("Bilangan ganjil ditampilkan di Console");
}

// mengubah warna background
function color() {
  document.body.style.backgroundColor = "lightblue";
}
