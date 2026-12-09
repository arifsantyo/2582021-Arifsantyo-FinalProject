document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("grade-form");
  const feedback = document.getElementById("grade-feedback");
  const resetBtn = document.getElementById("reset-btn");

  const nameInput = document.getElementById("student-name");
  const nimInput = document.getElementById("student-nim");
  const score1Input = document.getElementById("score-1");
  const score2Input = document.getElementById("score-2");
  const score3Input = document.getElementById("score-3");

  const resultSection = document.getElementById("result-section");
  const outName = document.getElementById("out-name");
  const outNim = document.getElementById("out-nim");
  const outAverage = document.getElementById("out-average");
  const outLetter = document.getElementById("out-letter");
  const outPoint = document.getElementById("out-point");

  const historyBody = document.getElementById("history-body");
  const STORAGE_KEY = "grade_calculation_history";

  // Ambil riwayat dari localStorage saat halaman dibuka
  let historyData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  function renderHistory() {
    historyBody.innerHTML = "";

    if (historyData.length === 0) {
      historyBody.innerHTML = `
        <tr id="empty-history">
          <td colspan="5" class="py-4 text-center text-slate-400">Belum ada perhitungan yang dicatat.</td>
        </tr>
      `;
      return;
    }

    historyData.forEach((item) => {
      const row = document.createElement("tr");
      row.className = "text-slate-700";

      const cells = [
        { text: item.name, cls: "py-2 pr-4 font-medium text-slate-900" },
        { text: item.nim, cls: "py-2 pr-4" },
        { text: item.average, cls: "py-2 pr-4" },
        { text: item.letter, cls: "py-2 pr-4 font-semibold text-blue-700" },
        { text: item.point, cls: "py-2" }
      ];

      cells.forEach(({ text, cls }) => {
        const td = document.createElement("td");
        td.className = cls;
        td.textContent = text;
        row.appendChild(td);
      });

      historyBody.appendChild(row);
    });
  }

  function showFeedback(message, isError = true) {
    feedback.textContent = message;
    feedback.classList.remove(
      "hidden",
      "bg-red-50",
      "text-red-700",
      "border",
      "border-red-200",
      "bg-green-50",
      "text-green-700",
      "border-green-200"
    );

    if (isError) {
      feedback.classList.add("bg-red-50", "text-red-700", "border", "border-red-200");
    } else {
      feedback.classList.add("bg-green-50", "text-green-700", "border", "border-green-200");
    }
  }

  function getGradeInfo(avg) {
    if (avg >= 91) return { letter: "A", point: 4.0 };
    if (avg >= 86) return { letter: "A-", point: 3.7 };
    if (avg >= 81) return { letter: "B+", point: 3.3 };
    if (avg >= 76) return { letter: "B", point: 3.0 };
    if (avg >= 71) return { letter: "B-", point: 2.7 };
    if (avg >= 66) return { letter: "C+", point: 2.3 };
    if (avg >= 61) return { letter: "C", point: 2.0 };
    if (avg >= 56) return { letter: "C-", point: 1.7 };
    if (avg >= 51) return { letter: "D", point: 1.0 };
    return { letter: "F", point: 0.0 };
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const nim = nimInput.value.trim();
    const s1Raw = score1Input.value.trim();
    const s2Raw = score2Input.value.trim();
    const s3Raw = score3Input.value.trim();

    if (!name || !nim || s1Raw === "" || s2Raw === "" || s3Raw === "") {
      showFeedback("Harap lengkapi semua kolom (Nama, NIM, dan ketiga nilai tugas).", true);
      resultSection.classList.add("hidden");
      return;
    }

    const s1 = parseFloat(s1Raw);
    const s2 = parseFloat(s2Raw);
    const s3 = parseFloat(s3Raw);

    if (
      isNaN(s1) || isNaN(s2) || isNaN(s3) ||
      s1 < 0 || s1 > 100 ||
      s2 < 0 || s2 > 100 ||
      s3 < 0 || s3 > 100
    ) {
      showFeedback("Semua nilai tugas harus berupa angka antara 0 sampai 100.", true);
      resultSection.classList.add("hidden");
      return;
    }

    const average = (s1 + s2 + s3) / 3;
    const { letter, point } = getGradeInfo(average);

    const record = {
      name,
      nim,
      average: average.toFixed(2),
      letter,
      point: point.toFixed(2)
    };

    // Tampilkan hasil
    outName.textContent = record.name;
    outNim.textContent = record.nim;
    outAverage.textContent = record.average;
    outLetter.textContent = record.letter;
    outPoint.textContent = record.point;

    resultSection.classList.remove("hidden");
    showFeedback("Nilai berhasil dihitung!", false);

    // Simpan ke riwayat & localStorage
    historyData.unshift(record);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(historyData));
    renderHistory();
  });

  // Tombol Reset hanya mengosongkan form, tidak menghapus riwayat
  resetBtn.addEventListener("click", () => {
    form.reset();
    feedback.classList.add("hidden");
    resultSection.classList.add("hidden");
  });

  // Tampilkan riwayat yang sudah tersimpan saat halaman dimuat
  renderHistory();
});