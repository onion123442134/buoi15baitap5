let products = [
    [1, "Sản phẩm 1", 100],
    [2, "Sản phẩm 2", 200],
    [3, "Sản phẩm 3", 300],
];
// hienthi
function displayProducts() {
    let html = "";
    for (let i = 0; i < products.length; i++) {
        html += `<tr>
                        <td>${products[i][0]}</td>
                        <td>${products[i][1]}</td>
                        <td>${products[i][2]}</td>
                        <td><button onclick="editProduct(${i})">Edit</button></td>
                        <td><button onclick="deleteProduct(${i})">Delete</button></td>
                     </tr>`;
    }
    document.getElementById("productList").innerHTML = html;
    document.getElementById("count").innerText = products.length + " sản phẩm";
}
// them
function addProduct() {
    let name = document.getElementById("newName").value;
    let price = document.getElementById("newPrice").value;

    if (name.trim() === "" || price.trim() === "") {
        alert("Vui lòng nhập tên và giá!");
        return;
    }

    let newId = products.length > 0 ? products[products.length - 1][0] + 1 : 1;
    products.push([newId, name, parseFloat(price)]);
    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    displayProducts();
}
// sửa
function editProduct(index) {
    let newName = prompt("Nhập tên mới:", products[index][1]);
    let newPrice = prompt("Nhập giá mới:", products[index][2]);

    if (newName !== null && newName.trim() !== "" &&
        newPrice !== null && newPrice.trim() !== "") {
        products[index][1] = newName;
        products[index][2] = parseFloat(newPrice);
        displayProducts();
    }
}
// xoa
function deleteProduct(index) {
    if (confirm("Bạn có chắc muốn xóa sản phẩm: " + products[index][1] + "?")) {
        products.splice(index, 1);
        displayProducts();
    }
}

displayProducts();
