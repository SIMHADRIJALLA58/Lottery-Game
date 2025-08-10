
    const PickNumberBtn = document.getElementById("PickNumberBtn");
    const resultBtn = document.getElementById("result");
    const lotterySheetContainer = document.getElementById("lotterySheetContainer");
    const tick = new Audio("tap.wav");
    const game = new Audio("game.wav");

    const gifts = ["₹100 cash", "Toy Car", "Chocolate", "₹500 cash", "Smartphone cover", "Headphones", "₹50 cash", "Gift voucher", "Watch", "Teddy Bear",
      "Bluetooth Speaker", "Movie Ticket", "₹200 cash", "Puzzle game", "Perfume", "Sunglasses", "₹100 cash", "Whey protein", "Creatine",
      "Digital clock", "Lamp", "Shopping voucher", "Laptop bag", "Wireless mouse", "Travel bag", "Cycle", "Bike", "Locket", "Mobile charger",
      "Clothes", "₹10k cash", "Travel kit", "Ear buds", "Gift hamper", "Sports equipment", "Water bottle", "Dumbbell", "₹1300 cash", "Action figure",
      "Wallet", "Computer", "Ring", "Earrings", "Silk chocolate", "Milky bar", "Specs", "Shoes", "Pen set", "₹44 cash", "Netflix"];

    gifts.forEach((gift, i) => {
      const box = `<div class="box" id="${i + 1}">${i + 1}. ${gift}</div>`;
      lotterySheetContainer.insertAdjacentHTML("beforeend", box);
    });

    PickNumberBtn.addEventListener("click", function () {
      for (let i = 1; i <= 50; i++) {
        document.getElementById(i).classList.remove("winningBox", "highlightedBox");
      }

      resultBtn.textContent = "Please wait...";
      let secondsCount = 0;

      const intervalId = setInterval(() => {
        tick.pause();
        tick.currentTime = 0;
        tick.play();

        secondsCount++;
        const randomBox = Math.floor(Math.random() * 50) + 1;

        for (let i = 1; i <= 50; i++) {
          document.getElementById(i).classList.toggle("highlightedBox", i === randomBox);
        }

        if (secondsCount === 5) {
          const drawnNumber = Math.floor(Math.random() * 50) + 1;
          resultBtn.textContent = `🎁 You got number ${drawnNumber} and won "${gifts[drawnNumber - 1]}"!`;
          document.getElementById(randomBox).classList.remove("highlightedBox");
          document.getElementById(drawnNumber).classList.add("winningBox");

          game.currentTime = 0;
          game.play();
          clearInterval(intervalId);
        }
      }, 1000);
    });
  