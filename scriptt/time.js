 function updateIndianTime() {
      const options = {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };

      const now = new Date();
      const indianTime = now.toLocaleString('en-IN', options);
      document.getElementById('dateTime').innerHTML = `<i class="far fa-clock"></i> ${indianTime} IST`;
    }

    setInterval(updateIndianTime, 1000);
    updateIndianTime();