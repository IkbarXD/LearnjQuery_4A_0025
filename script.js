const inputTugas = $("#inputTugas");
const btnTambah =  $("#btnTambah");
const daftarTugas =  $("#daftarTugas");
const inputTanggal =  $("#inputTanggal");

btnTambah.click(function() {

  let teksTugas = inputTugas.val();
  let tanggalTugas = inputTanggal.val();
  let status = "Progres"

  if(teksTugas === ""){
    alert("Data Harus Dimasukkan");
    return;
  }

   if(tanggalTugas === ""){
    alert("Tanggal Harus Dimasukkan");
    return;
   }
  

  let listbaru = $("<li>")
  let spanbaru = $("<span>")
  let div = $("<div>")
  let btnHapus = $("<button>")
  let btnEdit = $("<button>")
  let btnDone = $("<button>")

  btnHapus.addClass("btnHapus")
  btnDone.addClass("btnDone")
  btnEdit.addClass("btnEdit")

   spanbaru.html(teksTugas + " - " + tanggalTugas + " = " + status);
   spanbaru.css("color", "red");

   btnHapus.html("X");
   btnEdit.html("Edit");
   btnDone.html("Done");

   listbaru.append(spanbaru);
   listbaru.append(div);
   div.append(btnHapus);
   div.append(btnEdit);
   div.append(btnDone);


    daftarTugas.append(listbaru);

    btnHapus.click(function(){
      listbaru.remove();
   });

   btnDone.click(function(){
      status = "Done";
      btnEdit.hide();
      spanbaru.html(teksTugas + " - " + tanggalTugas + " = " + status);
      spanbaru.css("color", "green");
   });

   btnEdit.click(function(){
    let tugasBaru = prompt("Edit tugas", teksTugas);
    let tanggalBaru = prompt("Edit tanggal", tanggalTugas);
     

    if(tugasBaru !== null && tanggalBaru !== null){

        teksTugas = tugasBaru;
        tanggalTugas = tanggalBaru;

        spanbaru.html(teksTugas + " - " + tanggalTugas + " = " + status);
    }

  });
  
  inputTugas.val("");
  inputTanggal.val("");


});