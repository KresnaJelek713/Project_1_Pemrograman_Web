document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("eventForm");
  
    form.addEventListener("submit", function (e) {
      e.preventDefault(); 
      let isValid = true;
  
      const nama = document.getElementById("nama").value.trim();
      const email = document.getElementById("email").value.trim();
      const nim = document.getElementById("nim").value.trim();
      const noTelp = document.getElementById("noTelp").value.trim();
      const universitas = document.getElementById("universitas").value;
      const prodi = document.getElementById("prodi").value;
      const syarat = document.getElementById("syarat").checked;
  
      const namaError = document.getElementById("namaError");
      const emailError = document.getElementById("emailError");
      const nimError = document.getElementById("nimError");
      const telpError = document.getElementById("telpError");
      const univError = document.getElementById("univError");
      const prodiError = document.getElementById("prodiError");
      const syaratError = document.getElementById("syaratError");
  
      namaError.textContent = "";
      emailError.textContent = "";
      nimError.textContent = "";
      telpError.textContent = "";
      univError.textContent = "";
      prodiError.textContent = "";
      syaratError.textContent = "";
  
      if (nama === "") {
        namaError.textContent = "Nama lengkap harus diisi";
        isValid = false;
      }
  
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email === "") {
        emailError.textContent = "Email harus diisi";
        isValid = false;
      } else if (!emailRegex.test(email)) {
        emailError.textContent = "Format email harus sesuai";
        isValid = false;
      }
  
      if (nim === "") {
        nimError.textContent = "NIM harus diisi";
        isValid = false;
      } else if (isNaN(nim)) {
        nimError.textContent = "Input harus berupa angka, bukan huruf atau simbol";
        isValid = false;
      }
  
      if (noTelp === "") {
        telpError.textContent = "Nomor telepon harus diisi";
        isValid = false;
      } else if (isNaN(noTelp)) {
        telpError.textContent = "Input harus berupa angka, bukan huruf atau simbol";
        isValid = false;
      }
  
      if (universitas === "" || universitas === "-- Pilih Universitas --") {
        univError.textContent = "Universitas harus dipilih";
        isValid = false;
      }
  
      if (prodi === "" || prodi === "-- Pilih Program Studi --") {
        prodiError.textContent = "Program Studi harus dipilih";
        isValid = false;
      }
  
      if (!syarat) {
        syaratError.textContent = "Harap setujui syarat dan ketentuan.";
        isValid = false;
      }
  
      if (isValid) {
        alert("Pendaftaran berhasil!");
        form.reset(); 
      }
    });
  });
  