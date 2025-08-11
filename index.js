const nameList = document.getElementById("nameList");
const totalAmount = document.getElementById("totalAmount");
const purchaseBtn = document.getElementById("purchaseBtn");
const couponText = document.getElementById("coupon");
const applyBtn = document.getElementById("applyBtn");
const roomSection = document.getElementById("roomSection");
 
let room = false;
let total = 0;

const handClick = (data) => {
    const priceText = data.childNodes[3].childNodes[1].innerText;
    const priceNumber = Number(priceText.split(" ")[0]);

    const name = data.childNodes[3].childNodes[3].innerText;
    const title = data.childNodes[3].childNodes[5].innerText;
    const li1 = document.createElement("li");
    li1.innerText = name;
    nameList.appendChild(li1);

    const li2 = document.createElement("li");
    li2.innerText = title;
    nameList.appendChild(li2);

    const li3 = document.createElement("li");
    li3.innerText = priceNumber;
    nameList.appendChild(li3);

    total += priceNumber;
    totalAmount.innerText = total;

    room  = true;
   updatroomSection();

};

applyBtn.addEventListener("click", () => {
    if (couponText.value === "") {
        alert("Input is required");
        return;
    }

    if (couponText.value === "SELL500") {
        const discountRate = 0.2;
        const discount = total * discountRate;
        const totalPriceWithDiscount = total - discount;
        totalAmount.innerText = totalPriceWithDiscount.toFixed(2);
        alert("20% discount");
    } else {
        alert("Coupon does not match");
    }
});

purchaseBtn.addEventListener("click", () => {
    total = 0;
    totalAmount.innerText = "0";
    nameList.innerHTML = "";

    room  = false;
    updatroomSection();
});


function updatroomSection() {
  if (room) {
    roomSection.style.display = "none";
  } else {
    roomSection.style.display = "flex";
  }
}