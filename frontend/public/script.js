fetch("http://localhost:5000/api/intern")
  .then(res => res.json())
  .then(data => {
    const nameEl = document.getElementById("internName");
    const refEl = document.getElementById("referralCode");
    const donationsEl = document.getElementById("totalDonations");
    const rewardsList = document.getElementById("rewardsList");

    if(nameEl) nameEl.textContent = data.name;
    if(refEl) refEl.textContent = data.referralCode;

    // Animated counter for donations
    let count = 0;
    const target = data.totalDonations;
    const interval = setInterval(() => {
      count += Math.ceil(target / 50);
      if(count >= target) {
        count = target;
        clearInterval(interval);
      }
      if(donationsEl) donationsEl.textContent = count;
    }, 30);

    if(rewardsList){
      data.rewards.forEach(r => {
        const li = document.createElement("li");
        li.innerHTML = `🎖️ ${r}`;
        rewardsList.appendChild(li);
      });
    }
  });
