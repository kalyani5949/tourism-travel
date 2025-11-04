const form = document.getElementById('loginForm');
    const popup = document.getElementById('popupBox');

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Simple check (you can replace this with real validation)
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();

      if (email && password) {
        popup.classList.add('active');

        setTimeout(() => {
          popup.classList.remove('active');
          window.location.href = 'home.html'; 
        }, 2000);
      } else {
        alert('Please fill in both fields.');
      }
    });



      const userIcon = document.getElementById('userIcon');
  const accountMenu = document.getElementById('accountMenu');

  userIcon.addEventListener('click', () => {
    accountMenu.classList.toggle('active');
  });

  // Wishlist and Cart redirection
  document.getElementById('wishlistIcon').addEventListener('click', () => {
    window.location.href = 'wishlist.html';
  });

  document.getElementById('cartIcon').addEventListener('click', () => {
    window.location.href = 'cart.html';
  });

  // Close dropdown when clicking outside
  window.addEventListener('click', (e) => {
    if (!userIcon.contains(e.target) && !accountMenu.contains(e.target)) {
      accountMenu.classList.remove('active');
    }
  });

     