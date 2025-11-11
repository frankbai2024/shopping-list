const nameEl = document.getElementById("name");
const priceEl = document.getElementById("price");
const quantityEl = document.getElementById("quantity");
const listEl = document.getElementById("shopping_list");
const costEl = document.getElementById("total_cost");

// const addBtn = document.getElementById("add");
const addBtn = document.getElementById("item_form");

const item_list = [];

function displayShoppingList() {
  let totalCost = 0;
  listEl.innerHTML = "";
  item_list.forEach(function (item) {
    const li = document.createElement("li");
    li.innerHTML = `${item.name} 
                    <span style="color: green;">$${item.price}</span> 
                    <span style="color: brown;">PCS:${item.quantity}</span>
                    `;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
      deleteItem(item);
    });

    li.appendChild(deleteButton);
    listEl.appendChild(li);

    totalCost += item.price * item.quantity;
    //console.log("total cost: ", totalCost);
  });

  costEl.innerHTML = "";
  costEl.innerHTML = `Total Cost: ${totalCost}`;
}

function deleteItem(item) {
  console.log("item id: ", item);
  item_list.splice(item_list.indexOf(item), 1);

  displayShoppingList();
}

addBtn.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = nameEl.value;
  const price = priceEl.value;
  const quantity = quantityEl.value;
  const item = {
    name: name,
    price: price,
    quantity: quantity,
  };

  if (name.length < 1) {
    alert("Item name must not be empty");
    return;
  }
  if (Number(price) <= 0) {
    alert("price must be more than $0");
    return;
  }

  if (!Number.isInteger(Number(quantity))) {
    alert("quantity must be a integer");
    return;
  } else {
    if (quantity <= 0) {
      alert("quantity must be more than 1 item");
      return;
    }
  }

  if (inList(name) === 1) {
    alert("already in shopping list, skip it");
    return;
  }
  if (item_list.length >= 5) {
    alert("Maximum 5 Different items");
    return;
  }
  item_list.push(item);
  //console.log("item push: ", item);
  displayShoppingList();
});

function inList(name) {
  /*cannot directly break or return from a forEach() loop 
  — it will always run through all items.
  let isIn = 0;
  item_list.forEach((item) => {
    console.log(" aaa item: ", item);
    if (item.name === name) {
      //alert("already in list, skip");
      console.log("return 1");
      isIn = 1;
      break;
    }
  });
  console.log("return:", isIn);
  return isIn;*/
  //console.log("name is:", name);
  for (i = 0; i < item_list.length; i++) {
    //console.log("item name: ", item_list[i].name);
    if (item_list[i].name.trim().toLowerCase() === name.trim().toLowerCase()) {
      return 1;
    }
  }
  return 0;
}
