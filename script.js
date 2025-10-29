document.getElementById("myForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const nim = document.getElementById("nim").value;
  const semester = document.getElementById("semester").value;
  const programStudi = document.getElementById("programStudi").value;
  const email = document.getElementById("email").value;

  const newData = {
    nama: name,
    nim: nim,
    semester: semester,
    programStudi: programStudi,
    email: email
  };

  console.log("📥 Data Mahasiswa Dikirim:");
  console.table(newData);
});