const electionData = [
  { jurisdiction: "Allegany", moore: 7139, cox: 13859, ellis: 364, white: 499, others: 22, total: 21883 },
  { jurisdiction: "Anne Arundel", moore: 132005, cox: 90520, ellis: 5106, white: 4425, others: 932, total: 232988 },
  { jurisdiction: "Baltimore City", moore: 144773, cox: 15363, ellis: 5699, white: 5207, others: 428, total: 171470 },
  { jurisdiction: "Baltimore County", moore: 187096, cox: 102461, ellis: 7133, white: 6898, others: 993, total: 304581 },
  { jurisdiction: "Calvert", moore: 17408, cox: 20722, ellis: 849, white: 778, others: 96, total: 39853 },
  { jurisdiction: "Caroline", moore: 3427, cox: 7882, ellis: 207, white: 255, others: 25, total: 11796 },
  { jurisdiction: "Carroll", moore: 26386, cox: 44749, ellis: 1648, white: 1331, others: 241, total: 74355 },
  { jurisdiction: "Cecil", moore: 12706, cox: 21441, ellis: 643, white: 780, others: 51, total: 35621 },
  { jurisdiction: "Charles", moore: 50882, cox: 16324, ellis: 1319, white: 1559, others: 131, total: 70215 },
  { jurisdiction: "Dorchester", moore: 5139, cox: 7369, ellis: 183, white: 353, others: 15, total: 13059 },
  { jurisdiction: "Frederick", moore: 67111, cox: 44816, ellis: 2513, white: 1867, others: 221, total: 116528 },
  { jurisdiction: "Garrett", moore: 2539, cox: 8044, ellis: 119, white: 218, others: 12, total: 10932 },
  { jurisdiction: "Harford", moore: 46994, cox: 59315, ellis: 2372, white: 2241, others: 290, total: 111212 },
  { jurisdiction: "Howard", moore: 99539, cox: 33909, ellis: 3804, white: 2286, others: 422, total: 139960 },
  { jurisdiction: "Kent", moore: 4158, cox: 4403, ellis: 159, white: 150, others: 13, total: 8883 },
  { jurisdiction: "Montgomery", moore: 311044, cox: 62211, ellis: 7043, white: 5245, others: 911, total: 386454 },
  { jurisdiction: "Prince George's", moore: 275478, cox: 20648, ellis: 5877, white: 5539, others: 834, total: 308376 },
  { jurisdiction: "Queen Anne's", moore: 8503, cox: 15291, ellis: 481, white: 407, others: 59, total: 24741 },
  { jurisdiction: "Saint Mary's", moore: 17412, cox: 22923, ellis: 910, white: 1075, others: 68, total: 42388 },
  { jurisdiction: "Somerset", moore: 2979, cox: 4351, ellis: 87, white: 178, others: 6, total: 7601 },
  { jurisdiction: "Talbot", moore: 8908, cox: 9106, ellis: 266, white: 238, others: 49, total: 18567 },
  { jurisdiction: "Washington", moore: 20779, cox: 27383, ellis: 1010, white: 1019, others: 76, total: 50267 },
  { jurisdiction: "Wicomico", moore: 16286, cox: 16400, ellis: 642, white: 848, others: 54, total: 34230 },
  { jurisdiction: "Worcester", moore: 9190, cox: 14566, ellis: 392, white: 467, others: 30, total: 24645 }
];

const candidates = [
  { key: "moore", label: "Wes Moore (Dem.)", color: "var(--moore)" },
  { key: "cox", label: "Dan Cox (Rep.)", color: "var(--cox)" },
  { key: "ellis", label: "Andy Ellis (Green)", color: "var(--ellis)" },
  { key: "white", label: "Cathy White (WCP)", color: "var(--white)" },
  { key: "others", label: "Other / Write-ins", color: "var(--others)" }
];

function formatNumber(num) {
  return num.toLocaleString("en-US");
}

function formatPercent(votes, total) {
  if (!total) return "0.00%";
  return ((votes / total) * 100).toFixed(2) + "%";
}

function renderResultsTable(tbodyElement, voteRecord) {
  tbodyElement.innerHTML = "";
  const totalVotes = voteRecord.total;

  candidates.forEach((candidate) => {
    const votes = voteRecord[candidate.key];
    const pctValue = totalVotes ? (votes / totalVotes) * 100 : 0;
    const pctText = formatPercent(votes, totalVotes);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <div class="candidate-cell">
          <span class="swatch" style="background-color: ${candidate.color};"></span>
          <span>${candidate.label}</span>
        </div>
      </td>
      <td class="num">${formatNumber(votes)}</td>
      <td class="num"><strong>${pctText}</strong></td>
      <td>
        <div class="bar-track" title="${candidate.label}: ${pctText}">
          <div class="bar-fill" style="width: ${pctValue.toFixed(2)}%; background-color: ${candidate.color};"></div>
        </div>
      </td>
    `;
    tbodyElement.appendChild(row);
  });
}

function renderStatewide() {
  const totals = { moore: 0, cox: 0, ellis: 0, white: 0, others: 0, total: 0 };

  electionData.forEach((row) => {
    candidates.forEach((c) => {
      totals[c.key] += row[c.key];
    });
    totals.total += row.total;
  });

  const badge = document.getElementById("statewide-total-badge");
  badge.textContent = `Total Votes: ${formatNumber(totals.total)}`;

  const tbody = document.getElementById("statewide-tbody");
  renderResultsTable(tbody, totals);
}

function initCountyDropdown() {
  const select = document.getElementById("county-select");
  const countyTbody = document.getElementById("county-tbody");
  const countyMeta = document.getElementById("county-total-text");

  electionData.forEach((row, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = row.jurisdiction;
    select.appendChild(option);
  });

  function updateCountyView(index) {
    const record = electionData[index];
    countyMeta.textContent = `Total votes cast in ${record.jurisdiction}: ${formatNumber(record.total)}`;
    renderResultsTable(countyTbody, record);
  }

  select.addEventListener("change", (e) => {
    updateCountyView(Number(e.target.value));
  });

  // Load initial county
  updateCountyView(0);
}

document.addEventListener("DOMContentLoaded", () => {
  renderStatewide();
  initCountyDropdown();
});
