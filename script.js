function insert_Row() {
    //Write your code here
  const table = document.getElementById("sampleTable");
	const trs = document.querySelectorAll("#sampleTable tr")
  Array.from(table.children).length === 3 && table.lastElementChild.remove()
	
  const tr = document.createElement("tr");
  const col1 = document.createElement("td");
  const col2 = document.createElement("td");
  col1.innerHTML = "New Cell1";
  col2.innerHTML = "New Cell2";
  tr.append(col1, col2)
  table.prepend(tr);
}

