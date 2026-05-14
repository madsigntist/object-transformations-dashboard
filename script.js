(function () {
  "use strict";

  function objectTransformationsDashboard() {
    const inventoryData = {
      lamp: {
        name: "Desk Lamp",
        category: "Lighting",
        price: 45,
        stock: 12,
      },
      chair: {
        name: "Office Chair",
        category: "Furniture",
        price: 140,
        stock: 4,
      },
      rug: {
        name: "Area Rug",
        category: "Decor",
        price: 80,
        stock: 0,
      },
      shelf: {
        name: "Wall Shelf",
        category: "Storage",
        price: 65,
        stock: 7,
      },
      mirror: {
        name: "Round Mirror",
        category: "Decor",
        price: 95,
        stock: 2,
      },
    };

    let isFrozen = false;

    const renderArea = document.getElementById("render-area");
    const statusMessage = document.getElementById("status-message");

    const showOriginalBtn = document.getElementById("show-original-btn");
    const showEntriesBtn = document.getElementById("show-entries-btn");
    const showInStockBtn = document.getElementById("show-instock-btn");
    const showLowStockBtn = document.getElementById("show-lowstock-btn");
    const freezeBtn = document.getElementById("freeze-btn");
    const mutateBtn = document.getElementById("mutate-btn");

    function updateStatus(message) {
      statusMessage.textContent = message;
    }

    function renderObject(objectData) {
      renderArea.innerHTML = `
            <pre class="dashboard__pre">${JSON.stringify(objectData, null, 2)}</pre>
        `;
    }

    function renderEntriesTable(entriesArray) {
      if (entriesArray.length === 0) {
        renderArea.innerHTML = `<p class="dashboard__empty">No entries to display.</p>`;
        return;
      }

      const rows = entriesArray
        .map(function ([key, value]) {
          return `
          <tr>
            <td>${key}</td>
            <td>${value.name}</td>
            <td>${value.category}</td>
            <td>${value.price}</td>
            <td>${value.stock}</td>
          </tr>
        `;
        })
        .join("");

      renderArea.innerHTML = `
          <table class="dashboard__table">
            <thead>
              <tr>
                <th>Key</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              ${rows}
            </tbody>
          </table>
        `;
    }

    function getEntries(dataObject) {
      return Object.entries(dataObject);
    }

    function getInStockObject(dataObject) {
      const filteredEntries = Object.entries(dataObject).filter(function ([
        key,
        value,
      ]) {
        return value.stock > 0;
      });

      return Object.fromEntries(filteredEntries);
    }

    function getLowStockObject(dataObject) {
      const lowStockEntries = Object.entries(dataObject).filter(function ([
        key,
        value,
      ]) {
        return value.stock > 0 && value.stock <= 5;
      });
      return Object.fromEntries(lowStockEntries);
    }

    function freezeInventory() {
      Object.freeze(inventoryData);
      isFrozen = true;
      updateStatus(
        "The inventory object is now frozen. Top-level properties cannot be reassigned.",
      );
    }

    function tryMutation() {
      try {
        inventoryData.chair = {
          name: "Gaming Chair",
          category: "Furniture",
          price: 220,
          stock: 8,
        };

        updateStatus(
          "Mutation attempt finished. If the object was frozen in strict mode, this should have thrown an error.",
        );
      } catch (error) {
        updateStatus(`Mutation failed: ${error.message}`);
      }
    }

    showOriginalBtn.addEventListener("click", function () {
      renderObject(inventoryData);
      updateStatus("Showing the original object.");
    });

    showEntriesBtn.addEventListener("click", function () {
      const entries = getEntries(inventoryData);
      renderEntriesTable(entries);
      updateStatus(
        "Showing the object as an entries table using Object.entries().",
      );
    });

    showInStockBtn.addEventListener("click", function () {
      const inStockObject = getInStockObject(inventoryData);
      renderObject(inStockObject);
      updateStatus("Showing a rebuilt object containing only in-stock items.");
    });

    showLowStockBtn.addEventListener("click", function () {
      const lowStockObject = getLowStockObject(inventoryData);
      renderObject(lowStockObject);
      updateStatus("Showing a rebuilt object containing only low-stock items.");
    });

    freezeBtn.addEventListener("click", function () {
      if (isFrozen) {
        updateStatus("The inventory object has already been frozen.");
        return;
      }

      freezeInventory();
    });

    mutateBtn.addEventListener("click", function () {
      tryMutation();
    });

    renderObject(inventoryData);
    // end of main function
  }

  window.addEventListener("DOMContentLoaded", objectTransformationsDashboard);
})();
